// Prototyp Bildsprache 2 (Schritt B): 2D-Projektion als Standbild (SVG) und Kontaktbogen. Nicht Produktcode.
// Aufruf: npx tsx scripts/kontaktbogen.ts <Ordner>; die alten Bilder liegen dort unter alt/ (Standbilder der Bühne).
// Jede Größe kommt aus sceneParams() des bestehenden Modells; eine Achse, ein Element.
import { writeFileSync, mkdirSync } from 'node:fs';
import { sceneParams } from '../src/model/scene';
import { EMOTIONS } from '../src/model/emotions';
import { NEUTRAL, RANGE, lerp, withContext, type Coords, type AxisKey } from '../src/model/model';
import { oklch, rgba } from '../src/model/color';
import { possibilityFan } from '../src/model/possibility';

const S = 300, C = S / 2, R = 120;
const OTHER = { x: C + 0.62 * R, y: C - 0.62 * R }; // „der andere“: fester Ort oben rechts
const f = (n: number) => n.toFixed(1);

// Valenz → Frequenzverhältnis der Bahn: angenehm = einfach (Oktave 1:2), unangenehm = verwickelt (15:16)
const RATIOS: [number, number][] = [[15, 16], [11, 12], [8, 9], [7, 8], [5, 6], [4, 5], [3, 4], [2, 3], [1, 2]];

