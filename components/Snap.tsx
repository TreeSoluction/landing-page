"use client";

import { useEffect } from "react";

/**
 * Encaixa galhos e títulos na grade do tronco: cada um começa e termina numa linha de blocos,
 * em qualquer largura de tela. Roda mesmo com menos movimento, porque é alinhamento.
 */
export function Snap() {
  useEffect(() => {
    const orchard = document.querySelector<HTMLElement>(".pomar");
    if (!orchard) return;
    const fit = () => {
      const block = parseFloat(getComputedStyle(orchard).getPropertyValue("--bloco"));
      const top = () => orchard.getBoundingClientRect().top;
      for (const chip of orchard.querySelectorAll<HTMLElement>(".no-tronco")) {
        chip.style.marginTop = chip.style.minHeight = "";
        const box = chip.getBoundingClientRect();
        const shift = (block - ((box.top - top()) % block)) % block;
        chip.style.marginTop = `${shift}px`;
        chip.style.minHeight = `${Math.ceil(box.height / block) * block}px`;
      }
      for (const branch of orchard.querySelectorAll<HTMLElement>(".ramo")) {
        const item = branch.parentElement!;
        const frame = item.querySelector<HTMLElement>(".tela")!;
        const start = item.getBoundingClientRect().top - top();
        const middle = start + frame.offsetTop + frame.offsetHeight / 2;
        branch.style.top = `${Math.round(middle / block) * block - start}px`;
      }
    };
    // Observa o conteúdo, não o próprio pomar, que muda de altura com o encaixe.
    const observer = new ResizeObserver(() => requestAnimationFrame(fit));
    for (const element of orchard.querySelectorAll(".tela, .fruto p")) observer.observe(element);
    observer.observe(document.documentElement);
    document.fonts.ready.then(fit);
    return () => observer.disconnect();
  }, []);
  return null;
}
