"use client";

import Script from "next/script";
import { useRef, useState, type FormEvent } from "react";
import { aiChoices, projectTypes } from "@/lib/content";
import { limits } from "@/lib/pedido";

declare global {
  interface Window {
    turnstile?: {
      render(el: HTMLElement, options: Record<string, unknown>): string;
      reset(id?: string): void;
    };
  }
}

type Status = { kind: "idle" | "sending" | "ok" | "error"; message?: string };

export function PedidoForm({ siteKey, email }: { siteKey: string; email: string }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const widget = useRef<string | undefined>(undefined);
  const token = useRef("");
  const box = useRef<HTMLDivElement>(null);

  function renderTurnstile() {
    if (!box.current || widget.current !== undefined || !window.turnstile) return;
    widget.current = window.turnstile.render(box.current, {
      sitekey: siteKey,
      size: "flexible",
      callback: (value: string) => (token.current = value),
      "expired-callback": () => (token.current = ""),
    });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (siteKey && !token.current) {
      setStatus({ kind: "error", message: "Aguarde a verificação anti-robô terminar." });
      return;
    }
    setStatus({ kind: "sending" });
    setErrors({});
    try {
      const response = await fetch("/api/pedido", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), token: token.current }),
      });
      const result = (await response.json()) as { message: string; errors?: Record<string, string> };
      setErrors(result.errors ?? {});
      setStatus({ kind: response.ok ? "ok" : "error", message: result.message });
      if (response.ok) form.reset();
    } catch {
      setStatus({ kind: "error", message: "Sem conexão. Tente de novo ou escreva para o nosso email." });
    }
    // Cada token do Turnstile vale uma vez.
    token.current = "";
    if (widget.current !== undefined) window.turnstile?.reset(widget.current);
  }

  const field = (name: string) => ({
    name,
    id: name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-erro` : undefined,
  });
  const error = (name: string) =>
    errors[name] && (
      <span className="field-error" id={`${name}-erro`}>
        {errors[name]}
      </span>
    );

  return (
    <form className="form" onSubmit={submit} noValidate>
      {siteKey && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          onReady={renderTurnstile}
        />
      )}
      <div className="field">
        <label htmlFor="name">Nome</label>
        <input {...field("name")} autoComplete="name" maxLength={limits.name} required />
        {error("name")}
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input {...field("email")} type="email" autoComplete="email" maxLength={limits.email} required />
        {error("email")}
      </div>
      <div className="field">
        <label htmlFor="type">Tipo de projeto</label>
        <select {...field("type")} defaultValue="" required>
          <option value="" disabled>
            Escolha
          </option>
          {projectTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {error("type")}
      </div>
      <div className="field">
        <label htmlFor="deadline">Prazo desejado (opcional)</label>
        <input {...field("deadline")} maxLength={limits.deadline} />
        {error("deadline")}
      </div>
      <div className="field wide">
        <label htmlFor="description">Descrição do projeto</label>
        <textarea {...field("description")} rows={6} maxLength={limits.description} required />
        {error("description")}
      </div>
      <fieldset
        className="wide escolha"
        aria-invalid={errors.ai ? true : undefined}
        aria-describedby={errors.ai ? "ai-erro" : undefined}
      >
        <legend>Podemos usar IA no desenvolvimento do projeto?</legend>
        {aiChoices.map((choice) => (
          <label key={choice}>
            <input type="radio" name="ai" value={choice} required />
            {choice}
          </label>
        ))}
        {error("ai")}
      </fieldset>
      <div className="trap" aria-hidden="true">
        <label htmlFor="website">Não preencha</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {siteKey && <div className="wide" ref={box} />}
      <div className="wide">
        <button className="button" disabled={status.kind === "sending"}>
          {status.kind === "sending" ? "Enviando" : "Enviar solicitação"}
        </button>
        <p className={`status ${status.kind}`} role="status">
          {status.message}
        </p>
        <p className="note">
          Seus dados são usados apenas para responder a esta solicitação. Se preferir, escreva para{" "}
          <a href={`mailto:${email}`}>{email}</a>.
        </p>
      </div>
    </form>
  );
}
