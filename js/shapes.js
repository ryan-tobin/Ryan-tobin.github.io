// =========================================================
// Point clouds for each form the specimen takes.
// Every function returns one xyz position per particle, so the
// shader can morph particle i from shape to shape.
// =========================================================

const TAU = Math.PI * 2;

// Uniform random direction on a unit sphere
function randomDir() {
  const u = Math.random() * 2 - 1;
  const a = Math.random() * TAU;
  const s = Math.sqrt(1 - u * u);
  return [s * Math.cos(a), u, s * Math.sin(a)];
}

// Cheap bell-curve noise centred on 0
function gauss() {
  return (Math.random() + Math.random() + Math.random() - 1.5) * 0.8;
}

/* ---------------------------------------------------------
   1. CELL — membrane, nucleus, nucleolus, cytoplasm
   --------------------------------------------------------- */

const NUCLEUS = [0.35, 0.25, 0.2];

// Points on the cell the hero annotations point at
export const CELL_ANCHORS = {
  // Kept close to the spin axis so labels don't swing around
  nucleus: [NUCLEUS[0], NUCLEUS[1] + 0.62, NUCLEUS[2]],
  membrane: [0, -1.82, 0],
  cytoplasm: [0.15, -0.9, 0.15],
};

export function cellShape(n) {
  const out = new Float32Array(n * 3);

  for (let i = 0; i < n; i++) {
    const [x, y, z] = randomDir();
    const r = Math.random();
    let rad;
    let c = [0, 0, 0];

    if (r < 0.58) {
      // Membrane: a slightly lumpy sphere
      rad = 1.8 * (1 + 0.07 * Math.sin(x * 5) * Math.cos(y * 4)) + gauss() * 0.03;
    } else if (r < 0.76) {
      // Nuclear envelope
      rad = 0.62 + gauss() * 0.02;
      c = NUCLEUS;
    } else if (r < 0.82) {
      // Nucleolus: small dense core
      rad = 0.22 * Math.cbrt(Math.random());
      c = [NUCLEUS[0] + 0.12, NUCLEUS[1] + 0.08, NUCLEUS[2]];
    } else {
      // Cytoplasm: loose fill
      rad = 1.65 * Math.cbrt(Math.random());
    }

    out[i * 3] = x * rad + c[0];
    out[i * 3 + 1] = y * rad + c[1];
    out[i * 3 + 2] = z * rad + c[2];
  }
  return out;
}

/* ---------------------------------------------------------
   2. HELIX — two strands + base-pair rungs, vertical
   --------------------------------------------------------- */

export const HELIX = { height: 6.2, radius: 0.95, turns: 2.6, rungs: 30 };

export function helixPoint(t, strand = 0) {
  const a = t * HELIX.turns * TAU + strand * Math.PI;
  return [Math.cos(a) * HELIX.radius, (t - 0.5) * HELIX.height, Math.sin(a) * HELIX.radius];
}

// Returns positions plus t (0..1 along the helix) for each particle
export function helixShape(n) {
  const positions = new Float32Array(n * 3);
  const t = new Float32Array(n);

  for (let i = 0; i < n; i++) {
    let ti;
    let p;
    let jitter;

    if (Math.random() < 0.68) {
      // Backbone strands
      ti = Math.random();
      p = helixPoint(ti, i % 2);
      jitter = 0.06;
    } else {
      // Rungs between the strands
      const k = Math.floor(Math.random() * HELIX.rungs);
      ti = (k + 0.5) / HELIX.rungs;
      const a = helixPoint(ti, 0);
      const b = helixPoint(ti, 1);
      const s = Math.random();
      p = [a[0] + (b[0] - a[0]) * s, a[1], a[2] + (b[2] - a[2]) * s];
      jitter = 0.025;
    }

    positions[i * 3] = p[0] + gauss() * jitter;
    positions[i * 3 + 1] = p[1] + gauss() * jitter;
    positions[i * 3 + 2] = p[2] + gauss() * jitter;
    t[i] = ti;
  }
  return { positions, t };
}

