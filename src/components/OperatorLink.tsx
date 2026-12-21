import type { Operator } from "@/lib/site";
import { isSponsored, operatorHref } from "@/lib/site";

/** Plain anchor with the real destination in href. No redirect, no JS navigation. */
export function OperatorLink({
  operator,
  className,
  children,
}: {
  operator: Operator;
  className?: string;
  children: React.ReactNode;
}) {
  const sponsored = isSponsored(operator);
  return (
    <a
      href={operatorHref(operator)}
      rel={sponsored ? "sponsored noopener noreferrer" : "noopener noreferrer"}
      className={className}
      data-operator={operator.slug}
    >
      {children}
      {sponsored ? <span className="sr-only"> (lien commercial)</span> : null}
    </a>
  );
}

export const primaryButton =
  "slant-btn inline-flex min-h-12 items-center justify-center gap-2 bg-red px-6 py-2.5 text-base font-semibold text-text transition-colors hover:bg-red-deep";
export const secondaryButton =
  "slant-btn inline-flex min-h-12 items-center justify-center gap-2 bg-line px-6 py-2.5 text-base font-semibold text-text transition-colors hover:bg-text hover:text-ink";
