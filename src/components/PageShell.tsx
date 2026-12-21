import { formatDateFr, isProduction, siteConfig } from "@/lib/site";

export function PreviewNotice() {
  if (isProduction) return null;
  return (
    <aside aria-label="Prévisualisation" className="border-b border-line bg-card px-4 py-2 text-center text-xs text-muted">
      Version de prévisualisation non indexée — les mentions « [À compléter : …] » signalent des informations éditeur
      à fournir avant toute publication.
    </aside>
  );
}

export function PageShell({
  title,
  intro,
  children,
  updated = siteConfig.LAST_EDITORIAL_REVIEW,
}: {
  title: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
  updated?: string;
}) {
  return (
    <>
      <div className="stripes bg-red">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16">
          <h1 className="max-w-4xl text-5xl sm:text-7xl">{title}</h1>
          {intro ? <p className="mt-5 max-w-2xl text-lg">{intro}</p> : null}
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-x-12 px-4 pt-8 sm:px-6 lg:grid-cols-[14rem_minmax(0,46rem)] lg:pt-12">
        <p className="text-sm text-muted">
          Dernière mise à jour
          <br className="hidden lg:block" /> <time dateTime={updated}>{formatDateFr(updated)}</time>
        </p>
        <div className="prose-fr mt-8 min-w-0 text-[1.0625rem] text-text/95 lg:mt-0 [&>h2:first-child]:mt-0">{children}</div>
      </div>
    </>
  );
}
