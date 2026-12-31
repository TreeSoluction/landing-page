import { tree } from "@/lib/tree";

/** A árvore da logo, montada peça por peça quando a página abre. */
export function Tree() {
  return (
    <svg className="tree" viewBox="59 19 280 256" role="img" aria-label="Árvore feita de blocos, com frutos">
      {tree.filter(([, y]) => y < 276).map(([x, y, size, radius, fill], index) => (
        <rect
          key={index}
          x={x}
          y={y}
          width={size}
          height={size}
          rx={radius}
          fill={fill}
          style={{ animationDelay: `${index * 9}ms` }}
        />
      ))}
    </svg>
  );
}
