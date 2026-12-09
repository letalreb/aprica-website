'use client';

import type { InputHTMLAttributes } from 'react';

// Campo data che apre il calendario cliccando ovunque sul campo (non solo sull'icona).
export default function DateInput(props: InputHTMLAttributes<HTMLInputElement>) {
  const apri = (el: HTMLInputElement) => {
    try {
      el.showPicker?.();
    } catch {
      /* browser senza showPicker: resta il comportamento nativo */
    }
  };
  return (
    <input
      type="date"
      lang="it"
      {...props}
      onClick={(e) => {
        apri(e.currentTarget);
        props.onClick?.(e);
      }}
      className={`campo-data cursor-pointer ${props.className ?? ''}`}
    />
  );
}
