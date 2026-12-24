"use client";

import { ImagePlus } from "lucide-react";
import { useId, useRef, useState } from "react";
import { IMAGE_TYPES, uploadImage } from "./upload";

type Props = {
  label: string;
  hint?: string;
  value: string;
  onChange: (url: string) => void;
  /** Imagens originais (/images/...) ficam no site, não no painel. */
  siteUrl: string;
  removable?: boolean;
  /** Logos: mostra a imagem inteira sobre fundo colorido. */
  contain?: boolean;
  position?: number;
};

export default function ImageField({
  label, hint, value, onChange, siteUrl, removable, contain, position,
}: Props) {
  const labelId = useId();
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function choose(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      onChange(await uploadImage(file));
    } catch (failure) {
      setError((failure as Error).message);
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  }

  const src = value.startsWith("/images/") ? siteUrl + value : value;

  return (
    <div role="group" aria-labelledby={labelId}>
      <span id={labelId} className="label">{label}</span>
      <input
        ref={input}
        type="file"
        accept={IMAGE_TYPES}
        hidden
        onChange={(event) => choose(event.target.files?.[0])}
      />
      {value ? (
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt=""
            style={position === undefined ? undefined : { objectPosition: `center ${position}%` }}
            className={`mb-3 h-44 w-full rounded-lg sm:max-w-sm ${
              contain ? "bg-mist object-contain p-5" : "bg-soft object-cover"
            }`}
          />
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn btn-secondary" disabled={busy} onClick={() => input.current?.click()}>
              {busy ? "Enviando…" : "Trocar imagem"}
            </button>
            {removable && (
              <button type="button" className="btn btn-danger" disabled={busy} onClick={() => onChange("")}>
                Remover
              </button>
            )}
          </div>
        </div>
      ) : (
        <button
          type="button"
          disabled={busy}
          onClick={() => input.current?.click()}
          className="flex h-36 w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-mist bg-page text-sm font-semibold text-blue transition-colors hover:border-blue hover:bg-soft sm:max-w-sm"
        >
          <ImagePlus size={22} />
          {busy ? "Enviando…" : "Escolher imagem"}
        </button>
      )}
      {error && <p role="alert" className="mt-2 text-sm font-medium text-red-700">{error}</p>}
      {hint && <p className="hint">{hint}</p>}
    </div>
  );
}
