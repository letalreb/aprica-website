interface FullPhotoProps {
  src: string;
  alt: string;
  position?: string;
  priority?: boolean;
  tall?: boolean;
  split?: boolean;
  children: React.ReactNode;
}

// Sezione a tutto schermo con foto e testo in basso: il modulo base dell'impaginazione "rivista".
function Split({ src, alt, position, children }: { src: string; alt: string; position: string; children: React.ReactNode }) {
  // Foto verticali: a tutto schermo su telefono, affiancate al testo su schermi larghi.
  return (
    <section className="relative bg-notte md:grid md:grid-cols-2 md:min-h-[86svh]">
      <div className="relative h-[78svh] min-h-[520px] md:h-auto md:min-h-0 md:order-2">
        <img src={src} alt={alt} style={{ objectPosition: position }} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-notte via-notte/30 to-transparent md:hidden" aria-hidden="true" />
      </div>
      <div className="absolute inset-x-0 bottom-0 px-6 pb-12 md:static md:flex md:items-end md:px-12 md:pb-20 md:pt-20"><div>{children}</div></div>
    </section>
  );
}

export default function FullPhoto({ src, alt, position = 'center', priority = false, tall = false, split = false, children }: FullPhotoProps) {
  if (split) return <Split src={src} alt={alt} position={position}>{children}</Split>;
  return (
    <section className={`relative w-full overflow-hidden bg-notte ${tall ? 'h-[94svh] min-h-[560px]' : 'h-[74svh] md:h-[82svh] min-h-[500px]'}`}>
      <img
        src={src}
        alt={alt}
        style={{ objectPosition: position }}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-notte via-notte/40 to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-notte/70 to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0">
        <div className="container mx-auto px-6 md:px-12 pb-12 md:pb-20">{children}</div>
      </div>
    </section>
  );
}
