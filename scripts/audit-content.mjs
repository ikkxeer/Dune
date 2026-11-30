import ts from "typescript";
import fs from "node:fs";
const load = async (f) => {
  const src = fs.readFileSync(f, "utf8").replace(/^import type.*$/m, "");
  const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
  return import("data:text/javascript;base64," + Buffer.from(js).toString("base64"));
};
const wc = (s) => s.trim().split(/\s+/).length;
const out = [];
const chk = (name, l, min, max) => {
  for (const lang of ["es", "en"]) {
    const n = wc(l[lang]);
    if (n < min || n > max) out.push(`${name} [${lang}] ${n} (want ${min}-${max})`);
  }
};
const { universe } = await load("src/content/universe.ts");
chk("intro", universe.intro, 40, 60);
for (const c of universe.chapters) {
  chk(c.id + ".kicker", c.kicker, 1, 2); chk(c.id + ".title", c.title, 1, 7); chk(c.id + ".body", c.body, 70, 110);
  if (c.aside) chk(c.id + ".aside", c.aside, 20, 45);
}
for (const g of universe.glossary) chk("gloss " + g.term, g.definition, 12, 30);
console.log("chapters", universe.chapters.length, "glossary", universe.glossary.length, "images", universe.chapters.filter(c => c.image).length);
const { planets, arrakisLocations, arrakisDossier } = await load("src/content/planets.ts");
const lum = (h) => { const c = [1,3,5].map(i => parseInt(h.slice(i,i+2),16)/255).map(v => v <= 0.03928 ? v/12.92 : ((v+0.055)/1.055)**2.4); return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]; };
const ratio = (a,b) => { const [x,y] = [lum(a),lum(b)].sort((p,q)=>q-p); return (x+0.05)/(y+0.05); };
for (const p of planets) {
  chk(p.id + ".tagline", p.tagline, 1, 10); chk(p.id + ".desc", p.description, 70, 100); chk(p.id + ".rulers", p.rulers, 1, 15);
  if (p.facts.length < 3 || p.facts.length > 4) out.push(p.id + " facts " + p.facts.length);
  for (const f of p.facts) { chk(p.id + ".fact.label", f.label, 1, 3); chk(p.id + ".fact.value", f.value, 1, 12); }
  console.log(p.id, "contrast", ratio(p.palette.ink, p.palette.bg).toFixed(2));
  for (const k of ["bg","accent","ink","secondary"]) if (!/^#[0-9a-f]{6}$/.test(p.palette[k])) out.push(p.id + " bad hex " + k);
}
for (const l of arrakisLocations) {
  chk(l.id + ".summary", l.summary, 40, 70);
  if (l.details.length !== 3) out.push(l.id + " details " + l.details.length);
  for (const f of l.details) { chk(l.id + ".d.label", f.label, 1, 3); chk(l.id + ".d.value", f.value, 1, 12); }
}
for (const d of arrakisDossier) chk("dossier " + d.id, d.body, 55, 85);
const { technology } = await load("src/content/technology.ts");
for (const t of technology) {
  chk(t.id + ".category", t.category, 1, 3); chk(t.id + ".summary", t.summary, 30, 50);
  if (t.details.length < 2 || t.details.length > 3) out.push(t.id + " details " + t.details.length);
  t.details.forEach((d, i) => { chk(t.id + ".detail" + i, d.text, 40, 75); if (d.spoiler > 1) out.push(t.id + " spoiler>1"); });
  if (t.interpretationNote) chk(t.id + ".note", t.interpretationNote, 1, 30); else out.push(t.id + " no note");
  for (const h of t.hotspots) { chk(t.id + "." + h.id + ".label", h.label, 1, 3); chk(t.id + "." + h.id + ".text", h.text, 18, 40); }
  console.log(t.id, t.hotspots.map(h => h.id).join(","));
}
console.log(out.length ? out.join("\n") : "ALL LENGTHS OK");
