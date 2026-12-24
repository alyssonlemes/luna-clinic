import type { SectionKey } from "@site/site-content";

/**
 * Descreve os campos de cada bloco da landing. O mesmo esquema monta os
 * formulários no navegador e valida os dados no servidor.
 */

type Base = {
  name: string;
  label: string;
  hint?: string;
  /** Subtítulo exibido antes deste campo. */
  heading?: string;
  /** Ocupa meia linha em telas largas. */
  half?: boolean;
  optional?: boolean;
};

export type Field = Base &
  (
    | { type: "text" | "textarea"; max: number }
    | { type: "email" | "phone" | "link" | "time" }
    | { type: "image" }
    | { type: "tags" }
    | { type: "number" | "range"; min: number; max: number }
    | { type: "list"; item: string; titleField: string; fields: Field[]; max: number }
  );

export type SectionDef = { title: string; description: string; fields: Field[] };

const HIGHLIGHT = "Coloque *asteriscos* em volta das palavras que devem aparecer em destaque.";

const text = (name: string, label: string, max: number, extra: Partial<Base> = {}): Field => ({
  type: "text", name, label, max, ...extra,
});
const area = (name: string, label: string, max: number, extra: Partial<Base> = {}): Field => ({
  type: "textarea", name, label, max, ...extra,
});
const image = (name: string, label: string, extra: Partial<Base> = {}): Field => ({
  type: "image", name, label, ...extra,
});

const intro: Field[] = [
  text("eyebrow", "Texto pequeno acima do título", 60),
  text("title", "Título", 160, { hint: HIGHLIGHT }),
];
const introWithSubtitle: Field[] = [...intro, area("subtitle", "Texto de apoio", 500)];

const cards = (label: string, item: string, max: number): Field => ({
  type: "list",
  name: "items",
  label,
  item,
  titleField: "title",
  max,
  fields: [
    text("icon", "Emoji", 16),
    text("title", "Título", 80),
    area("desc", "Descrição", 500),
  ],
});

