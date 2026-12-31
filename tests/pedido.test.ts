import { afterEach, describe, expect, it, vi } from "vitest";

const sendMail = vi.fn();
vi.mock("nodemailer", () => ({ createTransport: () => ({ sendMail }) }));

import { createLimiter, PER_HOUR } from "@/lib/antispam";
import { parsePedido } from "@/lib/pedido";

const valid = {
  name: "Maria",
  email: "maria@exemplo.com",
  type: "Site",
  ai: "Indiferente",
  description: "Quero um site para a minha padaria.",
};

const post = async (body: unknown, ip = "1.1.1.1") => {
  const { POST } = await import("@/app/api/pedido/route");
  return POST(
    new Request("http://site/api/pedido", {
      method: "POST",
      headers: { "content-type": "application/json", "cf-connecting-ip": ip },
      body: JSON.stringify(body),
    }),
  );
};

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.resetModules();
  sendMail.mockReset();
});

describe("validação", () => {
  it("aceita um pedido completo e tira quebras de linha do nome", () => {
    const parsed = parsePedido({ ...valid, name: "Maria\r\nBcc: x@y.com" });
    expect(parsed.ok && parsed.pedido.name).toBe("Maria Bcc: x@y.com");
  });
  it("aponta os campos errados", () => {
    const parsed = parsePedido({ ...valid, email: "a@b", description: "oi" });
    expect(!parsed.ok && !parsed.bot && Object.keys(parsed.errors)).toEqual(["email", "description"]);
  });
  it("exige a resposta sobre IA, só entre as opções", () => {
    for (const ai of [undefined, "", "Talvez"]) {
      const parsed = parsePedido({ ...valid, ai });
      expect(!parsed.ok && !parsed.bot && Object.keys(parsed.errors)).toEqual(["ai"]);
    }
  });
  it("reconhece o campo armadilha", () => {
    expect(parsePedido({ ...valid, website: "spam" })).toEqual({ ok: false, bot: true });
  });
});

describe("limites", () => {
  it("bloqueia repetido e excesso por IP, e libera depois de uma hora", () => {
    let now = 0;
    const limiter = createLimiter(() => now);
    const send = (n: number) => limiter.reserve("ip", `p${n}@x.com`, "texto");
    for (let n = 0; n < PER_HOUR; n++) expect(send(n).blocked).toBeNull();
    expect(send(0).blocked).toBe("duplicate");
    expect(send(9).blocked).toBe("rate");
    now = 3_600_001;
    expect(send(9).blocked).toBeNull();
  });
});

describe("rota", () => {
  const configure = (turnstileOk: boolean) => {
    vi.stubEnv("SMTP_URL", "smtp://u:p@host:587");
    vi.stubEnv("TURNSTILE_SECRET_KEY", "secret");
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({ success: turnstileOk })));
  };

  it("envia o email com resposta para o visitante", async () => {
    configure(true);
    expect((await post({ ...valid, token: "t" })).status).toBe(200);
    expect(sendMail).toHaveBeenCalledWith(
      expect.objectContaining({
        to: "soluctiontree@gmail.com",
        replyTo: { name: "Maria", address: "maria@exemplo.com" },
        text: expect.stringContaining("Uso de IA no desenvolvimento: Indiferente"),
      }),
    );
  });
  it("confirma ao visitante sem repetir o que ele escreveu", async () => {
    configure(true);
    await post({ ...valid, name: "Compre já http://spam.example", deadline: "oferta-spam", token: "t" });
    const mail = sendMail.mock.calls[1][0];
    expect(mail.to).toEqual({ name: "", address: "maria@exemplo.com" });
    expect(mail.replyTo).toBe("soluction@soluctiontree.com");
    expect(mail.text).toContain("entraremos em contato");
    for (const part of [mail.subject, mail.text, mail.html]) {
      expect(part).not.toMatch(/spam|padaria|Maria/);
    }
  });
  it("não perde o pedido se a confirmação falhar", async () => {
    configure(true);
    vi.spyOn(console, "error").mockImplementation(() => {});
    sendMail.mockResolvedValueOnce({}).mockRejectedValueOnce(new Error("caixa cheia"));
    expect((await post({ ...valid, token: "t" })).status).toBe(200);
    expect(sendMail).toHaveBeenCalledTimes(2);
  });
  it("não envia se a verificação anti-robô falhar", async () => {
    configure(false);
    expect((await post({ ...valid, token: "t" })).status).toBe(403);
    expect(sendMail).not.toHaveBeenCalled();
  });
  it("deixa tentar de novo quando o envio falha", async () => {
    configure(true);
    vi.spyOn(console, "error").mockImplementation(() => {});
    sendMail.mockRejectedValueOnce(new Error("fora do ar"));
    expect((await post({ ...valid, token: "t" })).status).toBe(502);
    expect((await post({ ...valid, token: "t" })).status).toBe(200);
    expect((await post({ ...valid, token: "t" })).status).toBe(409);
  });
  it("em produção sem configuração responde indisponível", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect((await post(valid)).status).toBe(503);
  });
});
