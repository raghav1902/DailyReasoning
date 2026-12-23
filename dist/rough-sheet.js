/* Offline squared-paper Rough Sheet (HTML5 Canvas + Pointer Events). */

export function roughSheetHtml(ctx) {
  if (!ctx || !ctx.roughOpen) return '';
  const erase = Boolean(ctx.roughEraser);
  return '<section class="roughSheetWrap" aria-label="Rough calculation sheet">' +
    '<div class="roughToolbar"><span class="roughTitle">Rough Sheet</span>' +
    '<div class="row roughTools">' +
    '<button class="placementFilterChip' + (!erase ? ' on' : '') + '" data-act="roughTool:pen" aria-pressed="' + (!erase ? 'true' : 'false') + '">Pen</button>' +
    '<button class="placementFilterChip' + (erase ? ' on' : '') + '" data-act="roughTool:erase" aria-pressed="' + (erase ? 'true' : 'false') + '">Eraser</button>' +
    '<button class="subtle compactBtn" data-act="roughUndo">Undo</button>' +
    '<button class="subtle compactBtn" data-act="roughClear">Clear</button>' +
    '<button class="subtle compactBtn" data-act="toggleRoughSheet" aria-label="Close rough sheet">Done</button>' +
    '</div></div>' +
    '<canvas class="roughCanvas" aria-label="Rough calculation drawing area"></canvas></section>';
}

export function redrawRoughCanvas(canvas, ctx, idx = 0) {
  if (!canvas || !ctx) return;
  const c2d = canvas.getContext?.('2d');
  if (!c2d) return;
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(240, Math.round(rect.width || 300));
  const h = Math.max(150, Math.round(rect.height || 190));
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
    canvas.width = w * dpr;
    canvas.height = h * dpr;
  }
  c2d.setTransform(dpr, 0, 0, dpr, 0, 0);
  c2d.clearRect(0, 0, w, h);
  const strokes = ctx.roughNotes?.[idx] || [];
  const ink = document.body.classList.contains('theme-midnight') ? '#e9ece4' : '#1f2a24';
  c2d.lineCap = 'round';
  c2d.lineJoin = 'round';
  for (const st of strokes) {
    if (!st.pts?.length) continue;
    c2d.save();
    if (st.erase) {
      c2d.globalCompositeOperation = 'destination-out';
      c2d.lineWidth = 14;
      c2d.strokeStyle = 'rgba(0,0,0,1)';
    } else {
      c2d.globalCompositeOperation = 'source-over';
      c2d.lineWidth = 2.2;
      c2d.strokeStyle = ink;
    }
    c2d.beginPath();
    st.pts.forEach(([nx, ny], i) => {
      const x = nx * w, y = ny * h;
      if (i === 0) c2d.moveTo(x, y);
      else c2d.lineTo(x, y);
    });
    if (st.pts.length === 1) c2d.lineTo(st.pts[0][0] * w + 0.1, st.pts[0][1] * h + 0.1);
    c2d.stroke();
    c2d.restore();
  }
}

export function initRoughCanvas(root, ctx, idx = 0) {
  const canvas = root?.querySelector?.('.roughCanvas');
  if (!canvas || !ctx || !ctx.roughOpen) return;
  redrawRoughCanvas(canvas, ctx, idx);
  let activeStroke = null;
  const pointFor = ev => {
    const r = canvas.getBoundingClientRect();
    return [
      Math.max(0, Math.min(1, (ev.clientX - r.left) / Math.max(1, r.width))),
      Math.max(0, Math.min(1, (ev.clientY - r.top) / Math.max(1, r.height)))
    ];
  };
  canvas.onpointerdown = ev => {
    ev.preventDefault();
    canvas.setPointerCapture?.(ev.pointerId);
    ctx.roughNotes ??= {};
    ctx.roughNotes[idx] ??= [];
    activeStroke = { erase: Boolean(ctx.roughEraser), pts: [pointFor(ev)] };
    ctx.roughNotes[idx].push(activeStroke);
    redrawRoughCanvas(canvas, ctx, idx);
  };
  canvas.onpointermove = ev => {
    if (!activeStroke) return;
    ev.preventDefault();
    activeStroke.pts.push(pointFor(ev));
    redrawRoughCanvas(canvas, ctx, idx);
  };
  const end = () => { activeStroke = null; };
  canvas.onpointerup = end;
  canvas.onpointercancel = end;
}