/* ---------------------------------------------------------
   3. NETWORK — nodes joined to their nearest neighbours
   --------------------------------------------------------- */

export function networkShape(n) {
  const nodes = [];
  for (let i = 0; i < 36; i++) {
    const [x, y, z] = randomDir();
    const r = 0.5 + Math.random() * 1.6;
    nodes.push([x * r * 1.2, y * r, z * r]);
  }

  const dist2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;
  const edgeKeys = new Set();
  nodes.forEach((a, i) => {
    nodes
      .map((b, j) => [j, dist2(a, b)])
      .filter(([j]) => j !== i)
      .sort((p, q) => p[1] - q[1])
      .slice(0, 3)
      .forEach(([j]) => edgeKeys.add(i < j ? `${i}-${j}` : `${j}-${i}`));
  });
  const edges = [...edgeKeys].map((key) => key.split('-').map((k) => nodes[Number(k)]));

  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    let p;
    if (Math.random() < 0.4) {
      // Node clusters
      const node = nodes[(Math.random() * nodes.length) | 0];
      p = [node[0] + gauss() * 0.09, node[1] + gauss() * 0.09, node[2] + gauss() * 0.09];
    } else {
      // Edges
      const [a, b] = edges[(Math.random() * edges.length) | 0];
      const s = Math.random();
      p = [
        a[0] + (b[0] - a[0]) * s + gauss() * 0.015,
        a[1] + (b[1] - a[1]) * s + gauss() * 0.015,
        a[2] + (b[2] - a[2]) * s + gauss() * 0.015,
      ];
    }
    out.set(p, i * 3);
  }
  return out;
}

/* ---------------------------------------------------------
   4. SIGNATURE — sampled from the ink pixels of an image
   --------------------------------------------------------- */

export function signatureShape(n, src, width = 6) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(sampleInk(n, img, width));
    img.onerror = () => resolve(sampleInk(n, null, width));
    img.src = src;
  });
}

function sampleInk(n, img, width) {
  const W = 600;
  const H = img ? Math.round((W * img.naturalHeight) / img.naturalWidth) : 200;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  const drawFallback = () => {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#000';
    ctx.font = 'italic 130px "Instrument Serif", serif';
    ctx.textBaseline = 'middle';
    ctx.fillText('Ryan Tobin', 20, H / 2);
  };

  // Collect pixel coordinates that count as "ink"
  const collect = () => {
    const data = ctx.getImageData(0, 0, W, H).data;
    const dark = [];
    const light = [];
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const i = (y * W + x) * 4;
        if (data[i + 3] < 120) continue;
        const lum = (data[i] + data[i + 1] + data[i + 2]) / 3;
        (lum < 160 ? dark : light).push(x, y);
      }
    }
    if (dark.length) return dark; // dark ink (on white or transparent)
    if (light.length && light.length / 2 < W * H * 0.6) return light; // light ink on transparent
    return [];
  };

  if (img) ctx.drawImage(img, 0, 0, W, H);
  else drawFallback();

  let ink = collect();
  if (!ink.length) {
    drawFallback();
    ink = collect();
  }

  // Bounding box so the signature is centred
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (let i = 0; i < ink.length; i += 2) {
    minX = Math.min(minX, ink[i]); maxX = Math.max(maxX, ink[i]);
    minY = Math.min(minY, ink[i + 1]); maxY = Math.max(maxY, ink[i + 1]);
  }
  const scale = width / (maxX - minX || 1);
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  const count = ink.length / 2;

  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const k = ((Math.random() * count) | 0) * 2;
    out[i * 3] = (ink[k] + Math.random() - cx) * scale;
    out[i * 3 + 1] = -(ink[k + 1] + Math.random() - cy) * scale;
    out[i * 3 + 2] = (Math.random() - 0.5) * 0.08;
  }
  return out;
}