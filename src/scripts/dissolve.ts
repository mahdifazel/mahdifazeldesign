// Swaps one picture for another through dust: the old one crumbles while the new one gathers.
// Both are drawn on one canvas that exists only for the length of the change.

const VERT = `attribute vec2 a; uniform vec4 box; uniform vec2 res; varying vec2 p;
void main() { p = a * box.zw; vec2 c = (box.xy + p) / res * 2.0 - 1.0; gl_Position = vec4(c.x, -c.y, 0, 1); }`;
const FRAG = `precision highp float;
varying vec2 p; uniform vec2 size, crop; uniform float pad, cover, spread, grey, seed, radius; uniform sampler2D tex;
float hash(vec2 v) { vec3 q = fract(vec3(v.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main() {
  vec2 cell = floor(p);
  if (hash(cell + seed) > cover) discard;
  vec2 q = p - pad + (vec2(hash(cell + 17.0 + seed), hash(cell + 71.0 + seed)) - 0.5) * 2.0 * spread;
  vec2 d = abs(q - size * 0.5) - size * 0.5 + radius;
  if (length(max(d, 0.0)) > radius) discard;
  vec3 c = texture2D(tex, (q / size - 0.5) * crop + 0.5).rgb;
  gl_FragColor = vec4(mix(c, vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), grey), 1.0);
}`;
const PAD = 24;
const IN = 500;
const OUT = 330;

export function createDissolve(box: HTMLElement, frames: HTMLElement[]) {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true });
  if (!gl) return null;
  const prog = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    gl.attachShader(prog, s);
  }
  gl.bindAttribLocation(prog, 0, 'a');
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const u = (n: string) => gl.getUniformLocation(prog, n);
  const loc = { box: u('box'), res: u('res'), size: u('size'), crop: u('crop'), pad: u('pad'), cover: u('cover'), spread: u('spread'), grey: u('grey'), seed: u('seed'), radius: u('radius') };

  canvas.className = 'dissolve';
  canvas.setAttribute('aria-hidden', 'true');
  box.append(canvas);

  const pics = frames.map((el) => ({
    el,
    media: el.querySelector<HTMLImageElement | HTMLVideoElement>('img, video')!,
    grey: el.classList.contains('mono') ? 1 : 0,
    tex: null as WebGLTexture | null,
    w: 1,
    h: 1,
  }));
  type Pic = (typeof pics)[number];
  const upload = (x: Pic, src: HTMLImageElement | HTMLVideoElement) => {
    x.w = src instanceof HTMLVideoElement ? src.videoWidth : src.naturalWidth;
    x.h = src instanceof HTMLVideoElement ? src.videoHeight : src.naturalHeight;
    if (!x.w) return;
    x.tex ??= gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, x.tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  };
  const live = (x: Pic) => x.media instanceof HTMLVideoElement && x.media.readyState >= 2 && !!x.media.videoWidth;

  // Pictures go to the graphics card before they are needed, so the first change does not stutter.
  let dead = false;
  const near = new IntersectionObserver(async (es) => {
    if (!es.some((e) => e.isIntersecting)) return;
    near.disconnect();
    for (const x of pics) {
      const img = new Image();
      img.src = x.media instanceof HTMLVideoElement ? x.media.poster : x.media.currentSrc || x.media.src;
      try { await img.decode(); } catch { continue; }
      if (dead) return;
      if (!x.tex) upload(x, img);
      await new Promise((r) => setTimeout(r, 30));
    }
  }, { rootMargin: '100%' });
  near.observe(box);

  let raf = 0;
  let k = 1;
  const draw = (x: Pic, cover: number) => {
    if (!x.tex) return;
    if (live(x)) upload(x, x.media as HTMLVideoElement);
    const w = x.el.offsetWidth * k, h = x.el.offsetHeight * k, pad = PAD * k;
    const s = Math.max(w / x.w, h / x.h);
    gl.bindTexture(gl.TEXTURE_2D, x.tex);
    gl.uniform4f(loc.box, x.el.offsetLeft * k, x.el.offsetTop * k, w + pad * 2, h + pad * 2);
    gl.uniform2f(loc.size, w, h);
    gl.uniform2f(loc.crop, w / (x.w * s), h / (x.h * s));
    gl.uniform1f(loc.pad, pad);
    gl.uniform1f(loc.cover, cover);
    gl.uniform1f(loc.spread, (1 - cover) * 7 * k);
    gl.uniform1f(loc.grey, x.grey);
    gl.uniform1f(loc.radius, 4 * k);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    box.classList.remove('dissolving');
  };
  return {
    swap(from: number, to: number) {
      stop();
      const a = pics[from], b = pics[to];
      if (!a.tex || !b.tex) return;
      k = Math.min(devicePixelRatio || 1, 1.5);
      const W = box.offsetWidth + PAD * 2, H = Math.max(box.offsetHeight, a.el.offsetHeight) + PAD * 2;
      canvas.width = W * k;
      canvas.height = H * k;
      canvas.style.width = W + 'px';
      canvas.style.height = H + 'px';
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(loc.res, canvas.width, canvas.height);
      const t0 = performance.now();
      const frame = () => {
        const t = performance.now() - t0;
        if (t >= IN) return stop();
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(loc.seed, 0);
        if (t < OUT) draw(a, 1 - t / OUT);
        gl.uniform1f(loc.seed, 41);
        draw(b, t / IN);
        raf = requestAnimationFrame(frame);
      };
      frame();
      box.classList.add('dissolving');
    },
    destroy() {
      dead = true;
      stop();
      near.disconnect();
      canvas.remove();
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
