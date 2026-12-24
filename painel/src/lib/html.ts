import sanitizeHtml from "sanitize-html";
import { isUploadedImage } from "./schema";

/** Só passa o que o editor sabe produzir. */
export function cleanHtml(html: string) {
  const clean = sanitizeHtml(html, {
    allowedTags: [
      "p", "h2", "h3", "strong", "em", "u", "s", "a", "ul", "ol", "li", "blockquote", "br", "hr", "img",
    ],
    allowedAttributes: { a: ["href", "target", "rel"], img: ["src", "alt", "loading"], ol: ["start"] },
    allowedSchemes: ["https", "http", "mailto", "tel"],
    allowProtocolRelative: false,
    exclusiveFilter: (frame) => frame.tag === "img" && !isUploadedImage(frame.attribs.src),
    transformTags: {
      a: (tagName, attribs) => ({
        tagName,
        attribs: { href: attribs.href ?? "", target: "_blank", rel: "noopener noreferrer" },
      }),
      img: (tagName, attribs) => ({
        tagName,
        attribs: { src: attribs.src ?? "", alt: attribs.alt ?? "", loading: "lazy" },
      }),
    },
  });
  // O editor deixa um parágrafo vazio no fim do texto.
  return clean.replace(/(<p>(<br \/>)?<\/p>\s*)+$/, "");
}

export function plainText(html: string) {
  return sanitizeHtml(html.replace(/<\/(p|h2|h3|li|blockquote)>|<br\s*\/?>/g, "$& "), {
    allowedTags: [],
    allowedAttributes: {},
  })
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

export function summarize(text: string, max = 160) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ") > 0 ? cut.lastIndexOf(" ") : undefined)}…`;
}

export function readingMinutes(html: string) {
  return Math.max(1, Math.round(plainText(html).split(" ").length / 200));
}

export function slugify(text: string) {
  return (
    text
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .slice(0, 80)
      .replace(/^-+|-+$/g, "") || "artigo"
  );
}
