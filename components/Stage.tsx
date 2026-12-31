// Semente, broto e árvore desenhados na mesma grade de blocos da logo.
const colors: Record<string, string> = {
  a: "#3454F4",
  v: "#7C4DEB",
  g: "#19AF72",
  c: "#4FCB8E",
  e: "#0E8F5F",
  f: "#FFB020",
};

const drawings = {
  semente: ["......", "......", "......", "......", "..va..", "..av.."],
  broto: ["......", "......", "cc..gg", ".ccgg.", "..va..", "..av.."],
  arvore: [".cfgg.", "ccgfge", "cfggee", ".gefe.", "..va..", ".vvaa."],
};

export function Stage({ name }: { name: keyof typeof drawings }) {
  return (
    <svg className="stage" viewBox="0 0 60 60" aria-hidden="true">
      {drawings[name].flatMap((row, y) =>
        [...row].map((cell, x) =>
          cell === "." ? null : (
            <rect key={`${x}-${y}`} x={x * 10 + 0.5} y={y * 10 + 0.5} width="9" height="9" rx={cell === "f" ? 4.5 : 1.8} fill={colors[cell]} style={{ transitionDelay: `${(5 - y) * 110 + x * 25}ms` }} />
          ),
        ),
      )}
    </svg>
  );
}
