/* eslint-disable func-names */
/* eslint-disable no-var */

function LoadingBar()
{
var showing = false;
var width = 300;
var height = 28;
var border = 3;

var container = document.createElement('div');
container.id = 'wm-loading-bar';
container.style.position = 'fixed';
container.style.width = width + 'px';
container.style.height = height + 'px';
container.style.borderRadius = '14px';
container.style.border = border + 'px solid rgba(255, 255, 255, 0.92)';
container.style.background = 'rgba(8, 22, 54, 0.86)';
container.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.48), inset 0 2px 6px rgba(0, 0, 0, 0.5)';
container.style.overflow = 'hidden';
container.style.boxSizing = 'border-box';
container.style.zIndex = '9999';

var bar = document.createElement('div');
bar.style.position = 'absolute';
bar.style.left = '0';
bar.style.top = '0';
bar.style.height = '100%';
bar.style.width = '0%';
bar.style.borderRadius = '11px';
bar.style.background = 'linear-gradient(180deg, #ffe24a 0%, #ffb703 52%, #f27405 100%)';
bar.style.boxShadow = 'inset 0 2px 0 rgba(255, 255, 255, 0.45)';
bar.style.transition = 'width 0.12s ease-out';
container.appendChild(bar);

var label = document.createElement('div');
label.style.position = 'absolute';
label.style.inset = '0';
label.style.display = 'flex';
label.style.alignItems = 'center';
label.style.justifyContent = 'center';
label.style.color = '#ffffff';
label.style.fontFamily = "'Lilita One', 'Rubik', sans-serif";
label.style.fontWeight = '800';
label.style.fontSize = '15px';
label.style.letterSpacing = '0.6px';
label.style.textShadow = '0 2px 3px rgba(0, 0, 0, 0.72)';
container.appendChild(label);

function resize()
{
var w = Math.min(320, Math.max(220, Math.round(window.innerWidth * 0.68)));
container.style.width = w + 'px';
container.style.left = Math.round((window.innerWidth - w) * 0.5) + 'px';
container.style.top = Math.round(window.innerHeight * 0.74) + 'px';
}

function show()
{
if (showing) return;
showing = true;
if (window.parent === window) {
document.body.appendChild(container);
window.addEventListener('resize', resize);
resize();
}
setProgress(0);
}

function hide()
{
if (!showing) return;
showing = false;
if (container.parentNode) container.parentNode.removeChild(container);
window.removeEventListener('resize', resize);
}

function setTotal()
{
// Мегабайты намеренно игнорируем — показываем только проценты
}

function setProgress(ratio)
{
if (!isFinite(ratio)) ratio = 0;
if (ratio < 0) ratio = 0;
if (ratio > 1) ratio = 1;

var pct = Math.round(ratio * 100);
bar.style.width = pct + '%';
label.textContent = pct + '%';
if (window.parent && window.parent !== window) {
try { window.parent.postMessage({ type: 'mm_winter_progress', ratio: ratio }, '*'); } catch (e) {}
}
}

show();
this.show = show;
this.hide = hide;
this.setTotal = setTotal;
this.setProgress = setProgress;
}

window.loadingBar = new LoadingBar();