export function svg(coords: Coords) {
  const sp = sceneParams(coords);
  const v = sp.licht.v, e = sp.takt.e, pw = sp.gewicht.pw, h = sp.unschaerfe.h, a = sp.stroemung.a, t = sp.zeit.t, b = sp.grenze.b, cz = sp.ziel.cz;
  const col = oklch(sp.licht.L, sp.farbe.Ch, sp.farbe.hue);
  const out: string[] = [];
  out.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}" width="${S}" height="${S}">`);
  out.push(`<defs><radialGradient id="g"><stop offset="0" stop-color="${rgba(col, 0.3 + 0.7 * e)}"/><stop offset="0.4" stop-color="${rgba(col, 0.15 + 0.5 * e)}"/><stop offset="1" stop-color="${rgba(col, 0)}"/></radialGradient></defs>`);
  out.push(`<rect width="${S}" height="${S}" rx="14" fill="#07080c"/>`);

  // MACHT = Masse: Gitter, eingebeult zum eigenen Kern (mächtig) oder zur Mulde des anderen (ohnmächtig)
  const own = Math.max(0, pw - 0.5) * 2, oth = Math.max(0, 0.5 - pw) * 2;
  const wells = [{ x: C, y: C, s: own }, { x: OTHER.x, y: OTHER.y, s: oth }];
  const warp = (x: number, y: number) => {
    let dx = 0, dy = 0;
    for (const w of wells) {
      const rx = x - w.x, ry = y - w.y, d2 = (rx * rx + ry * ry) / (R * R);
      const k = w.s * 0.8 * Math.exp(-d2 / 0.3);
      dx -= rx * k; dy -= ry * k;
    }
    return [x + dx, y + dy];
  };
  for (let i = 0; i <= 14; i++) {
    const g = (i / 14) * S;
    for (const vert of [true, false]) {
      const pts: string[] = [];
      for (let j = 0; j <= 60; j++) {
        const u = (j / 60) * S;
        const [x, y] = vert ? warp(g, u) : warp(u, g);
        pts.push(`${f(x)},${f(y)}`);
      }
      out.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="rgba(150,165,190,0.16)" stroke-width="0.7"/>`);
    }
  }
  // Höhenringe um die tiefere Mulde
  const deep = own >= oth ? wells[0] : wells[1];
  for (let r = 1; r <= 3; r++) {
    if (deep.s < 0.05) break;
    out.push(`<circle cx="${f(deep.x)}" cy="${f(deep.y)}" r="${f(r * 9 + 4)}" fill="none" stroke="rgba(150,165,190,${f(0.1 + 0.3 * deep.s)})" stroke-width="0.7"/>`);
  }
  // der andere (fester Ort)
  out.push(`<rect x="${f(OTHER.x - 4)}" y="${f(OTHER.y - 4)}" width="8" height="8" transform="rotate(45 ${f(OTHER.x)} ${f(OTHER.y)})" fill="rgba(200,205,215,0.55)"/>`);

  // WEITE = Horizontsphäre (in 2D ein Kreis)
  const rB = lerp(0.24, 0.92, b) * R;
  out.push(`<circle cx="${C}" cy="${C}" r="${f(rB)}" fill="rgba(200,210,230,0.03)" stroke="rgba(200,210,230,0.45)" stroke-width="1"/>`);

  // ZEITRICHTUNG + UNGEWISSHEIT = Möglichkeitskegel, von der Seite ein Fächer
  const fan = possibilityFan(h, t);
  if (fan.visible) {
    for (const br of fan.branches) {
      const len = fan.reach * R * 1.55;
      const x2 = C + Math.cos(br.angle) * len, y2 = C + Math.sin(br.angle) * len;
      out.push(`<line x1="${C}" y1="${C}" x2="${f(x2)}" y2="${f(y2)}" stroke="rgba(235,235,245,${f(0.15 + 0.75 * Math.sqrt(br.weight))})" stroke-width="${f(0.6 + 2.2 * br.weight)}" stroke-linecap="round"/>`);
    }
  }

  // VALENZ = Harmonie der Bahn: Rosette aus zwei gegenläufigen Kreisbewegungen mit dem Frequenzverhältnis p:q
  // (p + q Blütenblätter). Angenehm: einfaches Verhältnis, die Figur schließt sich sauber (Konsonanz).
  // Unangenehm: verwickeltes Verhältnis, leicht verstimmt, die Figur schließt sich nicht und verschmiert
  // (Schwebung, Rauigkeit nach Plomp & Levelt 1965, zu prüfen). Die Spur bleibt als Standbild stehen.
  const vn = (v + 1) / 2;
  const idx = Math.round(vn * (RATIOS.length - 1));
  const [p, q] = RATIOS[idx];
  const detune = (1 - vn) * 0.05;
  const turns = detune > 0.001 ? 3 : 1;
  const rr = Math.min(rB * 0.85, 0.58 * R);
  const pts: string[] = [];
  const N = 4000 * turns;
  for (let j = 0; j <= N; j++) {
    const s = (j / N) * Math.PI * 2 * turns;
    const x = 0.62 * Math.cos(p * s) + 0.38 * Math.cos(-(q + detune) * s);
    const y = 0.62 * Math.sin(p * s) + 0.38 * Math.sin(-(q + detune) * s);
    pts.push(`${f(C + rr * x)},${f(C + rr * y)}`);
  }
  out.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${rgba(col, turns > 1 ? 0.55 : 0.8)}" stroke-width="${turns > 1 ? 0.7 : 1.1}"/>`);

  // ENERGIE = Glut des Kerns
  out.push(`<circle cx="${C}" cy="${C}" r="${f(lerp(18, 110, e))}" fill="url(#g)"/>`);
  out.push(`<circle cx="${C}" cy="${C}" r="9" fill="${rgba(col, 1)}"/>`);
  out.push(`<circle cx="${C}" cy="${C}" r="${f(lerp(1.5, 6, e))}" fill="rgba(255,255,255,${f(0.25 + 0.7 * e)})"/>`);

  // RICHTUNG = Strom: einwärts, kreisend, auswärts
  const ring = Math.max(rB * 0.7, 30);
  for (let k = 0; k < 16; k++) {
    const ang = (k / 16) * Math.PI * 2;
    const x = C + Math.cos(ang) * ring, y = C + Math.sin(ang) * ring;
    const rad = [Math.cos(ang), Math.sin(ang)], tan = [-Math.sin(ang), Math.cos(ang)];
    const dx = rad[0] * a + tan[0] * (1 - Math.abs(a)), dy = rad[1] * a + tan[1] * (1 - Math.abs(a));
    const n = Math.hypot(dx, dy) || 1, L = 12;
    const ux = dx / n, uy = dy / n;
    const x1 = x - ux * L / 2, y1 = y - uy * L / 2, x2 = x + ux * L / 2, y2 = y + uy * L / 2;
    out.push(`<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="rgba(220,225,235,0.7)" stroke-width="1"/>`);
    out.push(`<path d="M${f(x2)},${f(y2)} L${f(x2 - ux * 4 - uy * 2.5)},${f(y2 - uy * 4 + ux * 2.5)} L${f(x2 - ux * 4 + uy * 2.5)},${f(y2 - uy * 4 - ux * 2.5)} Z" fill="rgba(220,225,235,0.7)"/>`);
  }

  // AUSLÖSER = Ziel: am Kern (ich) bis beim anderen
  const w = (cz + 1) / 2;
  const tx = lerp(C, OTHER.x, w), ty = lerp(C, OTHER.y, w);
  out.push(`<circle cx="${f(tx)}" cy="${f(ty)}" r="7" fill="none" stroke="rgba(255,200,120,0.9)" stroke-width="1.3"/>`);
  out.push(`<circle cx="${f(tx)}" cy="${f(ty)}" r="2" fill="rgba(255,200,120,0.9)"/>`);

  out.push('</svg>');
  return out.join('');
}

