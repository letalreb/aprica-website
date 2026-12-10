export default function PaginaLegale({ titolo, aggiornata, children }: { titolo: string; aggiornata: string; children: React.ReactNode }) {
  return (
    <article className="mx-auto max-w-[820px] px-5 md:px-8 pt-36 md:pt-44 pb-24">
      <nav aria-label="Percorso" className="mb-6 text-[13px] text-cenere">
        <ol className="flex gap-2">
          <li><a href="/" className="hover:text-inchiostro">Home</a></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-inchiostro">{titolo}</li>
        </ol>
      </nav>
      <h1 className="font-serif text-[2.6rem] md:text-[3.6rem] leading-[1.05] text-inchiostro">{titolo}</h1>
      <p className="mt-3 text-sm text-cenere">Ultimo aggiornamento: {aggiornata}</p>
      <div className="legale mt-10 space-y-5 text-[16px] leading-[1.75] text-cenere">{children}</div>
    </article>
  );
}
