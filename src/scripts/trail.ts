// The pointer drags ink dust across the closing section. Grains land in a loose band
// around its path, stay where they fell, and drop out one by one within 1.4 seconds.

const MAX = 9000;
const PER_PX = 11;
const SPREAD = 17;

const bell = () => Math.sqrt(-2 * Math.log(Math.random() || 1e-6)) * Math.cos(6.2831853 * Math.random());

export function createTrail(host: HTMLElement, color = 'rgb(37 37 37 / 0.52)') {
  const canvas = document.createElement('canvas');
  canvas.className = 'trail';
  canvas.setAttribute('aria-hidden', 'true');
  const c = canvas.getContext('2d');
  if (!c) return null;

  // One ring buffer: x, y and the moment each grain goes out.
  const gx = new Int16Array(MAX), gy = new Int16Array(MAX), end = new Float64Array(MAX);
  let head = 0, raf = 0, latest = 0, travelled = 0;
  let px = 0, py = 0, seen = 0;

  const size = () => { canvas.width = host.offsetWidth; canvas.height = host.offsetHeight; };
  const draw = (now: number) => {
    c.clearRect(0, 0, canvas.width, canvas.height);
    c.fillStyle = color;
    for (let i = 0; i < MAX; i++) if (end[i] > now) c.fillRect(gx[i], gy[i], 1, 1);
    raf = latest > now ? requestAnimationFrame(draw) : 0;
  };

  const move = (e: PointerEvent) => {
    const now = performance.now();
    const r = host.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const fresh = now - seen > 250;
    const dx = x - px, dy = y - py, d = Math.hypot(dx, dy);
    if (!fresh && d > 0) {
      const n = Math.min(Math.round(d * PER_PX), MAX / 2);
      for (let i = 0; i < n; i++) {
        const t = Math.random();
        // The band swells, thins and wanders along the path, so its edge is never straight.
        const s = travelled + d * t;
        const wide = SPREAD * (1 + 0.35 * Math.sin(s / 31) + 0.2 * Math.sin(s / 13 + 2));
        const off = 9 * Math.sin(s / 47 + 1);
        gx[head] = x - dx * (1 - t) + bell() * wide + (dy / d) * off;
        gy[head] = y - dy * (1 - t) + bell() * wide - (dx / d) * off;
        end[head] = now + 250 + 1150 * Math.random() ** 1.7;
        head = (head + 1) % MAX;
      }
      travelled += d;
      latest = now + 1450;
      if (!raf) raf = requestAnimationFrame(draw);
    }
    px = x; py = y; seen = now;
  };

  const ro = new ResizeObserver(size);
  host.prepend(canvas);
  ro.observe(host);
  host.addEventListener('pointermove', move, { passive: true });
  return () => { cancelAnimationFrame(raf); ro.disconnect(); host.removeEventListener('pointermove', move); canvas.remove(); };
}