/** Na ordem em que aparecem no site. */
export const sections: Record<SectionKey, SectionDef> = {
  geral: {
    title: "Contato e logos",
    description: "Telefone, e-mail, endereço, horários, Instagram e logos. Vale para o site inteiro.",
    fields: [
      { type: "phone", name: "whatsapp", label: "WhatsApp", half: true, hint: "Com DDD. Todos os botões de WhatsApp usam este número." },
      { type: "email", name: "email", label: "E-mail exibido no site", half: true },
      { type: "link", name: "instagramUrl", label: "Link do Instagram" },
      text("street", "Rua, número e bairro", 160, { heading: "Endereço" }),
      text("city", "Cidade", 60, { half: true }),
      text("state", "Estado (sigla)", 2, { half: true }),
      text("zip", "CEP", 9, { half: true }),
      { type: "time", name: "weekdayOpen", label: "Segunda a sexta, abre", half: true, optional: true, heading: "Horários", hint: "Deixe os dois horários vazios nos dias em que não abre." },
      { type: "time", name: "weekdayClose", label: "Segunda a sexta, fecha", half: true, optional: true },
      { type: "time", name: "saturdayOpen", label: "Sábado, abre", half: true, optional: true },
      { type: "time", name: "saturdayClose", label: "Sábado, fecha", half: true, optional: true },
      image("navLogo", "Logo do topo", { heading: "Logos", half: true }),
      image("footerLogo", "Logo do rodapé", { half: true, hint: "Aparece sobre fundo azul-escuro." }),
    ],
  },
  hero: {
    title: "Abertura",
    description: "Título principal, foto de capa e botões do topo da página.",
    fields: [
      text("badge", "Etiqueta acima do título", 60),
      text("title", "Título", 160, { hint: HIGHLIGHT }),
      area("subtitle", "Texto de apoio", 500),
      image("image", "Foto de capa"),
      text("primaryCta", "Botão do WhatsApp", 40, { half: true, heading: "Botões" }),
      text("secondaryCta", "Botão que leva à história", 40, { half: true }),
      text("proofTitle", "Linha em negrito", 60, { half: true, heading: "Frase abaixo dos botões" }),
      text("proofText", "Linha menor", 60, { half: true }),
      text("card1Icon", "Emoji", 16, { heading: "Cartão no alto da foto" }),
      text("card1Title", "Título", 40, { half: true }),
      text("card1Text", "Texto", 40, { half: true }),
      text("card2Icon", "Emoji", 16, { heading: "Cartão na base da foto" }),
      text("card2Title", "Título", 40, { half: true }),
      text("card2Text", "Texto", 40, { half: true }),
    ],
  },
  about: {
    title: "Nossa história",
    description: "Texto e foto que contam como a LUNA nasceu, com os três valores.",
    fields: [
      ...intro,
      area("text", "História", 4000, {
        hint: "Pule uma linha para separar os parágrafos. Use **dois asteriscos** para negrito.",
      }),
      image("image", "Foto"),
      text("statNumber", "Número", 10, { half: true, heading: "Selo sobre a foto" }),
      text("statLabel", "Legenda do número", 60, { half: true }),
      { ...cards("Valores", "valor", 6), name: "values" },
    ],
  },
  specialties: {
    title: "Especialidades",
    description: "As áreas de atuação da clínica.",
    fields: [...introWithSubtitle, cards("Especialidades", "especialidade", 12)],
  },
  differentials: {
    title: "Diferenciais",
    description: "Por que escolher a LUNA.",
    fields: [
      ...intro,
      area("text", "Texto de apoio", 600),
      text("cta", "Botão do WhatsApp", 40),
      cards("Diferenciais", "diferencial", 8),
    ],
  },
  founders: {
    title: "Fundadoras",
    description: "Fotos, registro profissional e apresentação de cada uma.",
    fields: [
      ...introWithSubtitle,
      {
        type: "list",
        name: "items",
        label: "Profissionais",
        item: "profissional",
        titleField: "name",
        max: 8,
        fields: [
          text("name", "Nome", 80, { half: true }),
          text("title", "Profissão", 80, { half: true }),
          text("cref", "Registro profissional", 40),
          image("photo", "Foto"),
          { type: "range", name: "photoPosition", label: "Enquadramento da foto", min: 0, max: 100, hint: "Arraste para mostrar mais do alto ou da base da foto." },
          area("bio", "Apresentação", 2500),
          { type: "tags", name: "tags", label: "Etiquetas", hint: "Separe por vírgula.", optional: true },
        ],
      },
    ],
  },
  howItWorks: {
    title: "Como funciona",
    description: "As etapas do atendimento, numeradas automaticamente.",
    fields: [
      ...introWithSubtitle,
      cards("Etapas", "etapa", 8),
      text("closingText", "Frase antes do botão", 120, { half: true, heading: "Final do bloco" }),
      text("cta", "Botão do WhatsApp", 40, { half: true }),
    ],
  },
  testimonials: {
    title: "Depoimentos",
    description: "O que as famílias falam da clínica.",
    fields: [
      ...introWithSubtitle,
      {
        type: "list",
        name: "items",
        label: "Depoimentos",
        item: "depoimento",
        titleField: "name",
        max: 24,
        fields: [
          text("name", "Nome", 80),
          text("emoji", "Emoji", 16, { half: true }),
          { type: "number", name: "stars", label: "Estrelas (1 a 5)", min: 1, max: 5, half: true },
          area("text", "Depoimento", 1000),
        ],
      },
    ],
  },
  faq: {
    title: "Perguntas frequentes",
    description: "Dúvidas comuns das famílias. Também ajudam o site a aparecer no Google.",
    fields: [
      ...introWithSubtitle,
      {
        type: "list",
        name: "items",
        label: "Perguntas",
        item: "pergunta",
        titleField: "question",
        max: 30,
        fields: [text("question", "Pergunta", 200), area("answer", "Resposta", 1500)],
      },
    ],
  },
  cta: {
    title: "Convite para agendar",
    description: "A faixa azul com o convite para a avaliação.",
    fields: [
      text("icon", "Emoji", 16),
      text("title", "Título", 160, { hint: HIGHLIGHT }),
      area("text", "Texto", 500),
      text("primaryCta", "Botão do WhatsApp", 40, { half: true }),
      text("secondaryCta", "Botão que leva ao formulário", 40, { half: true }),
      text("note", "Observação abaixo dos botões", 100),
    ],
  },
  contact: {
    title: "Formulário de contato",
    description: "Títulos da área de contato. Telefone e endereço ficam em “Contato e logos”.",
    fields: [
      ...introWithSubtitle,
      text("formTitle", "Título do formulário", 80),
      text("formText", "Texto do formulário", 200),
    ],
  },
};

