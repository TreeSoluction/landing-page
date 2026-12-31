import type { Pedido } from "./pedido";

/**
 * Email de confirmação para quem enviou o pedido.
 *
 * Qualquer pessoa pode digitar o email de outra no formulário. Por isso nada do que é escrito
 * livremente (nome, descrição, prazo) entra aqui: só o tipo de projeto, que vem de uma lista fixa.
 * Assim a confirmação não serve para mandar spam.
 */
const SITE = "https://soluctiontree.com";
export const SUBJECT = "Recebemos sua solicitação";

// A árvore da logo em células de tabela: aparece mesmo quando o programa de email bloqueia imagens.
const tree = [".cfgg.", "ccgfge", "cfggee", ".gefe.", "..va..", ".vvaa."];
const colors: Record<string, string> = {
  a: "#3454F4",
  v: "#7C4DEB",
  g: "#19AF72",
  c: "#4FCB8E",
  e: "#0E8F5F",
  f: "#FFB020",
};

const drawing = () =>
  `<table role="presentation" cellpadding="0" cellspacing="2" border="0" align="center">${tree
    .map(
      (row) =>
        `<tr>${[...row]
          .map((cell) =>
            cell === "."
              ? `<td width="14" height="14"></td>`
              : `<td width="14" height="14" bgcolor="${colors[cell]}" style="border-radius:${cell === "f" ? 7 : 3}px;font-size:0;line-height:0">&nbsp;</td>`,
          )
          .join("")}</tr>`,
    )
    .join("")}</table>`;

const mono = "'Martian Mono','SFMono-Regular',Consolas,'Courier New',monospace";
const sans = "'Instrument Sans','Segoe UI',Helvetica,Arial,sans-serif";

export function confirmacao(type: Pedido["type"], contact: string) {
  const text = [
    "Recebemos sua solicitação.",
    "",
    `Seu pedido de projeto (${type}) chegou à SoluctionTree. Vamos analisar as informações e entraremos em contato por este email.`,
    "",
    "Se quiser acrescentar algo, basta responder a esta mensagem.",
    "",
    "SoluctionTree",
    SITE,
    contact,
    "",
    "Você recebeu este email porque este endereço foi informado no formulário do nosso site. Se não foi você, ignore a mensagem.",
  ].join("\n");

  const html = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${SUBJECT}</title>
</head>
<body style="margin:0;padding:0;background:#f1f2f8">
<div style="display:none;max-height:0;overflow:hidden">Vamos analisar as informações e entraremos em contato por este email.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f1f2f8">
<tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;background:#ffffff;border-radius:14px;overflow:hidden">
<tr><td align="center" bgcolor="#181a33" style="padding:28px 24px">
<img src="${SITE}/logo/logo-horizontal-fundo-escuro.png" width="220" alt="SoluctionTree" style="display:block;width:220px;max-width:100%;height:auto;border:0;color:#ffffff;font:700 20px ${mono}">
</td></tr>
<tr><td align="center" style="padding:32px 24px 8px">${drawing()}</td></tr>
<tr><td style="padding:16px 32px 8px;color:#181a33;font-family:${sans};font-size:16px;line-height:1.6">
<h1 style="margin:0 0 16px;font-family:${mono};font-size:22px;line-height:1.3;letter-spacing:-1px;text-align:center">Recebemos sua solicitação.</h1>
<p style="margin:0 0 14px">Seu pedido de projeto (<strong>${type}</strong>) chegou à SoluctionTree. Vamos analisar as informações e entraremos em contato por este email.</p>
<p style="margin:0 0 20px">Se quiser acrescentar algo, basta responder a esta mensagem.</p>
</td></tr>
<tr><td align="center" style="padding:0 32px 32px">
<a href="${SITE}" style="display:inline-block;padding:13px 24px;border-radius:8px;background:#3454f4;color:#ffffff;font:700 14px ${mono};text-decoration:none">Conhecer nossos projetos</a>
</td></tr>
<tr><td style="padding:20px 32px 28px;border-top:1px solid #d9dbe9;color:#53566f;font-family:${sans};font-size:13px;line-height:1.6;text-align:center">
<a href="mailto:${contact}" style="color:#3454f4">${contact}</a><br>
<a href="https://www.linkedin.com/company/soluction-tree" style="color:#3454f4">LinkedIn</a> &nbsp;&nbsp; <a href="https://github.com/TreeSoluction" style="color:#3454f4">GitHub</a>
<p style="margin:14px 0 0">Você recebeu este email porque este endereço foi informado no formulário do nosso site. Se não foi você, ignore a mensagem.</p>
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;

  return { subject: SUBJECT, text, html };
}
