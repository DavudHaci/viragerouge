import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
      <p className="text-base font-semibold text-signal">Erreur 404</p>
      <h1 className="mt-3 text-5xl sm:text-6xl">Cette page n&apos;existe pas</h1>
      <p className="mt-4 text-muted">
        L&apos;adresse saisie est peut-être erronée, ou la page a été retirée.
      </p>
      <Link
        href="/"
        className="slant-btn mt-8 inline-flex min-h-12 items-center bg-red px-6 py-2.5 font-semibold text-text hover:bg-red-deep"
      >
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
