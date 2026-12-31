/** Logo horizontal oficial. Em fundo escuro usa a versão clara. */
export function Logo({ dark = false }: { dark?: boolean }) {
  const light = "/logo/logo-horizontal.svg";
  const inverse = "/logo/logo-horizontal-fundo-escuro.svg";
  return (
    <picture>
      {!dark && <source srcSet={inverse} media="(prefers-color-scheme: dark)" />}
      <img src={dark ? inverse : light} alt="SoluctionTree" width={205} height={40} />
    </picture>
  );
}
