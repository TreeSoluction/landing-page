import { createHash } from "node:crypto";

const HOUR = 3_600_000;
const DAY = 24 * HOUR;
export const PER_HOUR = 3;
export const PER_DAY_SITE = 80;

/**
 * Limites em memória: servem porque o site roda em um único container.
 * Reiniciar o container zera a contagem.
 */
export function createLimiter(now: () => number = Date.now) {
  const hits = new Map<string, number[]>();

  const recent = (key: string, window: number) => {
    const list = (hits.get(key) ?? []).filter((at) => now() - at < window);
    if (list.length) hits.set(key, list);
    else hits.delete(key);
    return list;
  };

  return {
    /** Reserva uma vaga. Devolve o motivo do bloqueio ou uma função que desfaz a reserva. */
    reserve(ip: string, email: string, description: string) {
      if (hits.size > 5000) for (const key of [...hits.keys()]) recent(key, DAY);
      const digest = createHash("sha256")
        .update(`${email}\n${description.toLowerCase().replace(/\s+/g, " ")}`)
        .digest("hex");
      const rules = [
        { key: `dup:${digest}`, window: DAY, max: 1, reason: "duplicate" },
        { key: `ip:${ip}`, window: HOUR, max: PER_HOUR, reason: "rate" },
        { key: `mail:${email}`, window: HOUR, max: PER_HOUR, reason: "rate" },
        { key: "site", window: DAY, max: PER_DAY_SITE, reason: "full" },
      ] as const;

      for (const rule of rules) {
        if (recent(rule.key, rule.window).length >= rule.max) return { blocked: rule.reason };
      }
      const at = now();
      for (const rule of rules) hits.set(rule.key, [...(hits.get(rule.key) ?? []), at]);

      return {
        blocked: null,
        release() {
          for (const rule of rules) {
            const list = hits.get(rule.key);
            const index = list?.indexOf(at) ?? -1;
            if (list && index >= 0) list.splice(index, 1);
          }
        },
      };
    },
  };
}
