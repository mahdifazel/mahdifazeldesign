// The pointer drags ink dust across the closing section. Grains land in a loose band
// around its path, stay where they fell, and drop out one by one within 1.4 seconds.
// Scrolling under a still pointer drags dust too: what counts is the path over the section.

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
  let px = 0, py = 0, cx = 0, cy = 0, known = false, near = false, inside = false;

  const size = () => { canvas.width = host.offsetWidth; canvas.height = host.offsetHeight; };
  const drop = (x: number, y: number, now: number) => {
    const dx = x - px, dy = y - py, d = Math.hypot(dx, dy);
    if (d < 0.5) return;
    if (inside) {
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
    }
    px = x; py = y;
  };

  let dirty = false;
  // Runs only while the section is on screen and the pointer is on the page.
  const frame = (now: number) => {
    raf = (near && known) || dirty ? requestAnimationFrame(frame) : 0;
    const r = host.getBoundingClientRect();
    const x = cx - r.left, y = cy - r.top;
    const over = known && x >= 0 && y >= 0 && x <= r.width && y <= r.height;
    // Coming in from outside starts a new path instead of a line from the old one.
    if (over && !inside) { px = x; py = y; }
    inside = over;
    drop(x, y, now);
    if (!dirty && latest <= now) return;
    c.clearRect(0, 0, canvas.width, canvas.height);
    c.fillStyle = color;
    for (let i = 0; i < MAX; i++) if (end[i] > now) c.fillRect(gx[i], gy[i], 1, 1);
    dirty = latest > now;
  };
  const wake = () => { if (!raf && near && known) { inside = false; raf = requestAnimationFrame(frame); } };

  const move = (e: PointerEvent) => { cx = e.clientX; cy = e.clientY; known = true; wake(); };
  const leave = () => { known = false; };
  const io = new IntersectionObserver(([e]) => { near = e.isIntersecting; wake(); });

  const ro = new ResizeObserver(size);
  host.prepend(canvas);
  ro.observe(host);
  io.observe(host);
  // On the document, so the place of a pointer that has not moved since is known here.
  document.addEventListener('pointermove', move, { passive: true });
  document.documentElement.addEventListener('pointerleave', leave);
  return () => {
    cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); canvas.remove();
    document.removeEventListener('pointermove', move);
    document.documentElement.removeEventListener('pointerleave', leave);
  };
}
