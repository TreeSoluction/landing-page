/**
 * Arte em blocos para quem ainda não tem tela no ar: um galho com folhas e um fruto.
 * Não imita o produto. A semente muda a posição do fruto e das folhas.
 */
export function Art({ seed, ripe }: { seed: number; ripe: boolean }) {
  const column = 5 + (seed % 5) * 2; // coluna do fruto
  const leaves = [
    [column - 3, 2], [column - 2, 2], [column - 2, 1],
    [column + 3, 2], [column + 4, 2], [column + 3, 3],
    [(seed * 7) % 4, 1], [(seed * 7) % 4 + 1, 1], [15 - ((seed * 5) % 3), 1],
  ];
  const fruit = [
    [1, 0], [0, 1], [1, 1], [2, 1], [-1, 2], [0, 2], [1, 2], [2, 2], [-1, 3], [0, 3], [1, 3], [2, 3], [0, 4], [1, 4],
  ];
  const block = (x: number, y: number, fill: string) => (
    <rect key={`${fill}-${x}-${y}`} x={x * 20 + 1} y={y * 20 + 1} width="18" height="18" rx="3.5" fill={fill} />
  );
  return (
    <svg className="arte" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {Array.from({ length: 16 }, (_, x) => block(x, 0, x % 2 ? "#7C4DEB" : "#3454F4"))}
      {leaves.map(([x, y], index) => block(x, y, index % 2 ? "#4FCB8E" : "#0E8F5F"))}
      {block(column, 1, "#3454F4")}
      {fruit.map(([x, y]) => block(column + x, y + 2, ripe ? "#FFB020" : "#19AF72"))}
    </svg>
  );
}
