// Farbe aus dem Modell.
//
// Grundlage: Menschen ordnen Gefühlen Farben nach Valenz und Aktivierung zu.
// Angenehm wirkt heller und gelber, unangenehm dunkler; aufgeladen-unangenehm
// wird rot gesehen, ruhig-unangenehm blau, ruhig-angenehm grünblau
// (Palmer u. a. 2013; Valdez & Mehrabian 1994). Der Farbton ist deshalb die
// Richtung eines Gefühls auf dem Rad aus Valenz und Energie; die Richtung der
// Kraft (Achse A) färbt nicht, damit Mut und Wut nicht gleich aussehen.

export type RGB = [number, number, number];

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (x: number) => {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
};

/** OKLCH -> sRGB. Die Sättigung wird verringert, bis die Farbe darstellbar ist. */
export function oklch(L: number, C: number, hDeg: number): RGB {
  const h = (hDeg * Math.PI) / 180;
  let chroma = C;
  for (let i = 0; i < 16; i++) {
    const a = chroma * Math.cos(h);
    const b = chroma * Math.sin(h);
    const l = Math.pow(L + 0.3963377774 * a + 0.2158037573 * b, 3);
    const m = Math.pow(L - 0.1055613458 * a - 0.0638541728 * b, 3);
    const s = Math.pow(L - 0.0894841775 * a - 1.291485548 * b, 3);
    const r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
    const g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
    const bl = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;
    const inGamut = [r, g, bl].every((x) => x >= -0.002 && x <= 1.002);
    if (inGamut || i === 15) {
      const enc = (x: number) => {
        const c = clamp01(x);
        return Math.round(255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055));
      };
      return [enc(r), enc(g), enc(bl)];
    }
    chroma *= 0.88;
  }
  return [128, 128, 128];
}

export const rgba = (c: RGB, a: number) => `rgba(${c[0]},${c[1]},${c[2]},${clamp01(a).toFixed(3)})`;

/** Winkel auf dem Rad (Grad, 0 = angenehm, 90 = aufgeladen, 180 = unangenehm, 270 = ruhig). */
export function wheelAngle(v: number, e: number): number {
  const deg = (Math.atan2(2 * (e - 0.5), v === 0 && e === 0.5 ? 1 : v) * 180) / Math.PI;
  return deg < 0 ? deg + 360 : deg;
}

/** Abstand von der neutralen Mitte des Rads (0 .. ~1.4). */
export const wheelRadius = (v: number, e: number) => Math.hypot(v, 2 * (e - 0.5));

// Stützstellen: Winkel auf dem Rad -> Farbton (OKLCH, fortlaufend ohne Sprung)
const HUE_ANCHORS: Array<[number, number]> = [
  [0, 100], // angenehm: gelbgrün
  [60, 75], // angenehm und aufgeladen: gold
  [100, 45], // aufgeladen: orange
  [145, 22], // unangenehm und aufgeladen: rot
  [185, -15], // unangenehm: karmin
  [225, -100], // unangenehm und ruhig: blauviolett
  [280, -130], // ruhig: blau
  [330, -185], // angenehm und ruhig: grünblau
  [360, -260]
];

export function feelingHue(v: number, e: number): number {
  const deg = wheelAngle(v, e);
  for (let i = 0; i < HUE_ANCHORS.length - 1; i++) {
    const [d0, h0] = HUE_ANCHORS[i];
    const [d1, h1] = HUE_ANCHORS[i + 1];
    if (deg <= d1) {
      const hue = lerp(h0, h1, (deg - d0) / (d1 - d0));
      return ((hue % 360) + 360) % 360;
    }
  }
  return 100;
}

/** Grundfarbe eines Zustands: Helligkeit aus Valenz, Sättigung aus Energie, Farbton aus beiden. */
export function feelingColor(v: number, e: number) {
  const L = 0.34 + 0.52 * ((v + 1) / 2);
  // Nahe der neutralen Mitte bleibt die Farbe grau: ohne Richtung kein Farbton
  const Ch = (0.03 + 0.19 * e) * (0.2 + 0.8 * smooth(wheelRadius(v, e) / 0.35));
  return { L, Ch, hue: feelingHue(v, e) };
}
