// Google アナリティクスの測定 ID（G- で始まる番号）をここに入れる。
// G-XXXXXXXXXX のままなら、アクセス解析は読み込まれません。
var GA_ID = 'G-XXXXXXXXXX';

if (GA_ID && GA_ID !== 'G-XXXXXXXXXX') {
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);
}
