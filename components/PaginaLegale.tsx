export default function PaginaLegale({ titolo, aggiornata, children }: { titolo: string; aggiornata: string; children: React.ReactNode }) {
  return (
    <article className="container pb-[var(--section-gap)] pt-36 md:pt-44"><div className="max-w-[760px]">
      <nav aria-label="Percorso" className="mb-8 text-[length:var(--text-sm)] text-muted">
        <ol className="flex gap-2">
          <li><a href="/" className="hover:text-ink hover:underline">Home</a></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-ink">{titolo}</li>
        </ol>
      </nav>
      <h1>{titolo}</h1>
      <p className="nota mt-4">Ultimo aggiornamento: {aggiornata}</p>
      <div className="legale testo mt-10 space-y-5">{children}</div>
    </div></article>
  );
}
