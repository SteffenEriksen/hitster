'use strict';
// Christmas decorations: falling snow + twinkling light garland. No-op for the default theme.
window.applyThemeFx = function applyThemeFx() {
  const on = document.documentElement.classList.contains('theme-christmas');
  let fx = document.getElementById('xmas-fx');
  if (!on) { fx?.remove(); return; }
  if (fx) return;
  fx = document.createElement('div');
  fx.id = 'xmas-fx';
  const flakes = ['❄', '❅', '❆', '•', '✦'];
  let html = '<div class="xmas-lights"></div>';
  for (let i = 0; i < 38; i++) {
    const size = 8 + Math.random() * 16;
    html += `<span class="snowflake" style="left:${(Math.random() * 100).toFixed(1)}%;font-size:${size.toFixed(0)}px;` +
      `animation-duration:${(9 + Math.random() * 12).toFixed(1)}s,${(3 + Math.random() * 4).toFixed(1)}s;` +
      `animation-delay:-${(Math.random() * 20).toFixed(1)}s,-${(Math.random() * 5).toFixed(1)}s;opacity:${(0.35 + Math.random() * 0.5).toFixed(2)}">` +
      `${flakes[i % flakes.length]}</span>`;
  }
  fx.innerHTML = html;
  document.body.appendChild(fx);
};
window.applyThemeFx();
