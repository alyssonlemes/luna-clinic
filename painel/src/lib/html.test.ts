import assert from "node:assert/strict";
import test from "node:test";
import { cleanHtml, plainText, readingMinutes, slugify, summarize } from "./html";

test("remove scripts, eventos e links perigosos", () => {
  const html = cleanHtml(
    '<p onclick="x()">Oi <script>alert(1)</script><a href="javascript:alert(1)">a</a></p><iframe src="https://x"></iframe>'
  );
  assert.doesNotMatch(html, /script|onclick|javascript|iframe/);
  assert.match(html, /<p>Oi /);
});

test("aceita só imagens enviadas pelo painel", () => {
  assert.equal(cleanHtml('<img src="https://outro.com/a.jpg">'), "");
  assert.equal(cleanHtml('<img src="//outro.com/a.jpg">'), "");
  assert.match(cleanHtml('<img src="/media/abc-1.jpg" alt="Bebê">'), /src="\/media\/abc-1\.jpg" alt="Bebê"/);
});

test("mantém a formatação do editor", () => {
  const html = "<h2>Título</h2><p><strong>a</strong> <em>b</em></p><ul><li><p>c</p></li></ul>";
  assert.equal(cleanHtml(html), html);
  assert.equal(cleanHtml(`${html}<p></p><p><br></p>`), html);
});

test("texto, resumo e endereço", () => {
  assert.equal(plainText("<h2>A &amp; B</h2><p>c</p>"), "A & B c");
  assert.equal(slugify("Torcicolo congênito: o que é?"), "torcicolo-congenito-o-que-e");
  assert.equal(slugify("!!!"), "artigo");
  assert.ok(summarize("palavra ".repeat(50)).length <= 160);
  assert.equal(readingMinutes("<p>oi</p>"), 1);
});
