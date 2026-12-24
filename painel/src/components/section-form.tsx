"use client";

import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { Fragment, useEffect, useId, useRef, useState, useTransition } from "react";
import type { SectionKey } from "@site/site-content";
import { saveSectionAction, type Result } from "@/app/actions";
import { emptyItem, sections, type Field, type FormData } from "@/lib/schema";
import ImageField from "./image-field";
import SaveBar from "./save-bar";
import { useUnsaved } from "./use-unsaved";

/**
 * As mudanças são sempre funções sobre o valor mais recente. Assim, uma imagem
 * que termina de enviar não desfaz o que foi digitado durante o envio.
 */
type Update<T> = (change: (current: T) => T) => void;

type Props = { section: SectionKey; initial: object; siteUrl: string };

export default function SectionForm({ section, initial, siteUrl }: Props) {
  const [data, setData] = useState(initial as FormData);
  const [dirty, setDirty] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [pending, startTransition] = useTransition();
  useUnsaved(dirty);

  const latest = useRef(data);
  useEffect(() => { latest.current = data; }, [data]);

  function save() {
    startTransition(async () => {
      try {
        const saved = await saveSectionAction(section, data);
        setResult(saved);
        // Se a pessoa continuou escrevendo durante o salvamento, ainda há o que salvar.
        if (saved.ok) setDirty(latest.current !== data);
      } catch {
        setResult({ ok: false, message: "Não foi possível salvar. Confira a internet e tente de novo." });
      }
    });
  }

  return (
    <form onSubmit={(event) => { event.preventDefault(); save(); }}>
      <div className="panel">
        <Fields
          fields={sections[section].fields}
          data={data}
          siteUrl={siteUrl}
          onChange={(change) => { setData(change); setDirty(true); }}
        />
      </div>
      <SaveBar result={result} dirty={dirty}>
        <button type="submit" disabled={pending || !dirty} className="btn btn-primary">
          {pending ? "Publicando…" : "Publicar alterações"}
        </button>
      </SaveBar>
    </form>
  );
}

function Fields({ fields, data, siteUrl, onChange }: {
  fields: Field[]; data: FormData; siteUrl: string; onChange: Update<FormData>;
}) {
  return (
    <div className="grid grid-cols-1 gap-x-5 gap-y-6 sm:grid-cols-2">
      {fields.map((field) => (
        <Fragment key={field.name}>
          {field.heading && (
            <h2 className="border-t border-line pt-6 text-lg font-semibold sm:col-span-2">{field.heading}</h2>
          )}
          <div className={field.half ? "" : "sm:col-span-2"}>
            <Input
              field={field}
              value={data[field.name]}
              data={data}
              siteUrl={siteUrl}
              onChange={(change) => onChange((current) => ({ ...current, [field.name]: change(current[field.name]) }))}
            />
          </div>
        </Fragment>
      ))}
    </div>
  );
}

function Input({ field, value, data, siteUrl, onChange }: {
  field: Field; value: unknown; data: FormData; siteUrl: string; onChange: Update<unknown>;
}) {
  const id = useId();
  const replace = (next: unknown) => onChange(() => next);

  if (field.type === "list") {
    return <ListField field={field} items={(value as FormData[]) ?? []} siteUrl={siteUrl} onChange={onChange as Update<FormData[]>} />;
  }
  if (field.type === "image") {
    return (
      <ImageField
        label={field.label}
        hint={field.hint}
        value={String(value ?? "")}
        siteUrl={siteUrl}
        contain={field.name.endsWith("Logo")}
        position={typeof data.photoPosition === "number" ? data.photoPosition : undefined}
        onChange={replace}
      />
    );
  }

  return (
    <>
      <label htmlFor={id} className="label">{field.label}</label>
      <Control id={id} field={field} value={value} onChange={replace} />
      {field.hint && <p className="hint">{field.hint}</p>}
    </>
  );
}

const INPUT_TYPES = { text: "text", email: "email", phone: "tel", link: "url", time: "time" } as const;

