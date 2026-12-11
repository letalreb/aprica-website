// Testata delle pagine interne (Banner): percorso, titolo, una riga e il primo contenuto nella stessa sezione.
export default function Intestazione({
  percorso,
  titolo,
  riga,
}: {
  percorso: string;
  titolo: string;
  riga?: string;
}) {
  return (
    <section className="pt-32 md:pt-36" aria-labelledby="titolo-pagina">
      <div className="container">
        <nav aria-label="Percorso" className="mb-8 text-[length:var(--text-sm)] text-muted">
          <ol className="flex gap-2">
            <li><a href="/" className="hover:text-ink hover:underline">Home</a></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink">{percorso}</li>
          </ol>
        </nav>
        <h1 id="titolo-pagina" className="max-w-[24ch]">{titolo}</h1>
        {riga && <p className="lead mt-6">{riga}</p>}
      </div>
    </section>
  );
}
