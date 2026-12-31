import { createLimiter } from "@/lib/antispam";
import { sendConfirmacao, sendPedido } from "@/lib/mail";
import { parsePedido } from "@/lib/pedido";
import { verifyTurnstile } from "@/lib/turnstile";

const limiter = createLimiter();
const MAX_BODY = 32_000;

const reply = (status: number, message: string, errors?: object) =>
  Response.json({ message, errors }, { status });

const SENT = "Solicitação enviada. Responderemos pelo email informado.";
const UNAVAILABLE = "Não conseguimos enviar agora. Escreva direto para o nosso email.";

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return reply(415, "Formato de pedido não aceito.");
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY)
    return reply(413, "O pedido está grande demais.");

  const raw = await request.text();
  if (raw.length > MAX_BODY) return reply(413, "O pedido está grande demais.");
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply(400, "Formato de pedido não aceito.");
  }

  const parsed = parsePedido(body);
  if (!parsed.ok) {
    if (parsed.bot) return reply(200, SENT);
    return reply(422, "Confira os campos marcados.", parsed.errors);
  }

  const smtp = process.env.SMTP_URL?.trim();
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  const production = process.env.NODE_ENV === "production";
  if (production && (!smtp || !secret)) {
    console.error("Pedido recusado: defina SMTP_URL e TURNSTILE_SECRET_KEY.");
    return reply(503, UNAVAILABLE);
  }

  // O IP vem da Cloudflare; o container não tem porta publicada, só o túnel chega até ele.
  const ip = request.headers.get("cf-connecting-ip") ?? "local";
  if (secret && !(await verifyTurnstile(secret, parsed.token, ip)))
    return reply(403, "A verificação anti-robô falhou. Tente enviar de novo.");

  const slot = limiter.reserve(ip, parsed.pedido.email, parsed.pedido.description);
  if (slot.blocked === "duplicate") return reply(409, "Esta solicitação já foi recebida.");
  if (slot.blocked)
    return reply(429, "Muitos pedidos em pouco tempo. Tente mais tarde ou escreva para o nosso email.");

  if (!smtp) {
    console.warn("SMTP_URL não configurado; pedido não enviado:", parsed.pedido);
    return reply(200, "Modo de teste: o pedido foi validado, mas nenhum email foi enviado.");
  }
  try {
    await sendPedido(smtp, parsed.pedido);
  } catch (error) {
    slot.release();
    console.error("Falha ao enviar pedido:", error instanceof Error ? error.message : error);
    return reply(502, UNAVAILABLE);
  }
  // O pedido já chegou. A confirmação vai em paralelo: se falhar, o cliente não vê erro.
  void sendConfirmacao(smtp, parsed.pedido).catch((error) => {
    console.error("Falha ao enviar a confirmação:", error instanceof Error ? error.message : error);
  });
  return reply(200, SENT);
}
