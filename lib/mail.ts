import { createTransport } from "nodemailer";
import { confirmacao } from "./confirmacao";
import type { Pedido } from "./pedido";

export async function sendPedido(url: string, pedido: Pedido) {
  const transport = createTransport(url);
  // Só texto puro: nada do que o visitante digita vira HTML.
  await transport.sendMail({
    from: process.env.MAIL_FROM || undefined,
    to: process.env.PEDIDOS_TO || "soluctiontree@gmail.com",
    replyTo: { name: pedido.name, address: pedido.email },
    subject: `Pedido de projeto: ${pedido.type} (${pedido.name})`,
    text: [
      `Nome: ${pedido.name}`,
      `Email: ${pedido.email}`,
      `Tipo: ${pedido.type}`,
      `Prazo: ${pedido.deadline || "não informado"}`,
      `Uso de IA no desenvolvimento: ${pedido.ai}`,
      "",
      pedido.description,
    ].join("\n"),
  });
}

export async function sendConfirmacao(url: string, pedido: Pedido) {
  const transport = createTransport(url);
  const contact = process.env.CONTACT_EMAIL || "soluction@soluctiontree.com";
  await transport.sendMail({
    from: process.env.MAIL_FROM || undefined,
    to: { name: "", address: pedido.email },
    // O remetente não recebe respostas; elas vão para o contato que a equipe lê.
    replyTo: contact,
    headers: { "Auto-Submitted": "auto-replied" },
    ...confirmacao(pedido.type, contact),
  });
}
