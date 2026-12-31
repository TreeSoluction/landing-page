import { aiChoices, projectTypes } from "./content";

export type Pedido = {
  name: string;
  email: string;
  type: (typeof projectTypes)[number];
  description: string;
  deadline: string;
  ai: (typeof aiChoices)[number];
};

export const limits = { name: 80, email: 254, description: 4000, descriptionMin: 20, deadline: 80 };

export type Parsed =
  | { ok: true; pedido: Pedido; token: string }
  | { ok: false; bot: true }
  | { ok: false; bot: false; errors: Partial<Record<keyof Pedido, string>> };

const oneLine = (value: unknown) =>
  typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f]+/g, " ").trim() : "";

export function parsePedido(body: unknown): Parsed {
  const data = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  // Campo escondido: pessoas não o veem, robôs preenchem.
  if (oneLine(data.website)) return { ok: false, bot: true };

  const name = oneLine(data.name);
  const email = oneLine(data.email).toLowerCase();
  const type = oneLine(data.type);
  const deadline = oneLine(data.deadline);
  const ai = oneLine(data.ai);
  const description = typeof data.description === "string" ? data.description.trim() : "";
  const errors: Partial<Record<keyof Pedido, string>> = {};

  if (name.length < 2 || name.length > limits.name) errors.name = "Informe seu nome.";
  if (email.length > limits.email || !/^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]{2,}$/.test(email))
    errors.email = "Informe um email válido, como nome@empresa.com.";
  if (!(projectTypes as readonly string[]).includes(type)) errors.type = "Escolha o tipo de projeto.";
  if (!(aiChoices as readonly string[]).includes(ai)) errors.ai = "Escolha se podemos usar IA no projeto.";
  if (description.length < limits.descriptionMin || description.length > limits.description)
    errors.description = `Descreva o projeto com ${limits.descriptionMin} a ${limits.description} caracteres.`;
  if (deadline.length > limits.deadline) errors.deadline = "Use um prazo mais curto.";

  if (Object.keys(errors).length) return { ok: false, bot: false, errors };
  return {
    ok: true,
    pedido: { name, email, type: type as Pedido["type"], description, deadline, ai: ai as Pedido["ai"] },
    token: typeof data.token === "string" ? data.token.slice(0, 2048) : "",
  };
}
