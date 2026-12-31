/** Chão com blocos soltos: [coluna, linha], em uma faixa que se repete pela largura da tela. */
const scattered = [
  [1, 2], [2, 2], [2, 1], [7, 2], [11, 2], [12, 2], [12, 1], [13, 1], [18, 2], [23, 2], [24, 2], [23, 1],
];

export function Ground() {
  return (
    <svg className="ground" aria-hidden="true">
      <defs>
        <pattern id="chao" width="260" height="30" patternUnits="userSpaceOnUse">
          {scattered.map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x * 10} y={y * 10} width="9" height="9" rx="1.8" />
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="30" fill="url(#chao)" />
    </svg>
  );
}
