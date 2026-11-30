// Shape text with HarfBuzz and return it as a single SVG path (y-down, baseline at 0).
import * as hb from "harfbuzzjs";
import { readFileSync } from "node:fs";

const fonts = new Map();

function loadFont(file) {
  if (!fonts.has(file)) {
    const face = new hb.Face(new hb.Blob(readFileSync(file).buffer));
    fonts.set(file, { font: new hb.Font(face), upem: face.upem });
  }
  return fonts.get(file);
}

function transformPath(d, ox, s) {
  const tokens = d.match(/[MLQCZ]|-?\d*\.?\d+(?:e-?\d+)?/gi) ?? [];
  let out = "";
  let isX = true;
  for (const tk of tokens) {
    if (/^[MLQCZ]$/i.test(tk)) {
      out += tk;
      isX = true;
      continue;
    }
    const n = Number(tk);
    const v = isX ? ox + n * s : -n * s;
    out += (out.match(/[\d.]$/) ? " " : "") + Number(v.toFixed(2));
    isX = !isX;
  }
  return out;
}

export function textPath(file, text, { size, tracking = 0, features = [] } = {}) {
  const { font, upem } = loadFont(file);
  const buffer = new hb.Buffer();
  buffer.addText(text);
  buffer.guessSegmentProperties();
  hb.shape(font, buffer, features);
  const s = size / upem;
  const infos = buffer.getGlyphInfos();
  const positions = buffer.getGlyphPositions();
  let x = 0;
  let d = "";
  infos.forEach((g, i) => {
    const p = positions[i];
    const gp = font.glyphToPath(g.codepoint);
    if (gp) d += transformPath(gp, x + p.xOffset * s, s);
    x += p.xAdvance * s + (i < infos.length - 1 ? tracking * size : 0);
  });
  return { d, width: x };
}

// Per-glyph paths (each at its own origin) with pen positions, for setting text on a curve.
export function textGlyphs(file, text, { size, tracking = 0 } = {}) {
  const { font, upem } = loadFont(file);
  const buffer = new hb.Buffer();
  buffer.addText(text);
  buffer.guessSegmentProperties();
  hb.shape(font, buffer);
  const s = size / upem;
  const infos = buffer.getGlyphInfos();
  const positions = buffer.getGlyphPositions();
  let x = 0;
  const glyphs = infos.map((g, i) => {
    const adv = positions[i].xAdvance * s;
    const gp = font.glyphToPath(g.codepoint);
    const glyph = { d: gp ? transformPath(gp, 0, s) : "", x, adv };
    x += adv + (i < infos.length - 1 ? tracking * size : 0);
    return glyph;
  });
  return { glyphs, width: x };
}
