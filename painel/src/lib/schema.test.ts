import assert from "node:assert/strict";
import test from "node:test";
import { defaultContent, type SectionKey } from "@site/site-content";
import { emptyItem, InvalidContent, normalize, sections, type Field } from "./schema";

const keys = Object.keys(defaultContent) as SectionKey[];

test("o esquema cobre todos os blocos e aceita o conteúdo atual sem mudar nada", () => {
  assert.deepEqual(Object.keys(sections).sort(), [...keys].sort());
  for (const key of keys) {
    assert.deepEqual(normalize(sections[key].fields, defaultContent[key]), defaultContent[key], key);
  }
});

test("descarta campos desconhecidos", () => {
  const result = normalize(sections.cta.fields, { ...defaultContent.cta, extra: "x" });
  assert.ok(!("extra" in result));
});

test("recusa dados inválidos", () => {
  const geral = (patch: object) => () =>
    normalize(sections.geral.fields, { ...defaultContent.geral, ...patch });

  assert.throws(geral({ instagramUrl: "javascript:alert(1)" }), InvalidContent);
  assert.throws(geral({ whatsapp: "123" }), InvalidContent);
  assert.throws(geral({ navLogo: '/media/x.jpg");background:url("https://mau.com' }), InvalidContent);
  assert.throws(geral({ navLogo: "https://outro.com/a.png" }), InvalidContent);
  assert.throws(geral({ weekdayOpen: "8h" }), InvalidContent);
  assert.throws(geral({ city: " " }), InvalidContent);
  assert.doesNotThrow(geral({ saturdayOpen: "", saturdayClose: "" }));
  assert.throws(() => normalize(sections.faq.fields, { ...defaultContent.faq, items: [] }), InvalidContent);
});

test("item novo tem todos os campos da lista", () => {
  const list = sections.founders.fields.find((f) => f.type === "list") as Extract<Field, { type: "list" }>;
  assert.deepEqual(Object.keys(emptyItem(list.fields)), Object.keys(defaultContent.founders.items[0]).sort(
    (a, b) => list.fields.findIndex((f) => f.name === a) - list.fields.findIndex((f) => f.name === b)
  ));
});
