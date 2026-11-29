interface ApartmentCardProps {
  slug: string;
  nome: string;
  postiLetto: number;
  descrizione: string;
  image?: string;
  superficieMq: number;
}

export default function ApartmentCard({ slug, nome, postiLetto, descrizione, image, superficieMq }: ApartmentCardProps) {
  return (
    <article className="group h-full bg-intonaco rounded-md overflow-hidden shadow-elegant">
      <a href={`/appartamento/${slug}`} className="flex h-full flex-col focus-visible:outline-offset-[-3px]">
        <div className="relative aspect-[4/3] overflow-hidden bg-pietra">
          {image && (
            <img
              src={image}
              alt={`${nome}: interni`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          )}
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-serif text-2xl font-bold text-ardesia leading-tight">{nome}</h3>
          <p className="mt-1 text-pietra font-medium">
            {postiLetto} ospiti, {superficieMq} m²
          </p>
          <p className="mt-3 text-ardesia/80 leading-relaxed line-clamp-3">{descrizione}</p>
          <div className="mt-auto pt-5 flex items-baseline justify-between border-t border-ardesia/15">
            <span className="text-ardesia">
              da <span className="font-serif text-2xl font-bold">€60</span> a notte
            </span>
            <span className="font-bold text-larice group-hover:underline underline-offset-4">Dettagli</span>
          </div>
        </div>
      </a>
    </article>
  );
}
