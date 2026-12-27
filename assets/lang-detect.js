/**
 * Up the Moon — 言語の切り替え (client-side)
 * 2026-05-29 主任シエル実装
 *
 * 動作:
 * - ブラウザの言語では転送しない (検索の巡回が日本語のトップを読めなくなるのを避ける・2026-12-27)
 * - 言語を手で選んだ人だけ、次に開いたときに選んだ言語のトップへ移す
 * - 言語切替ボタン (setLanguage('ja' | 'en')) は手動選択を記録
 *
 * GitHub Pages は静的ホスティングのため client-side で redirect する設計
 */

(function () {
  'use strict';

  var STORAGE_KEY = 'upthemoon_lang';
  var path = window.location.pathname;
  var isEn = path.indexOf('/en/') === 0 || path === '/en';
  var isJa = !isEn;

  // ユーザーが手動選択した言語を最優先 (auto-redirect スキップ)
  var userLang = null;
  try { userLang = localStorage.getItem(STORAGE_KEY); } catch (e) {}
  if (userLang) {
    // 手動選択あり → 現在 path と不一致なら 1 回だけ正しい言語に redirect
    if (userLang === 'en' && isJa) {
      window.location.replace('/en' + (path === '/' ? '/' : path));
    } else if (userLang === 'ja' && isEn) {
      window.location.replace(path.replace(/^\/en/, '') || '/');
    }
    return;
  }
})();

// 手動切替ボタン用 (グローバル関数)
function setLanguage(lang) {
  try { localStorage.setItem('upthemoon_lang', lang); } catch (e) {}
  var path = window.location.pathname;
  var isEn = path.indexOf('/en/') === 0 || path === '/en';
  if (lang === 'en' && !isEn) {
    window.location.href = '/en' + (path === '/' ? '/' : path);
  } else if (lang === 'ja' && isEn) {
    window.location.href = path.replace(/^\/en/, '') || '/';
  }
}
