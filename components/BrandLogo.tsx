interface BrandLogoProps {
  size?: 'sm' | 'lg';
}

// Logo testuale: emblema della cima incisa sull'insegna + "Chalet Holly-Wood".
export default function BrandLogo({ size = 'sm' }: BrandLogoProps) {
  const lg = size === 'lg';
  return (
    <span className="inline-flex items-center gap-3" aria-label="Chalet Holly-Wood">
      <img
        src="/images/brand/emblema.webp"
        alt=""
        aria-hidden="true"
        width={160}
        height={160}
        className={`${lg ? 'h-16 w-16' : 'h-11 w-11 md:h-12 md:w-12'} rounded-full border border-oro/60 object-cover`}
      />
      <span className="leading-none" aria-hidden="true">
        <span className={`block uppercase tracking-[0.38em] text-oro ${lg ? 'text-sm' : 'text-[0.62rem] md:text-[0.7rem]'}`}>Chalet</span>
        <span className={`block font-serif font-semibold text-crema ${lg ? 'text-4xl mt-1' : 'text-2xl md:text-[1.75rem] mt-0.5'}`}>Holly-Wood</span>
      </span>
    </span>
  );
}
