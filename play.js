'use strict';
const canvas = document.querySelector('#canvas');
const overlay = document.querySelector('#loading');
const message = document.querySelector('#progress-label');
const meter = document.querySelector('#progress');
function fitCanvas() {
  const scale = Math.min(window.devicePixelRatio || 1, 1.25);
  const bounds = canvas.parentElement.getBoundingClientRect();
  canvas.width = Math.max(2, Math.round(bounds.width * scale));
  canvas.height = Math.max(2, Math.round(bounds.height * scale));
}
fitCanvas();
new ResizeObserver(fitCanvas).observe(canvas.parentElement);
window.addEventListener('town-ready', () => {
  overlay.hidden = true;
  canvas.focus({preventScroll:true});
}, {once:true});
const required = typeof Engine === 'function' ? Engine.getMissingFeatures({threads:false}) : ['WebAssembly'];
if (required.length) {
  meter.hidden = true;
  message.textContent = '当前浏览器无法启动 3D 场景，可返回观看实机演示。';
} else {
  const engine = new Engine({executable:'town', canvas, canvasResizePolicy:0, focusCanvas:true,
    fileSizes:{'town.pck':41156612,'town.wasm':39513091}});
  engine.startGame({
    onProgress(current, total) {
      if (total > 0) {
        meter.max = total;
        meter.value = current;
        message.textContent = current < total ? '正在加载小镇　' + Math.floor(100 * current / total) + '%' : '正在打开车站场景…';
      }
    },
    onExit() { if (overlay.hidden) window.location.replace('index.html'); }
  }).catch(error => {
    console.error(error);
    meter.hidden = true;
    message.textContent = '小镇加载失败，可以刷新重试或先看实机演示。';
  });
}
