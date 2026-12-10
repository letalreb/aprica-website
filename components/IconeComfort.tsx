// Icone lineari minimali per le dotazioni (stesso tratto per tutte).
const P = {
  cucina: 'M4 10h16v10H4zM4 14h16M8 6c0-1 1-2 2-2M12 6c0-1 1-2 2-2M9 17h1M14 17h1',
  lavastoviglie: 'M5 3h14v18H5zM5 8h14M8 5.5h.01M11 5.5h5M9 13.5a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
  lavatrice: 'M5 3h14v18H5zM5 7h14M8 5h.01M12 14m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0',
  wifi: 'M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01',
  tv: 'M3 5h18v12H3zM8 21h8M12 17v4',
  riscaldamento: 'M6 20V8M10 20V8M14 20V8M18 20V8M4 8h16M4 20h16M8 4c0 1-1 1-1 2M12 4c0 1-1 1-1 2M16 4c0 1-1 1-1 2',
  box: 'M3 10l9-6 9 6v10H3zM7 20v-7h10v7M7 15.5h10M7 18h10',
  sci: 'M4 20L20 4M8 21L21 8M6 12l2 2M14 4l2 2',
  chiave: 'M8.5 15.5m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0M11.5 12.5L20 4M17 7l2 2M15 9l1.5 1.5',
} as const;

export type NomeIcona = keyof typeof P;

export default function IconaComfort({ nome, className = 'h-7 w-7' }: { nome: NomeIcona; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={P[nome]} />
    </svg>
  );
}

export const COMFORT: { nome: NomeIcona; label: string }[] = [
  { nome: 'cucina', label: 'Cucina attrezzata' },
  { nome: 'lavastoviglie', label: 'Lavastoviglie' },
  { nome: 'lavatrice', label: 'Lavatrice' },
  { nome: 'wifi', label: 'Wi-Fi' },
  { nome: 'tv', label: 'Smart TV' },
  { nome: 'riscaldamento', label: 'Riscaldamento autonomo' },
  { nome: 'box', label: 'Box auto coperto' },
  { nome: 'sci', label: 'Deposito sci' },
  { nome: 'chiave', label: 'Check-in autonomo' },
];
