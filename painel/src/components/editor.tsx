"use client";

import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import { EditorContent, useEditor, useEditorState, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
  Bold, Heading2, Heading3, ImagePlus, Italic, Link2, List, ListOrdered, Minus, Quote, Redo2, Undo2,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { IMAGE_TYPES, uploadImage } from "./upload";

type Props = { initial: string; onChange: (html: string) => void };

export default function PostEditor({ initial, onChange }: Props) {
  const editor = useEditor({
    immediatelyRender: false,
    content: initial,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        code: false,
        codeBlock: false,
        link: { openOnClick: false, defaultProtocol: "https", protocols: ["https", "http", "mailto", "tel"] },
      }),
      Image,
      Placeholder.configure({ placeholder: "Escreva o artigo aqui…" }),
    ],
    editorProps: {
      attributes: { class: "tiptap post-body", role: "textbox", "aria-multiline": "true", "aria-label": "Texto do artigo" },
    },
    onUpdate: ({ editor: current }) => onChange(current.isEmpty ? "" : current.getHTML()),
  });

  return (
    <div className="editor rounded-xl border border-line bg-white">
      {editor && <Toolbar editor={editor} />}
      <EditorContent editor={editor} />
    </div>
  );
}

function Toolbar({ editor }: { editor: Editor }) {
  const fileInput = useRef<HTMLInputElement>(null);
  const [linkUrl, setLinkUrl] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const state = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      bold: e.isActive("bold"),
      italic: e.isActive("italic"),
      h2: e.isActive("heading", { level: 2 }),
      h3: e.isActive("heading", { level: 3 }),
      bullets: e.isActive("bulletList"),
      numbers: e.isActive("orderedList"),
      quote: e.isActive("blockquote"),
      link: e.isActive("link"),
      image: e.isActive("image"),
      imageAlt: (e.getAttributes("image").alt as string | undefined) ?? "",
      canUndo: e.can().undo(),
      canRedo: e.can().redo(),
    }),
  });

  const run = () => editor.chain().focus();

  // O aviso some assim que a pessoa volta a mexer no texto.
  useEffect(() => {
    const clear = () => setError("");
    editor.on("selectionUpdate", clear);
    return () => { editor.off("selectionUpdate", clear); };
  }, [editor]);

  async function insertImage(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      run().setImage({ src: await uploadImage(file) }).run();
    } catch (failure) {
      setError((failure as Error).message);
    } finally {
      setBusy(false);
      if (fileInput.current) fileInput.current.value = "";
    }
  }

  function openLink() {
    setError("");
    if (!editor.isActive("link") && editor.state.selection.empty) {
      setError("Selecione no texto as palavras que vão virar link.");
      return;
    }
    setLinkUrl((editor.getAttributes("link").href as string | undefined) ?? "");
  }

  function applyLink() {
    const typed = linkUrl?.trim() ?? "";
    if (!typed) {
      run().extendMarkRange("link").unsetLink().run();
    } else {
      const href = /^(https?:\/\/|mailto:|tel:)/i.test(typed) ? typed : `https://${typed}`;
      run().extendMarkRange("link").setLink({ href }).run();
    }
    setLinkUrl(null);
  }

  return (
    <div className="sticky top-0 z-10 rounded-t-xl border-b border-line bg-white">
      <div role="toolbar" aria-label="Formatação" className="flex flex-wrap gap-0.5 p-1.5">
        <Tool icon={Heading2} label="Subtítulo" active={state.h2} onClick={() => run().toggleHeading({ level: 2 }).run()} />
        <Tool icon={Heading3} label="Subtítulo menor" active={state.h3} onClick={() => run().toggleHeading({ level: 3 }).run()} />
        <Tool icon={Bold} label="Negrito" active={state.bold} onClick={() => run().toggleBold().run()} />
        <Tool icon={Italic} label="Itálico" active={state.italic} onClick={() => run().toggleItalic().run()} />
        <Tool icon={Link2} label="Link" active={state.link} onClick={openLink} />
        <Tool icon={List} label="Lista" active={state.bullets} onClick={() => run().toggleBulletList().run()} />
        <Tool icon={ListOrdered} label="Lista numerada" active={state.numbers} onClick={() => run().toggleOrderedList().run()} />
        <Tool icon={Quote} label="Destaque" active={state.quote} onClick={() => run().toggleBlockquote().run()} />
        <Tool icon={Minus} label="Linha divisória" onClick={() => run().setHorizontalRule().run()} />
        <Tool icon={ImagePlus} label="Inserir imagem" disabled={busy} onClick={() => fileInput.current?.click()} />
        <Tool icon={Undo2} label="Desfazer" disabled={!state.canUndo} onClick={() => run().undo().run()} />
        <Tool icon={Redo2} label="Refazer" disabled={!state.canRedo} onClick={() => run().redo().run()} />
        <input ref={fileInput} type="file" accept={IMAGE_TYPES} hidden onChange={(e) => insertImage(e.target.files?.[0])} />
      </div>

      {linkUrl !== null && (
        <div className="flex flex-wrap items-center gap-2 border-t border-line p-2">
          <input
            autoFocus
            value={linkUrl}
            aria-label="Endereço do link"
            placeholder="https://…"
            className="field min-w-0 flex-1"
            onChange={(e) => setLinkUrl(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") { e.preventDefault(); applyLink(); }
              if (e.key === "Escape") setLinkUrl(null);
            }}
          />
          <button type="button" className="btn btn-primary" onClick={applyLink}>
            {linkUrl.trim() || !state.link ? "Aplicar" : "Remover link"}
          </button>
        </div>
      )}

      {state.image && linkUrl === null && (
        <div className="border-t border-line p-2">
          <input
            value={state.imageAlt}
            maxLength={200}
            aria-label="Descrição da imagem"
            placeholder="Descreva a imagem para quem não enxerga"
            className="field"
            onChange={(e) => editor.commands.updateAttributes("image", { alt: e.target.value })}
          />
        </div>
      )}

      {(busy || error) && (
        <p role="status" className={`border-t border-line px-4 py-2 text-sm font-medium ${error ? "text-red-700" : "text-slate"}`}>
          {error || "Enviando imagem…"}
        </p>
      )}
    </div>
  );
}

function Tool({ icon: Icon, label, active, disabled, onClick }: {
  icon: LucideIcon; label: string; active?: boolean; disabled?: boolean; onClick: () => void;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      // Mantém a seleção do texto ao clicar no botão.
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={`icon-btn ${active ? "bg-soft text-navy" : ""}`}
    >
      <Icon size={18} />
    </button>
  );
}
