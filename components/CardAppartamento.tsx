type Apt = {
  slug: string;
  nome: string;
  sottotitolo: string;
  breve: string;
  tipo: string;
  superficieMq: number;
  postiLetto: number;
  image: string;
};

export default function CardAppartamento({ apt, titoloLivello = 3 }: { apt: Apt; titoloLivello?: 2 | 3 }) {
  const nome = apt.nome.replace(/^Appartamento\s+/i, '');
  const H = titoloLivello === 2 ? 'h2' : 'h3';
  return (
    <article className="group flex flex-col bg-white border border-linea">
      <a href={`/appartamento/${apt.slug}/`} className="zoom block overflow-hidden" tabIndex={-1} aria-hidden="true">
        <img
          src={apt.image}
          alt=""
          loading="lazy"
          width={800}
          height={1000}
          className="aspect-[4/5] w-full object-cover"
        />
      </a>
      <div className="flex flex-1 flex-col p-6">
        <p className="etichetta">{apt.sottotitolo}</p>
        <H className="mt-2 font-serif text-[2.1rem] leading-none text-inchiostro">{nome}</H>
        <p className="mt-3 text-[15px] leading-relaxed text-cenere">{apt.breve}</p>
        <p className="mt-4 border-t border-linea pt-4 text-[14px] text-inchiostro">
          {apt.tipo} · {apt.superficieMq} m² · {apt.postiLetto} ospiti
        </p>
        <a href={`/appartamento/${apt.slug}/`} className="link-freccia mt-5 self-start" aria-label={`Scopri l’appartamento ${nome}`}>
          Scopri l’appartamento <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  );
}
