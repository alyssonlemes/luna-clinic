"use client";

import { ArrowLeft, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import { deletePostAction, savePostAction, type PostForm as Form, type Result } from "@/app/actions";
import PostEditor from "./editor";
import ImageField from "./image-field";
import SaveBar from "./save-bar";
import { useUnsaved } from "./use-unsaved";

type Props = {
  initial: Form;
  status: { published: boolean; slug: string | null };
  authors: { id: string; name: string }[];
  categories: string[];
  siteUrl: string;
};

export default function PostForm({ initial, status: initialStatus, authors, categories, siteUrl }: Props) {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState(initialStatus);
  const [dirty, setDirty] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [pending, startTransition] = useTransition();
  useUnsaved(dirty);

  const latest = useRef(form);
  useEffect(() => { latest.current = form; }, [form]);

  const set = useCallback((patch: Partial<Form>) => {
    setForm((current) => ({ ...current, ...patch }));
    setDirty(true);
  }, []);
  const setHtml = useCallback((html: string) => set({ html }), [set]);

  function save(publish: boolean) {
    startTransition(async () => {
      try {
        const saved = await savePostAction(form, publish, !status.slug);
        setResult(saved);
        if (!saved.ok || !saved.post) return;
        // Se a pessoa continuou escrevendo durante o salvamento, ainda há o que salvar.
        setDirty(latest.current !== form);
        setStatus(saved.post);
      } catch {
        setResult({ ok: false, message: "Não foi possível salvar. Confira a internet e tente de novo." });
      }
    });
  }

  function remove() {
    if (!window.confirm("Excluir este artigo? Não dá para desfazer.")) return;
    setDirty(false);
    startTransition(async () => {
      const failed = await deletePostAction(form.id);
      if (failed) setResult(failed);
    });
  }

  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <div className="mb-6 flex items-center justify-between gap-4">
        <Link href="/artigos" className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-blue hover:text-navy">
          <ArrowLeft size={16} /> Artigos
        </Link>
        {status.published && status.slug && (
          <a href={`${siteUrl}/blog/${status.slug}`} target="_blank" rel="noopener" className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-blue hover:text-navy">
            Ver no site <ExternalLink size={15} />
          </a>
        )}
      </div>

      <label htmlFor="title" className="sr-only">Título do artigo</label>
      <textarea
        id="title"
        rows={1}
        maxLength={160}
        value={form.title}
        placeholder="Título do artigo"
        onChange={(e) => set({ title: e.target.value.replace(/\n/g, " ") })}
        className="mb-5 field-sizing-content w-full resize-none overflow-hidden py-1 bg-transparent text-3xl leading-tight font-semibold placeholder:text-mist focus:outline-none md:text-4xl"
      />

      <PostEditor initial={initial.html} onChange={setHtml} />

      <div className="panel mt-6 grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <ImageField label="Capa" value={form.coverUrl} siteUrl={siteUrl} removable onChange={(coverUrl) => set({ coverUrl })} />
          {form.coverUrl && (
            <div>
              <label htmlFor="coverAlt" className="label">Descrição da capa</label>
              <input id="coverAlt" maxLength={200} value={form.coverAlt} onChange={(e) => set({ coverAlt: e.target.value })} className="field" />
              <p className="hint">Lida em voz alta para quem não enxerga a imagem.</p>
            </div>
          )}
        </div>
        <div className="space-y-5">
          <div>
            <label htmlFor="excerpt" className="label">Resumo</label>
            <textarea id="excerpt" rows={3} maxLength={300} value={form.excerpt} onChange={(e) => set({ excerpt: e.target.value })} className="field" />
            <p className="hint">Aparece na lista de artigos e no Google. Se ficar vazio, usa o começo do texto.</p>
          </div>
          <div>
            <label htmlFor="category" className="label">Categoria</label>
            <input id="category" list="categories" maxLength={40} value={form.category} onChange={(e) => set({ category: e.target.value })} className="field" />
            <datalist id="categories">{categories.map((c) => <option key={c} value={c} />)}</datalist>
          </div>
          <div>
            <label htmlFor="author" className="label">Quem assina</label>
            <select id="author" value={form.authorId} onChange={(e) => set({ authorId: e.target.value })} className="field">
              {authors.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
            </select>
          </div>
        </div>
      </div>

      {status.slug && (
        <button type="button" disabled={pending} onClick={remove} className="btn btn-danger mt-4">Excluir artigo</button>
      )}

      <SaveBar result={result} dirty={dirty}>
        <button type="button" disabled={pending} onClick={() => save(false)} className="btn btn-secondary">
          {status.published ? "Tirar do site" : "Salvar rascunho"}
        </button>
        <button type="button" disabled={pending} onClick={() => save(true)} className="btn btn-primary">
          {pending ? "Salvando…" : status.published ? "Atualizar" : "Publicar"}
        </button>
      </SaveBar>
    </form>
  );
}
