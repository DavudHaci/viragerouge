import { JIS, siteConfig } from "@/lib/site";

/**
 * Warning for online commercial communications: arrêté du 11 juillet 2023 (NOR SPRP2319137A), annexe, 2°.
 * The wording must not be altered. The cartouche stays fixed at the bottom and is at least 15% of the screen height.
 * (The arrêté du 4 mars 2026 covers the gambling operators' own services, not third-party communications.)
 */
export const WARNING_LINE_1 =
  "LES JEUX D'ARGENT ET DE HASARD PEUVENT ÊTRE DANGEREUX : PERTES D'ARGENT, CONFLITS FAMILIAUX, ADDICTION…";
export const WARNING_LINE_2 =
  "RETROUVEZ NOS CONSEILS SUR JOUEURS-INFO-SERVICE.FR (09-74-75-13-13 – APPEL NON SURTAXÉ)";

export function RegulatoryWarning() {
  const logo = siteConfig.GOVERNMENT_LOGO_PATH;
  return (
    <aside aria-label="Message de mise en garde" className="sticky bottom-0 z-50">
      <a
        href={JIS.url}
        rel="noopener noreferrer"
        className="flex min-h-[15vh] items-center gap-3 bg-warning px-3 py-2 font-warning text-black no-underline focus-visible:-outline-offset-4 focus-visible:outline-black sm:gap-5 sm:px-5"
        data-statutory-warning="arrete-2023-07-11"
      >
        {/* Each line fills the cartouche width; below the minimum readable size the text wraps onto
            several lines, as the annex allows. The last sentence is always slightly smaller. */}
        <span className="@container flex min-w-0 flex-1 flex-col justify-center gap-[0.2em] text-left font-bold leading-[1.15]">
          <span className="text-[max(0.8rem,calc(100cqw/56.5))]">{WARNING_LINE_1}</span>
          <span className="text-[max(0.7rem,calc(100cqw/59))]">{WARNING_LINE_2}</span>
        </span>
        <span className="flex shrink-0 items-center self-center bg-white p-1.5">
          {logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logo} alt="Gouvernement" className="h-[clamp(2.25rem,8vh,5rem)] w-auto" />
          ) : (
            <span
              className="flex h-[clamp(2.25rem,8vh,5rem)] w-[clamp(3.5rem,11vh,7rem)] items-center justify-center border border-dashed border-black/50 p-0.5 text-center text-[0.5rem] font-normal leading-tight"
              data-preview-placeholder="government-logo"
            >
              Logo officiel du Gouvernement requis
            </span>
          )}
        </span>
      </a>
    </aside>
  );
}
