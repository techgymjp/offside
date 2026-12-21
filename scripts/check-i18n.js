// lang/*.js の文言がそろっているか確かめる: node scripts/check-i18n.js
// - すべての言語に en と同じキーがある(多すぎ・足りないがない)
// - {n} などの差し込みと <b> の数が en と同じ
// - ja 以外に日本語の文字が入っていない
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const dir = path.join(__dirname, '..', 'lang');
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.js'))) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx, { filename: f });
const L = ctx.window.I18N_LANGS;
const en = L.en;
const vars = (s) => (String(s).match(/\{\w+\}/g) || []).sort().join(',');
const bold = (s) => (String(s).match(/<b>/g) || []).length;
let bad = 0;
const err = (m) => { bad++; console.error(m); };
for (const [code, d] of Object.entries(L)) {
  for (const k of Object.keys(en)) {
    if (!(k in d)) { err(`${code}: ${k} がない`); continue; }
    if (vars(d[k]) !== vars(en[k])) err(`${code}: ${k} の差し込みが違う (${vars(d[k])} / en: ${vars(en[k])})`);
    if (bold(d[k]) !== bold(en[k])) err(`${code}: ${k} の <b> の数が違う`);
    if (code !== 'ja' && /[\u3040-\u30ff]/.test(d[k])) err(`${code}: ${k} に日本語の文字がある`);
  }
  for (const k of Object.keys(d)) if (!(k in en)) err(`${code}: ${k} は en にない`);
}
console.log(`${Object.keys(L).length} 言語: ${Object.keys(L).join(' ')}`);
if (bad) { console.error(`${bad} 件の問題`); process.exit(1); }
console.log('OK');