// ---------------------------------------------------------------- Kontaktbogen
const NAMES: Record<string, string> = { V: 'Valenz', E: 'Energie', M: 'Macht', H: 'Ungewissheit', A: 'Richtung', T: 'Zeitrichtung', B: 'Weite', C: 'Auslöser' };
const POLES: Record<string, [string, string]> = { V: ['unangenehm', 'angenehm'], E: ['leer', 'unter Hochspannung'], M: ['ausgeliefert', 'überlegen'], H: ['sicher', 'völlig ungewiss'], A: ['ganz nach innen', 'ganz nach außen'], T: ['Vergangenheit', 'Zukunft'], B: ['nur ich', 'alle'], C: ['an mir', 'am anderen'] };
const EMOS: [string, string][] = [['freude', 'Freude'], ['trauer', 'Trauer'], ['wut', 'Wut'], ['furcht', 'Furcht'], ['ekel', 'Ekel'], ['ueberraschung', 'Überraschung'], ['gelassenheit', 'Gelassenheit'], ['scham', 'Scham'], ['stolz', 'Stolz'], ['neid', 'Neid'], ['ehrfurcht', 'Ehrfurcht'], ['hoffnung', 'Hoffnung']];
const NEW_ELEMENT: Record<string, string> = { V: 'Harmonie der Bahn: Rosette mit Frequenzverhältnis 1:2 (sauber geschlossen) bis 15:16 (verstimmt, verschmiert), dazu der Farbton', E: 'Glut des Kerns', M: 'Masse: Gitter eingebeult, beim eigenen Kern oder beim anderen', H: 'Zahl und Stärke der Zweige im Kegel', A: 'Pfeile einwärts, kreisend, auswärts', T: 'wohin der Kegel zeigt (rechts Zukunft, links Vergangenheit, rundum Jetzt)', B: 'Horizontkreis', C: 'Ziel (Ring) am Kern oder beim anderen (Raute)' };

const OUT = process.argv[2];
if (!OUT) throw new Error('Zielordner fehlt (dort liegen die alten Bilder unter alt/)');
process.chdir(OUT);
mkdirSync('neu', { recursive: true });
const tiles: string[] = [];
const pair = (title: string, sub: string, img: string, s: string) =>
  `<figure><figcaption><strong>${title}</strong><span>${sub}</span></figcaption><div class="pair"><div><img src="alt/${img}.png" alt="bisher: ${title}"><small>bisher</small></div><div>${s}<small>neu</small></div></div></figure>`;
for (const k of Object.keys(NAMES) as AxisKey[]) {
  const sec: string[] = [];
  for (const [i, pole] of (['min', 'max'] as const).entries()) {
    const c = withContext({ ...NEUTRAL, [k]: RANGE[k][pole] });
    const s = svg(c);
    writeFileSync(`neu/${k}-${pole}.svg`, s);
    sec.push(pair(`${NAMES[k]}: ${POLES[k][i]}`, '', `${k}-${pole}`, s));
  }
  tiles.push(`<section><h2>${NAMES[k]}</h2><p class="el">Neu: ${NEW_ELEMENT[k]}</p><div class="row">${sec.join('')}</div></section>`);
}
const emoSec: string[] = [];
for (const [id, name] of EMOS) {
  const em = EMOTIONS.find((x) => x.id === id)!;
  const s = svg(withContext({ ...em.coords, ...(em.R !== undefined ? { R: em.R } : {}), ...(em.K !== undefined ? { K: em.K } : {}) }));
  writeFileSync(`neu/emo-${id}.svg`, s);
  emoSec.push(pair(name, '', `emo-${id}`, s));
}
tiles.push(`<section><h2>Zwölf Gefühle</h2><div class="row">${emoSec.join('')}</div></section>`);

