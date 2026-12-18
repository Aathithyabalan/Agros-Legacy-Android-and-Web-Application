// The sunflower of "See your progress": one seed for each day, placed by the golden angle as in a real flower.
// The petals open as the days add up. createSunflower() draws on a canvas and keeps it moving while it is on screen.

const DAYS = 365;
const GOLDEN_ANGLE = 2.399963;
const PETALS = 34;
const GROW_MS = 520;
const GLOW_MS = 900;
const SEED_TONES = [[58, 34, 16], [110, 68, 28], [186, 124, 46]];

const seedColour = (t) => {
  const at = Math.min(0.999, t) * 2;
  const i = Math.floor(at);
  return `rgb(${SEED_TONES[i].map((v, k) => Math.round(v + (SEED_TONES[i + 1][k] - v) * (at - i)))})`;
};

// Grows a little past its size and settles back
const pop = (x) => {
  const c = 1.7;
  const y = x - 1;
  return 1 + (c + 1) * y * y * y + c * y * y;
};

const withStops = (gradient, stops) => {
  stops.forEach(([at, colour]) => gradient.addColorStop(at, colour));
  return gradient;
};

export function createSunflower(canvas, startDays, still) {
  const born = new Float64Array(DAYS); // when each seed was added, so that new ones pop in
  let days = startDays;
  let bloom = days / DAYS;
  let seen = false;
  let frame = 0;

  function paint(now) {
    const width = canvas.clientWidth;
    if (!width) return;
    const d = Math.min(window.devicePixelRatio || 1, 2);
    const c = canvas.getContext('2d');
    const size = Math.round(width * d);
    if (canvas.width !== size) {
      canvas.width = size;
      canvas.height = size;
    }
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, canvas.width, canvas.height);

    const m = width / 2;
    const R = width * 0.3;
    const unit = R / Math.sqrt(DAYS);
    const time = now / 1000;
    const spin = still ? 0 : time * 0.035;
    bloom += (days / DAYS - bloom) * (still ? 1 : 0.12);
    const place = (x, y, angle) => {
      const cos = Math.cos(angle) * d;
      const sin = Math.sin(angle) * d;
      c.setTransform(cos, sin, -sin, cos, x * d, y * d);
    };

    // Petals: two rings, the back one darker
    const base = R * 0.9;
    const L = R * (0.12 + 0.62 * bloom);
    const W = R * (0.07 + 0.1 * bloom);
    for (const back of [true, false]) {
      const fill = withStops(c.createLinearGradient(base, 0, base + L, 0), back
        ? [[0, '#b86f05'], [1, '#eaa21c']]
        : [[0, '#f2a91b'], [0.6, '#ffcf3f'], [1, '#ffe27a']]);
      for (let k = 0; k < PETALS; k += 1) {
        const sway = still ? 0 : Math.sin(time * 1.4 + k * 1.7) * 0.035;
        const length = L * (back ? 0.88 : 1);
        place(m, m, (k / PETALS) * Math.PI * 2 + (back ? Math.PI / PETALS : 0) + spin * 0.6 + sway);
        c.beginPath();
        c.moveTo(base, 0);
        c.quadraticCurveTo(base + length * 0.45, -W, base + length, 0);
        c.quadraticCurveTo(base + length * 0.45, W, base, 0);
        c.fillStyle = fill;
        c.fill();
      }
    }

    // The disc
    c.setTransform(d, 0, 0, d, 0, 0);
    c.beginPath();
    c.arc(m, m, R * 1.02, 0, 7);
    c.fillStyle = withStops(c.createRadialGradient(m, m, 0, m, m, R * 1.02), [[0, '#2a1a0c'], [0.75, '#3d2711'], [1, '#6b4318']]);
    c.fill();

    // Seeds: almond shapes pointing outward, with a pale stripe down each. Days still to come are faint dots.
    for (let i = 0; i < DAYS; i += 1) {
      const t = Math.sqrt((i + 0.5) / DAYS);
      const angle = i * GOLDEN_ANGLE + spin;
      place(m + Math.cos(angle) * R * t * 0.97, m + Math.sin(angle) * R * t * 0.97, angle);
      if (i < days) {
        const age = born[i] ? Math.max(0, now - born[i]) : 1e9;
        const s = age < GROW_MS ? Math.max(0.01, pop(age / GROW_MS)) : 1;
        const long = unit * (0.5 + 0.3 * t) * s;
        const wide = unit * (0.3 + 0.16 * t) * s;
        if (age < GLOW_MS) {
          c.beginPath();
          c.arc(0, 0, long * 1.9, 0, 7);
          c.fillStyle = `rgba(255,207,63,${(1 - age / GLOW_MS) * 0.55})`;
          c.fill();
        }
        c.beginPath();
        c.ellipse(0, 0, long, wide, 0, 0, 7);
        c.fillStyle = seedColour(t);
        c.fill();
        c.beginPath();
        c.moveTo(-long * 0.55, 0);
        c.lineTo(long * 0.55, 0);
        c.strokeStyle = 'rgba(245,226,190,.55)';
        c.lineWidth = Math.max(0.5, wide * 0.32);
        c.stroke();
      } else {
        c.beginPath();
        c.ellipse(0, 0, unit * 0.26, unit * 0.15, 0, 0, 7);
        c.fillStyle = 'rgba(255,255,255,.07)';
        c.fill();
      }
    }

    // Soft light in the middle
    c.setTransform(d, 0, 0, d, 0, 0);
    c.fillStyle = withStops(c.createRadialGradient(m, m, 0, m, m, R * 0.5), [[0, 'rgba(255,207,63,.22)'], [1, 'rgba(255,207,63,0)']]);
    c.beginPath();
    c.arc(m, m, R * 0.5, 0, 7);
    c.fill();
  }

  const tick = (now) => {
    paint(now);
    frame = seen && !still ? requestAnimationFrame(tick) : 0;
  };
  const kick = () => {
    if (frame) return;
    if (seen && !still) frame = requestAnimationFrame(tick);
    else paint(performance.now());
  };

  const resize = new ResizeObserver(() => paint(performance.now()));
  resize.observe(canvas);
  const sight = new IntersectionObserver((entries) => {
    seen = entries[0].isIntersecting;
    kick();
  });
  sight.observe(canvas);

  return {
    setDays(next) {
      const now = performance.now();
      for (let i = days; i < next; i += 1) born[i] = now;
      for (let i = next; i < days; i += 1) born[i] = 0;
      days = next;
      kick();
    },
    destroy() {
      cancelAnimationFrame(frame);
      resize.disconnect();
      sight.disconnect();
    },
  };
}
