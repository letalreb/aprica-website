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

export default function CardAppartamento({ apt, titoloLivello = 3, priorita = false }: { apt: Apt; titoloLivello?: 2 | 3; priorita?: boolean }) {
  const nome = apt.nome.replace(/^Appartamento\s+/i, '');
  const H = titoloLivello === 2 ? 'h2' : 'h3';
  return (
    <a href={`/appartamento/${apt.slug}/`} className="carta-link block h-full no-underline">
      <div className="cornice aspect-[4/5]">
        <img src={apt.image} alt={`${apt.nome}: interni`} loading={priorita ? 'eager' : 'lazy'} fetchPriority={priorita ? 'high' : undefined} width={800} height={1000} className="foto" />
      </div>
      <H className="titolo-carta mt-5 !text-[length:var(--text-2xl)]">{nome}</H>
      <p className="corsivo mt-1 text-muted">{apt.sottotitolo}</p>
      <p className="mt-3 text-[15px] font-medium text-ink">
        {apt.tipo} di {apt.superficieMq} m², fino a {apt.postiLetto} ospiti.
      </p>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{apt.breve}</p>
      <span className="link mt-4 inline-block">Scopri l’appartamento</span>
    </a>
  );
}
