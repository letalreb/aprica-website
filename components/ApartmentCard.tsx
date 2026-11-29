interface ApartmentCardProps {
  slug: string;
  nome: string;
  postiLetto: number;
  descrizione: string;
  image?: string;
  superficieMq: number;
}

export default function ApartmentCard({ slug, nome, postiLetto, descrizione, image, superficieMq }: ApartmentCardProps) {
  const breve = nome.replace(/^Appartamento\s+/i, '');
  return (
    <article className="group h-full">
      <a href={`/appartamento/${slug}`} className="flex h-full flex-col">
        <div className="cornice aspect-[4/3] overflow-hidden bg-legno">
          {image && (
            <img
              src={image}
              alt={`${nome}: interni`}
              loading="lazy"
              className="h-full w-full object-cover brightness-[.92] transition duration-700 ease-out group-hover:scale-[1.03] group-hover:brightness-100"
            />
          )}
        </div>
        <div className="flex flex-1 flex-col pt-5 pb-5 border-b border-oro/35">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-serif text-3xl font-semibold text-crema leading-none group-hover:text-oro transition-colors">{breve}</h3>
            <span className="font-serif text-2xl text-oro whitespace-nowrap">da €60</span>
          </div>
          <p className="mt-2 text-sm text-cenere">
            {postiLetto} ospiti, {superficieMq} m²
          </p>
          <p className="mt-3 text-crema/75 leading-relaxed line-clamp-2">{descrizione}</p>
        </div>
      </a>
    </article>
  );
}
