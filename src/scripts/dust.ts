// Live dust: shapes drawn as loose grains that scatter afresh twelve times a second,
// like film grain. One small WebGL canvas sits over the host and draws every item in it.

export interface Grain {
  /** The element whose place and size the grains take. */
  el: HTMLElement;
  /** Draws the shape, in CSS pixels, with 0,0 at the element's top left corner. */
  paint: (c: CanvasRenderingContext2D, w: number, h: number) => void;
  /** 0 hides the item, 1 shows it in full. */
  alpha: number;
  /** 0 is the clean shape, 1 is fully scattered. */
  amount: number;
}

interface Options {
  color: [number, number, number];
  /** How far a grain strays, as a standard deviation in CSS pixels. */
  spread: () => number;
  /** Share of the grains that stay visible at full scatter. */
  keep: number;
}

const FPS = 12;
const PAD = 28;

const VERT = `attribute vec2 p; uniform vec4 box; uniform vec2 view; varying vec2 uv;
void main() { uv = p; vec2 q = (box.xy + p * box.zw) / view * 2.0 - 1.0; gl_Position = vec4(q.x, -q.y, 0.0, 1.0); }`;

// Each pixel looks up the shape at a random, bell-curved distance from itself, then a share of them drop out.
const FRAG = `precision highp float;
varying vec2 uv; uniform sampler2D shape; uniform vec2 size; uniform vec3 color;
uniform float alpha, amount, spread, keep, seed;
vec3 hash(vec3 v) { v = fract(v * vec3(0.1031, 0.1030, 0.0973)); v += dot(v, v.yxz + 33.33); return fract((v.xxy + v.yxx) * v.zyx); }
void main() {
  // Cells a touch larger than a pixel give the grains uneven sizes.
  vec3 h = hash(vec3(floor(gl_FragCoord.xy / 1.35), seed));
  float r = sqrt(-2.0 * log(max(h.x, 0.0001))) * spread * amount;
  float t = 6.2831853 * h.y;
  float a = texture2D(shape, uv + r * vec2(cos(t), sin(t)) / size).a;
  a *= step(h.z, mix(1.0, keep, amount)) * alpha;
  gl_FragColor = vec4(color * a, a);
}`;

export function createDust(host: HTMLElement, items: Grain[], o: Options) {
  const canvas = document.createElement('canvas');
  canvas.className = 'dust';
  canvas.setAttribute('aria-hidden', 'true');
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return null;

  const prog = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    gl.attachShader(prog, s);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const u = (n: string) => gl.getUniformLocation(prog, n);
  const at = { box: u('box'), view: u('view'), size: u('size'), color: u('color'), alpha: u('alpha'), amount: u('amount'), spread: u('spread'), keep: u('keep'), seed: u('seed') };

  const tex = items.map(() => {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
    return t;
  });
  const boxes: number[][] = [];
  const pen = document.createElement('canvas');
  const c = pen.getContext('2d')!;
  let dpr = 1;

  // offset* ignores transforms, so a reveal in progress does not shift the grains.
  const place = (el: HTMLElement) => {
    let x = 0, y = 0;
    for (let e: HTMLElement | null = el; e && e !== host; e = e.offsetParent as HTMLElement | null) { x += e.offsetLeft; y += e.offsetTop; }
    return [x, y];
  };

  function build() {
    const w = host.offsetWidth, h = host.offsetHeight;
    if (!w || !h) return;
    dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round((w + PAD * 2) * dpr);
    canvas.height = Math.round((h + PAD * 2) * dpr);
    canvas.style.cssText = `left:${-PAD}px;top:${-PAD}px;width:${w + PAD * 2}px;height:${h + PAD * 2}px`;
    gl!.viewport(0, 0, canvas.width, canvas.height);
    items.forEach((it, i) => {
      const [x, y] = place(it.el);
      const iw = it.el.offsetWidth, ih = it.el.offsetHeight;
      pen.width = Math.ceil((iw + PAD * 2) * dpr);
      pen.height = Math.ceil((ih + PAD * 2) * dpr);
      c.setTransform(dpr, 0, 0, dpr, PAD * dpr, PAD * dpr);
      it.paint(c, iw, ih);
      boxes[i] = [Math.round(x * dpr), Math.round(y * dpr), pen.width, pen.height];
      gl!.bindTexture(gl!.TEXTURE_2D, tex[i]);
      gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA, gl!.RGBA, gl!.UNSIGNED_BYTE, pen);
    });
    draw();
  }

  let seed = 1;
  function draw() {
    gl!.clearColor(0, 0, 0, 0);
    gl!.clear(gl!.COLOR_BUFFER_BIT);
    gl!.uniform2f(at.view, canvas.width, canvas.height);
    gl!.uniform3f(at.color, o.color[0] / 255, o.color[1] / 255, o.color[2] / 255);
    gl!.uniform1f(at.spread, o.spread() * dpr);
    gl!.uniform1f(at.keep, o.keep);
    gl!.uniform1f(at.seed, seed);
    items.forEach((it, i) => {
      const b = boxes[i];
      if (!b || it.alpha < 0.004) return;
      gl!.bindTexture(gl!.TEXTURE_2D, tex[i]);
      gl!.uniform4f(at.box, b[0], b[1], b[2], b[3]);
      gl!.uniform2f(at.size, b[2], b[3]);
      gl!.uniform1f(at.alpha, it.alpha);
      gl!.uniform1f(at.amount, it.amount);
      gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
    });
  }

  // Runs only while the host is on screen and something is there to see.
  let raf = 0, last = 0, seen = false, dirty = false, blank = false;
  const loop = (now: number) => {
    raf = seen ? requestAnimationFrame(loop) : 0;
    const live = items.some((it) => it.alpha >= 0.004);
    const tick = now - last >= 1000 / FPS - 2;
    if (live ? !tick && !dirty : blank) return;
    if (tick) { last = now; seed = (seed % 997) + 1; }
    dirty = false;
    blank = !live;
    draw();
  };
  const io = new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    if (seen && !raf) raf = requestAnimationFrame(loop);
  }, { rootMargin: '80px' });
  const ro = new ResizeObserver(build);

  host.append(canvas);
  host.classList.add('dusted');
  io.observe(host);
  ro.observe(host);
  const stop = () => { seen = false; cancelAnimationFrame(raf); raf = 0; io.disconnect(); ro.disconnect(); canvas.remove(); host.classList.remove('dusted'); };
  // If the browser drops the context, the page falls back to the still version.
  canvas.addEventListener('webglcontextlost', stop);

  return {
    build,
    /** Call after changing an item's alpha or amount. */
    touch: () => { dirty = true; },
    destroy: () => { canvas.removeEventListener('webglcontextlost', stop); stop(); gl.getExtension('WEBGL_lose_context')?.loseContext(); },
  };
}

/** Paints an element's own text with its computed font. */
export const paintText = (el: HTMLElement) => (c: CanvasRenderingContext2D, w: number, h: number) => {
  const s = getComputedStyle(el);
  c.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
  c.textBaseline = 'alphabetic';
  c.textAlign = 'center';
  c.fillStyle = '#fff';
  const text = el.textContent!.trim();
  const m = c.measureText(text);
  c.fillText(text, w / 2, (h - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent);
};
