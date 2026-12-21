'use strict';
// 表示言語(15 言語)。文言は lang/<言語>.js にあり、index.html で i18n.js より前に読み込む
// 選び方: URL の ?lang= → タイトル画面で選んだ言語(保存) → 端末の言語 → 英語
// 構成は techgymjp/corner-kick(コーナーキック)の i18n.js と同じ
window.I18N = (() => {
  const dict = window.I18N_LANGS || {};
  // タイトル画面の切り替えに並べる順(ここにある言語だけ使う)
  const ORDER = ['ja', 'en', 'es', 'pt', 'de', 'fr', 'it', 'ko', 'zh-TW', 'id', 'ru', 'vi', 'tr', 'th', 'ar'];
  const LANGS = ORDER.filter((l) => dict[l]);
  const RTL = ['ar'];

  // 'pt-BR' → 'pt'、'zh-Hant-TW' → 'zh-TW'、'in'(古い Android のインドネシア語) → 'id' など
  function match(code) {
    if (!code) return null;
    const c = String(code).replace('_', '-').toLowerCase();
    if (/^zh\b/.test(c)) return dict['zh-TW'] ? 'zh-TW' : null; // 中国語は繁体字だけ(簡体字の端末にも出す)
    if (/^(in|id)\b/.test(c)) return 'id';
    const base = c.split('-')[0];
    return LANGS.includes(base) ? base : null;
  }

  const STORE_KEY = 'offside.lang';
  let saved = null;
  try { saved = localStorage.getItem(STORE_KEY); } catch (e) { /* 保存不可 */ }
  let fromUrl = null;
  try { fromUrl = match(new URLSearchParams(location.search).get('lang')); } catch (e) { /* URL を読めない */ }
  const device = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language]).map(match).find(Boolean);
  let lang = fromUrl || (LANGS.includes(saved) ? saved : null) || device || 'en';
  const listeners = [];

  // t('hud.play', { n: 3, t: 10 }) → 'プレー 3 / 10'
  function t(key, vars) {
    let s = dict[lang][key];
    if (s === undefined) s = dict.en[key];
    if (s === undefined) return key;
    return vars ? s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m)) : s;
  }

  // data-i18n(文字)/ data-i18n-html(太字つきの文)/ data-i18n-href(リンク先)の付いた要素を書き換える
  function apply() {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = RTL.includes(lang) ? 'rtl' : 'ltr'; // アラビア語は右から左。キャンバスの文字もこれに従う
    document.title = t('doc.title');
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    document.querySelectorAll('[data-i18n-href]').forEach((el) => { el.href = t(el.dataset.i18nHref); });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
    document.querySelectorAll('select[data-lang-pick]').forEach((el) => { el.value = lang; });
  }

  // 言語の選択肢(各言語の名前はその言語で書く)
  function fillPicker(sel) {
    sel.innerHTML = '';
    for (const l of LANGS) {
      const o = document.createElement('option');
      o.value = l;
      o.textContent = dict[l]['lang.name'];
      o.lang = l;
      sel.appendChild(o);
    }
    sel.value = lang;
  }

  function setLang(l) {
    if (!dict[l] || l === lang) return;
    lang = l;
    try { localStorage.setItem(STORE_KEY, l); } catch (e) { /* 保存不可 */ }
    apply();
    listeners.forEach((f) => f(l));
  }

  return {
    t, apply, setLang, fillPicker, LANGS,
    get lang() { return lang; },
    get rtl() { return RTL.includes(lang); },
    onChange(f) { listeners.push(f); },
  };
})();