export function isSectionKey(value: string): value is SectionKey {
  return Object.hasOwn(sections, value);
}

export const isUploadedImage = (value: unknown): value is string =>
  typeof value === "string" && /^\/media\/[a-z0-9-]+\.(jpg|webp)$/.test(value);

const isImage = (value: string) =>
  isUploadedImage(value) || /^\/images\/[\w-]+\.(jpe?g|png|webp)$/i.test(value);

export type FormData = { [key: string]: unknown };

/** Valor inicial de um item novo em uma lista. */
export function emptyItem(fields: Field[]): FormData {
  return Object.fromEntries(
    fields.map((field) => {
      if (field.type === "tags" || field.type === "list") return [field.name, []];
      if (field.type === "number") return [field.name, field.max];
      if (field.type === "range") return [field.name, 25];
      return [field.name, ""];
    })
  );
}

export class InvalidContent extends Error {}

/** Devolve apenas os campos conhecidos, já limpos, ou lança InvalidContent. */
export function normalize(fields: Field[], input: unknown, where = ""): FormData {
  const source = (input && typeof input === "object" ? input : {}) as FormData;
  return Object.fromEntries(
    fields.map((field) => [field.name, normalizeField(field, source[field.name], where)])
  );
}

function normalizeField(field: Field, value: unknown, where: string): unknown {
  const fail = (message: string): never => {
    throw new InvalidContent(`${where}${field.label}: ${message}`);
  };

  if (field.type === "list") {
    const items = Array.isArray(value) ? value : [];
    if (items.length === 0) fail("mantenha pelo menos um item.");
    if (items.length > field.max) fail(`o limite é de ${field.max} itens.`);
    return items.map((item, i) => normalize(field.fields, item, `${field.label}, item ${i + 1} › `));
  }

  if (field.type === "number" || field.type === "range") {
    const number = Math.round(Number(value));
    if (!(number >= field.min && number <= field.max)) {
      fail(`use um número de ${field.min} a ${field.max}.`);
    }
    return number;
  }

  if (field.type === "tags") {
    const tags = (Array.isArray(value) ? value : [])
      .map((tag) => String(tag).trim())
      .filter(Boolean);
    if (tags.length > 10 || tags.some((tag) => tag.length > 40)) {
      fail("use até 10 etiquetas de no máximo 40 letras.");
    }
    return tags;
  }

  const clean = typeof value === "string" ? value.replace(/\r\n/g, "\n").trim() : "";
  if (!clean) {
    if (!field.optional) fail("preencha este campo.");
    return "";
  }

  switch (field.type) {
    case "text":
    case "textarea":
      if (clean.length > field.max) fail(`o limite é de ${field.max} letras.`);
      return clean;
    case "email":
      if (!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(clean)) fail("confira o e-mail.");
      return clean;
    case "phone": {
      const digits = clean.replace(/\D/g, "").length;
      if (digits < 10 || digits > 13 || !/^[\d\s()+-]+$/.test(clean)) {
        fail("confira o número, com DDD.");
      }
      return clean;
    }
    case "link":
      if (!/^https:\/\/[^\s"<>]+$/.test(clean)) fail("o link precisa começar com https://");
      return clean;
    case "time":
      if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(clean)) fail("use o formato 08:00.");
      return clean;
    case "image":
      if (!isImage(clean)) fail("envie a imagem novamente.");
      return clean;
  }
}
