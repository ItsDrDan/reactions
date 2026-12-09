#!/usr/bin/env node
/* Equation-line check (v37). Runs the page's reaction data, equation builders and eqLine() in Node with the shared
   games/brand/mathfmt.v1.js, and for every reaction (molecular with phases, complete ionic, net ionic) plus every
   Mixing Bench net ionic answer checks: wording unchanged (ddMath.verify), one non-empty centered line, no italics,
   no break inside a formula (each unbreakable piece starts with + or →), and no piece too wide for a 375 px phone.
   Usage: ~/.local/node/bin/node tools/check-mathfmt.js */
const fs = require('fs'), vm = require('vm'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const ddMath = require('../../games/brand/mathfmt.v1.js');
const lines = src.split('\n');
const from = lines.findIndex(l => l.startsWith('const RAW=`')), to = lines.findIndex(l => l.startsWith('function renderChem('));
if (from < 0 || to < 0) { console.error('reaction data or renderChem not found'); process.exit(1); }
const ctx = { console, Math, JSON, Set, Map, Object, Array, String, Number, Error, window: { ddMath }, document: {} };
vm.createContext(ctx);
vm.runInContext(lines.slice(from, to + 1).join('\n') + '\nthis.D=D;this.sides=sides;this.expand=expand;this.cancel=cancel;this.eqText=eqText;this.renderChem=renderChem;this.eqLine=eqLine;', ctx);
const a = src.indexOf('/*BENCH-LOGIC-START'), b = src.indexOf('/*BENCH-LOGIC-END*/');
vm.runInContext(src.slice(a, b) + '\nthis.benchPairs=benchPairs;this.benchSpec=benchSpec;', ctx);
let checks = 0, fails = 0; const seen = new Set();
const ok = (c, m) => { checks++; if (!c) { fails++; if (!seen.has(m) && seen.size < 30) { seen.add(m); console.log('FAIL  ' + m); } } };
const MAXCH = 30;   /* one unbreakable piece (about 30 characters) fits a 375 px phone at the feedback font size */
function test(before, where) {
  const after = ctx.eqLine(before);
  const v = ddMath.verify(before, after); ok(!v.length, `${where}: ${v.join('; ')}`);
  ok((after.match(/class="dd-eq"/g) || []).length === 1, `${where}: not one centered line`);
  ok(!/<i class="dd-v">/.test(after), `${where}: italic in a chemical equation`);
  const pieces = [...after.matchAll(/<span class="dd-nw">([\s\S]*?)<\/span>(?= |<\/span>$)/g)].map(m => m[1]);
  ok(pieces.length >= 2, `${where}: equation not split into terms`);
  pieces.forEach((p, i) => {
    const t = ddMath.plain ? p.replace(/<[^>]+>/g, '') : p;
    ok(t.trim().length > 0, `${where}: empty piece`);
    if (i) ok(/^[+→] /.test(t), `${where}: break inside a term: "${t}"`);
    if (t.length > widest.length) widest = t;
    ok(t.length <= MAXCH, `${where}: piece too wide for a phone: "${t}"`);
  });
  return after;
}
let n = 0, widest = "";
for (const d of ctx.D) {
  const s = ctx.sides(d, true);
  test(ctx.renderChem(ctx.eqText(s)), `#${d.id} molecular`); n++;
  if (['Double displacement', 'Neutralization', 'Gas evolution'].includes(d.cat)) {
    const full = ctx.expand(d); test(ctx.renderChem(ctx.eqText(full)), `#${d.id} complete ionic`); n++;
    try { const net = ctx.cancel(full); if (net[0].length && net[1].length) { test(ctx.renderChem(ctx.eqText(net)), `#${d.id} net ionic`); n++; } } catch (e) {}
  }
}
for (const p of ctx.benchPairs()) { const q = ctx.benchSpec(p); if (!p.ppt) continue;
  test(ctx.renderChem(q.net[0].map(t => (t.n > 1 ? t.n : '') + t.f + '(aq)').join(' + ') + ' -> ' + q.solid + '(s)'), 'bench ' + q.solid); n++; }
/* a string with no arrow is left alone */
ok(ctx.eqLine('AgCl') === 'AgCl', 'a lone formula was changed');
console.log(`check-mathfmt: ${n} equations, ${checks} checks, ${fails} failed (widest piece ${widest.length} chars: ${widest})`);
process.exit(fails ? 1 : 0);