function Control({ id, field, value, onChange }: {
  id: string;
  field: Exclude<Field, { type: "list" } | { type: "image" }>;
  value: unknown;
  onChange: (value: unknown) => void;
}) {
  switch (field.type) {
    case "textarea":
      return (
        <textarea
          id={id} maxLength={field.max} value={String(value ?? "")}
          onChange={(e) => onChange(e.target.value)}
          className="field field-sizing-content min-h-24 leading-relaxed"
        />
      );
    case "tags":
      return <TagsInput id={id} value={(value as string[]) ?? []} onChange={onChange} />;
    case "range":
      return (
        <input
          id={id} type="range" min={field.min} max={field.max} value={Number(value)}
          onChange={(e) => onChange(e.target.valueAsNumber)}
          className="block h-10 w-full accent-blue sm:max-w-sm"
        />
      );
    case "number":
      return (
        <input
          id={id} type="number" min={field.min} max={field.max} required value={value as number | ""}
          onChange={(e) => onChange(e.target.value === "" ? "" : e.target.valueAsNumber)}
          className="field"
        />
      );
    default:
      return (
        <input
          id={id}
          type={INPUT_TYPES[field.type]}
          maxLength={field.type === "text" ? field.max : undefined}
          value={String(value ?? "")}
          onChange={(e) => onChange(e.target.value)}
          className="field"
        />
      );
  }
}

/** Guarda o texto digitado à parte, para a vírgula não sumir enquanto se escreve. */
function TagsInput({ id, value, onChange }: { id: string; value: string[]; onChange: (tags: string[]) => void }) {
  const [text, setText] = useState(value.join(", "));
  return (
    <input
      id={id}
      value={text}
      className="field"
      onChange={(e) => {
        setText(e.target.value);
        onChange(e.target.value.split(",").map((tag) => tag.trim()).filter(Boolean));
      }}
    />
  );
}

function ListField({ field, items, siteUrl, onChange }: {
  field: Extract<Field, { type: "list" }>;
  items: FormData[];
  siteUrl: string;
  onChange: Update<FormData[]>;
}) {
  // Chaves estáveis: mover ou remover um item não mistura o que foi digitado nos outros.
  const counter = useRef(items.length);
  const [keys, setKeys] = useState(() => items.map((_, i) => i));
  const latestKeys = useRef(keys);
  const [openKey, setOpenKey] = useState<number | null>(null);

  function reorder(change: <T>(list: T[]) => T[]) {
    latestKeys.current = change(latestKeys.current);
    setKeys(latestKeys.current);
    onChange(change);
  }

  function move(index: number, by: number) {
    reorder((list) => {
      const copy = [...list];
      [copy[index], copy[index + by]] = [copy[index + by], copy[index]];
      return copy;
    });
  }

  function add() {
    const key = counter.current++;
    latestKeys.current = [...latestKeys.current, key];
    setKeys(latestKeys.current);
    setOpenKey(key);
    onChange((list) => [...list, emptyItem(field.fields)]);
  }

  function remove(index: number) {
    if (!window.confirm(`Remover ${field.item}? A mudança só vale depois de publicar.`)) return;
    reorder((list) => list.filter((_, i) => i !== index));
  }

  function changeItem(key: number, change: (item: FormData) => FormData) {
    const index = latestKeys.current.indexOf(key);
    if (index === -1) return;
    onChange((list) => list.map((item, i) => (i === index ? change(item) : item)));
  }

  return (
    <section className="border-t border-line pt-6">
      <h2 className="mb-4 text-lg font-semibold">{field.label}</h2>
      <ul className="space-y-3">
        {items.map((item, i) => {
          const title = String(item[field.titleField] || "") || `Novo item: ${field.item}`;
          const open = openKey === keys[i];
          return (
            <li key={keys[i]} className="rounded-lg border border-line">
              <div className="flex items-center gap-1 p-1.5">
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenKey(open ? null : keys[i])}
                  className="min-h-10 min-w-0 flex-1 truncate rounded-lg px-3 text-left font-medium hover:bg-soft"
                >
                  {title}
                </button>
                <button type="button" className="icon-btn" disabled={i === 0} aria-label={`Subir: ${title}`} onClick={() => move(i, -1)}><ArrowUp size={17} /></button>
                <button type="button" className="icon-btn" disabled={i === items.length - 1} aria-label={`Descer: ${title}`} onClick={() => move(i, 1)}><ArrowDown size={17} /></button>
                <button type="button" className="icon-btn hover:text-red-700" disabled={items.length === 1} aria-label={`Remover: ${title}`} onClick={() => remove(i)}><Trash2 size={17} /></button>
              </div>
              {open && (
                <div className="border-t border-line p-4 md:p-5">
                  <Fields
                    fields={field.fields}
                    data={item}
                    siteUrl={siteUrl}
                    onChange={(change) => changeItem(keys[i], change)}
                  />
                </div>
              )}
            </li>
          );
        })}
      </ul>
      {items.length < field.max && (
        <button type="button" onClick={add} className="btn btn-secondary mt-4">
          <Plus size={17} /> Adicionar {field.item}
        </button>
      )}
    </section>
  );
}