const html = `<title>Kontaktbogen Bildsprache 2</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Space+Grotesk:wght@500;700&display=swap">
<style>
/* Layout: ein Raster aus Bildpaaren (bisher | neu), je Achse zwei Pole, dann zwölf Gefühle */
:root{--bg:#f3f4f7;--surface:#ffffff;--line:#dcdfe7;--ink:#171b26;--muted:#5a6273;--accent:#1d6f86;--stage:#07080c;
--display:"Space Grotesk",system-ui,sans-serif;--body:Inter,system-ui,-apple-system,"Segoe UI",sans-serif}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#0e1117;--surface:#161a23;--line:#272d3a;--ink:#e7e9ef;--muted:#9aa3b6;--accent:#6cc3d8;color-scheme:dark}}
:root[data-theme="dark"]{--bg:#0e1117;--surface:#161a23;--line:#272d3a;--ink:#e7e9ef;--muted:#9aa3b6;--accent:#6cc3d8;color-scheme:dark}
body{background:var(--bg);color:var(--ink);font:15px/1.55 var(--body)}
main{max-width:1240px;margin:0 auto;padding-block:28px 64px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));display:grid;gap:8px}
h1{font:700 1.6rem/1.2 var(--display);margin:0;text-wrap:balance}
h2{font:700 1.2rem/1.3 var(--display);margin:1.6em 0 0;text-wrap:balance}
p{margin:0;max-width:68ch}.muted{color:var(--muted)}
.key{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,250px),1fr));gap:6px 18px;margin:6px 0 4px;padding:0;list-style:none}
.key b{font-weight:600}
.notes{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:14px 16px;display:grid;gap:6px;max-width:none}
.notes ul{margin:0;padding-left:1.2em;display:grid;gap:4px}
.row{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,500px),1fr));gap:12px}
figure{margin:0;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:10px;display:grid;gap:6px;min-width:0}
figcaption{font-weight:600}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.pair>div{display:grid;gap:2px;justify-items:center;min-width:0}
.pair img,.pair svg{width:100%;max-width:100%;height:auto;aspect-ratio:1;object-fit:cover;border-radius:8px;background:var(--stage);display:block}
small{color:var(--muted);font-size:12px;letter-spacing:.04em;text-transform:uppercase}
</style>
<main>
<h1>Kontaktbogen Bildsprache 2</h1>
<p>Links das heutige Bild als Standbild, rechts die neue Zuordnung als flache Projektion der geplanten räumlichen Szene. Jede Achse ist an beiden Polen gezeigt, alle anderen Achsen neutral; darunter zwölf Gefühle. Bitte nach Gefühl urteilen: Welche Seite liest sich besser, und wo fühlt sich ein Bild falsch an?</p>
<ul class="key">
<li><b>Glut</b> des Kerns: Energie</li>
<li><b>Gitter und Mulde</b>: Macht (eigene Mulde = überlegen, Mulde beim anderen = ausgeliefert)</li>
<li><b>Bahnfigur und Farbe</b>: Valenz (klare Blüte oder verschmiertes Knäuel)</li>
<li><b>Zweige</b>: Ungewissheit (viele schwache = ungewiss)</li>
<li><b>Wohin die Zweige zeigen</b>: Zeitrichtung (rechts Zukunft, links Vergangenheit, rundum Jetzt)</li>
<li><b>Pfeile</b>: Richtung (einwärts, kreisend, auswärts)</li>
<li><b>Kreis</b>: Weite</li>
<li><b>Ring</b>: Auslöser, zwischen Kern und <b>Raute</b> (der andere)</li>
</ul>
<div class="notes">
<p><b>Was die KI selbst sieht (vor deinem Urteil)</b></p>
<ul>
<li>Macht ist neu deutlich lesbarer: Die Mulde beim anderen zeigt „ausgeliefert“ auf einen Blick. Bisher war Macht nur Größe.</li>
<li>Valenz trägt am angenehmen Pol (klare Blüte), am unangenehmen Pol wird die verstimmte Bahn zu einem Schleier. Der sieht aus wie Nebel, und Nebel stand bisher für Ungewissheit. Die Valenz hängt neu also vor allem an der Farbe.</li>
<li>Das neue Bild ist leerer, weil Haushalt, Umfeld und Reserve im Entwurf noch fehlen. Der Vergleich ist deshalb nicht fair, was Lebendigkeit angeht; er prüft nur die acht Achsen.</li>
<li>Pfeile für die Richtung sind eindeutig, aber technisch. Im Raum wären es fließende Teilchen.</li>
</ul>
</div>
${tiles.join('\n')}
</main>`;
writeFileSync('kontaktbogen.html', html);

console.log('Kontaktbogen geschrieben');
