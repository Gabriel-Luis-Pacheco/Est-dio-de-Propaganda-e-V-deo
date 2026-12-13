// O Café Central de Batata City ("Dia 1, dia 10, dia 100, dia 1000"): vetor chapado, a mesma família
// das salas do aeroporto e do bar. Uma luz só por dia, que entra pela janela à esquerda (o céu é uma
// camada própria atrás da imagem, trocada pelo corte); o balcão de madeira e azulejo fica à direita, com
// a máquina de café; o mural de selos (cortiça) fica acima da cabeça do Sora e vai enchendo com os dias.
// 1800 × 2600, centro (900, 1300), desenhado uma vez e rasterizado no corte; os textos (cardápio) entram
// depois, no canvas, na fonte da marca: SVG como imagem não carrega fonte.
import { tatoFigure } from '/tato-guide.js';

export const CAFE = {
  w: 1800, h: 2600, cx: 900, cy: 1300,
  win: { x: 250, y: 560, w: 530, h: 920 },        // vidro (o céu mora atrás da imagem)
  board: { x: 1010, y: 520, w: 330, h: 500 },     // mural de cortiça
  texts: [
    { text: 'CAFÉ CENTRAL', x: 1530, y: 560, font: '700 52px Fredoka', color: '#F8E9C2', spacing: 3 },
    { text: 'café · 9', x: 1450, y: 700, font: '600 34px Fredoka', color: '#CFE3D0' },
    { text: 'latte · 12', x: 1450, y: 756, font: '600 34px Fredoka', color: '#CFE3D0' },
    { text: 'pão de queijo · 8', x: 1500, y: 812, font: '600 34px Fredoka', color: '#CFE3D0' },
  ],
};

const rnd = (seed) => { let k = seed; return () => { k = (k * 9301 + 49297) % 233280; return k / 233280; }; };
const jar = (x, y, c, h = 70) => `<rect x="${x}" y="${y - h}" width="56" height="${h}" rx="12" fill="${c}" opacity=".92"/><rect x="${x + 5}" y="${y - h - 14}" width="46" height="16" rx="5" fill="#E9D7BF"/><rect x="${x + 11}" y="${y - h + 14}" width="8" height="${h - 30}" rx="4" fill="#FFFFFF" opacity=".38"/>`;
const mug = (x, y, c) => `<path d="M${x} ${y - 50} h54 l-7 50 h-40 z" fill="${c}"/><path d="M${x + 54} ${y - 40} a13 13 0 0 1 0 26" stroke="${c}" stroke-width="8" fill="none"/>`;
const plant = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 0 l-7 -56 h74 l-7 56z" fill="#E77B4F"/><path d="M0 -56 c-34 -12 -52 -52 -34 -84 c24 16 34 46 34 84z M0 -56 c24 -30 64 -42 92 -24 c-16 26 -52 40 -92 24z M0 -56 c-4 -42 12 -80 40 -94 c4 40 -12 72 -40 94z" fill="#3FB28D"/></g>`;
const lamp = (x, len) => `<path d="M${x} 0 V${len}" stroke="#5A4636" stroke-width="5"/><path d="M${x - 78} ${len + 70} Q${x} ${len - 24} ${x + 78} ${len + 70} Z" fill="#2F7F78"/><path d="M${x - 78} ${len + 70} Q${x} ${len + 54} ${x + 78} ${len + 70}" stroke="#F8C637" stroke-width="7" fill="none"/><ellipse cx="${x}" cy="${len + 80}" rx="30" ry="14" fill="#FFF3C4"/><ellipse cx="${x}" cy="${len + 130}" rx="250" ry="210" fill="url(#cLamp)"/>`;
const shelf = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="22" rx="6" fill="#9A6439"/><rect x="${x}" y="${y + 22}" width="${w}" height="10" fill="#000" opacity=".14"/>`;

export function cafeSVG() {
  const r = rnd(23);
  const figurine = tatoFigure('cafeshelf').replace('<svg ', '<svg x="1666" y="1020" width="100" height="110" ').replace(/\s(data-[\w-]+)(?=[\s/>])/g, ' $1=""');
  let tiles = '';
  for (let y = 1700; y < 2600; y += 120) tiles += `<path d="M0 ${y} H1800" stroke="#CDB68F" stroke-width="3"/>`;
  for (let x = -80; x < 1900; x += 200) tiles += `<path d="M${x} 1650 L${x - 90} 2600" stroke="#CDB68F" stroke-width="3"/>`;
  let checker = '';
  for (let row = 0; row < 8; row++) for (let col = 0; col < 14; col++) if ((row + col) % 2 === 0) { const y0 = 1650 + row * row * 6 + row * 70, y1 = y0 + 70 + row * 14; checker += `<rect x="${-100 + col * 150}" y="${y0}" width="150" height="${y1 - y0}" fill="#E2CFA9" opacity=".55"/>`; }
  let specks = '';
  for (let i = 0; i < 30; i++) specks += `<circle cx="${(r() * 1800).toFixed(0)}" cy="${(200 + r() * 1300).toFixed(0)}" r="${(8 + r() * 24).toFixed(0)}" fill="#FFF0C8" opacity="${(0.05 + r() * 0.09).toFixed(2)}"/>`;
  let panels = '';
  for (let x = 40; x < 1800; x += 230) panels += `<rect x="${x}" y="1262" width="190" height="300" rx="14" fill="none" stroke="#5FB5AA" stroke-width="4" opacity=".55"/>`;
  const { win, board } = CAFE;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1800 2600" width="1800" height="2600">
<defs>
  <linearGradient id="cWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3DCB4"/><stop offset=".5" stop-color="#EFD3A4"/><stop offset="1" stop-color="#E6C48F"/></linearGradient>
  <linearGradient id="cFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8D4AD"/><stop offset="1" stop-color="#D9C196"/></linearGradient>
  <radialGradient id="cLamp" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFD98A" stop-opacity=".46"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient>
  <radialGradient id="cGlow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFF3D6" stop-opacity=".55"/><stop offset="1" stop-color="#FFF3D6" stop-opacity="0"/></radialGradient>
  <mask id="cHole"><rect width="1800" height="2600" fill="#fff"/><rect x="${win.x}" y="${win.y}" width="${win.w}" height="${win.h}" rx="22" fill="#000"/></mask>
</defs>
<g mask="url(#cHole)">
  <rect width="1800" height="2600" fill="url(#cWall)"/>
  ${specks}
  <rect y="1200" width="1800" height="460" fill="#2F7F78"/>${panels}
  <rect y="1186" width="1800" height="26" fill="#A56B3C"/><rect y="1212" width="1800" height="10" fill="#000" opacity=".12"/>
  <rect y="1650" width="1800" height="950" fill="url(#cFloor)"/>${checker}${tiles}
  <rect y="1640" width="1800" height="16" fill="#8A5A3C"/>
</g>
<!-- janela: moldura de madeira, travessas, parapeito com planta -->
<rect x="${win.x - 26}" y="${win.y - 26}" width="${win.w + 52}" height="${win.h + 52}" rx="34" fill="none" stroke="#B97A4A" stroke-width="30"/>
<rect x="${win.x - 26}" y="${win.y - 26}" width="${win.w + 52}" height="${win.h + 52}" rx="34" fill="none" stroke="#FFFFFF" stroke-width="3" opacity=".25"/>
<rect x="${win.x + win.w / 2 - 9}" y="${win.y}" width="18" height="${win.h}" fill="#B97A4A"/><rect x="${win.x}" y="${win.y + 380}" width="${win.w}" height="18" fill="#B97A4A"/>
<rect x="${win.x - 70}" y="${win.y + win.h + 22}" width="${win.w + 140}" height="40" rx="12" fill="#C98B5E"/>
${plant(win.x + 120, win.y + win.h + 22, 1.15)}${plant(win.x + 430, win.y + win.h + 22, 0.8)}
<!-- cardápio: lousa verde com giz -->
<g transform="rotate(-1.2 1530 650)">
  <rect x="1330" y="440" width="400" height="430" rx="22" fill="#9A6439"/><rect x="1348" y="458" width="364" height="394" rx="12" fill="#244A3C"/><rect x="1348" y="458" width="364" height="394" rx="12" fill="#FFFFFF" opacity=".05"/>
  <path d="M1380 596 h300 M1380 640 h300" stroke="#CFE3D0" stroke-width="4" opacity=".45" stroke-linecap="round"/>
  <path d="M1400 880 v-16 M1650 880 v-16" stroke="#6A4227" stroke-width="10"/>
  <g transform="translate(1612 868) scale(.9)" opacity=".9"><path d="M-22 -34 h50 l-7 34 h-36 z" fill="#F8E9C2"/><path d="M28 -28 a11 11 0 0 1 0 18" stroke="#F8E9C2" stroke-width="6" fill="none"/></g>
</g>
<!-- prateleiras do fundo (à direita do Sora) -->
${shelf(1380, 1060, 420)}${jar(1410, 1060, '#F8C637')}${jar(1480, 1060, '#E77B4F', 86)}${mug(1560, 1060, '#FFF1DA')}${mug(1630, 1060, '#7FE3D5')}${figurine}
${shelf(1380, 1290, 420)}${plant(1440, 1290, 0.8)}${jar(1510, 1290, '#8A55F0')}${mug(1600, 1290, '#FFF1DA')}${jar(1680, 1290, '#FF8AD8')}
<ellipse cx="1560" cy="1150" rx="300" ry="360" fill="url(#cGlow)" opacity=".5"/>
<!-- lâmpadas pendentes e varal de luzinhas -->
${lamp(640, 240)}${lamp(1060, 190)}${lamp(1470, 250)}
<path d="M0 120 Q900 300 1800 120" stroke="#6E5E52" stroke-width="3.5" fill="none"/>
${Array.from({ length: 25 }, (_, i) => { const x = i * 75, u = x / 1800, y = 120 + 180 * 4 * u * (1 - u); return `<circle cx="${x}" cy="${y + 10}" r="22" fill="#FFD98A" opacity=".2"/><circle cx="${x}" cy="${y + 10}" r="7" fill="#FFF0BC"/>`; }).join('')}
<!-- mural de cortiça (os selos entram por cima, no corte) -->
<g>
  <rect x="${board.x - 18}" y="${board.y - 18}" width="${board.w + 36}" height="${board.h + 36}" rx="26" fill="#8A5A3C"/>
  <rect x="${board.x}" y="${board.y}" width="${board.w}" height="${board.h}" rx="14" fill="#CC9C62"/>
  ${Array.from({ length: 90 }, () => `<circle cx="${(board.x + 10 + r() * (board.w - 20)).toFixed(0)}" cy="${(board.y + 10 + r() * (board.h - 20)).toFixed(0)}" r="${(2 + r() * 5).toFixed(1)}" fill="${r() > 0.5 ? '#B58348' : '#DDB07A'}" opacity=".75"/>`).join('')}
  <rect x="${board.x}" y="${board.y}" width="${board.w}" height="${board.h}" rx="14" fill="none" stroke="#000" stroke-width="3" opacity=".12"/>
</g>
</svg>`;
}

/** O café rasterizado uma vez, com os textos na fonte da marca e um desfoque leve de profundidade. */
export async function cafeBitmap() {
  const url = URL.createObjectURL(new Blob([cafeSVG()], { type: 'image/svg+xml' }));
  const img = new Image(); img.src = url; await img.decode();
  const c = document.createElement('canvas'); c.width = CAFE.w; c.height = CAFE.h;
  const g = c.getContext('2d'); g.drawImage(img, 0, 0); URL.revokeObjectURL(url);
  await Promise.all(CAFE.texts.map((x) => document.fonts.load(x.font)));
  for (const x of CAFE.texts) {
    g.save(); g.font = x.font; g.fillStyle = x.color; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    if (x.spacing) g.letterSpacing = `${x.spacing}px`;
    g.fillText(x.text, x.x, x.y); g.restore();
  }
  const c2 = document.createElement('canvas'); c2.width = CAFE.w; c2.height = CAFE.h;
  const g2 = c2.getContext('2d'); g2.filter = 'blur(2.2px)'; g2.drawImage(c, 0, 0);
  const out = c2.toDataURL('image/png');
  c.width = c.height = c2.width = c2.height = 1;
  return out;
}

/** O balcão (700 × 1000, tampo em y 330): azulejo creme no tampo, painel de ripado verde-azulado, máquina de café. */
export function cafeCounterSVG() {
  let slats = '';
  for (let x = 40; x < 680; x += 46) slats += `<rect x="${x}" y="392" width="30" height="580" rx="8" fill="#3F9186"/><rect x="${x}" y="392" width="8" height="580" rx="4" fill="#FFFFFF" opacity=".14"/>`;
  return `<svg width="700" height="1000" viewBox="0 0 700 1000" style="display:block">
<!-- máquina de café (à direita do Sora) -->
<rect x="470" y="70" width="200" height="262" rx="22" fill="#3B3F4A"/><rect x="470" y="70" width="200" height="40" rx="18" fill="#52586A"/>
<rect x="494" y="132" width="152" height="86" rx="12" fill="#262932"/><circle cx="520" cy="176" r="16" fill="#F8C637"/><circle cx="566" cy="176" r="16" fill="#7FE3D5"/><circle cx="612" cy="176" r="16" fill="#FF8AD8"/>
<rect x="530" y="228" width="32" height="46" rx="8" fill="#9AA0AE"/><rect x="574" y="228" width="32" height="46" rx="8" fill="#9AA0AE"/>
<rect x="540" y="288" width="52" height="42" rx="8" fill="#FFF1DA"/><path d="M592 296 a12 12 0 0 1 0 22" stroke="#FFF1DA" stroke-width="7" fill="none"/>
<path d="M560 40 c-8 -12 8 -20 0 -32 M590 44 c-8 -12 8 -20 0 -32" stroke="#FFFFFF" stroke-width="6" fill="none" stroke-linecap="round" opacity=".55"/>
<!-- tampo -->
<rect x="0" y="330" width="700" height="38" rx="12" fill="#F6EAD0"/><rect x="10" y="334" width="680" height="7" rx="3" fill="#FFFFFF" opacity=".7"/><rect x="0" y="364" width="700" height="20" fill="#C9B48C"/>
<!-- domo de bolo -->
<ellipse cx="380" cy="322" rx="44" ry="9" fill="#C9B48C"/><path d="M340 322 a40 40 0 0 1 80 0z" fill="#FFFFFF" opacity=".45"/><rect x="348" y="298" width="64" height="22" rx="8" fill="#E77B4F"/><rect x="354" y="290" width="52" height="12" rx="6" fill="#FFF1DA"/>
<rect x="16" y="384" width="668" height="616" fill="#2F7F78"/><rect x="16" y="384" width="668" height="16" fill="#F8C637"/>
${slats}
<rect x="316" y="470" width="68" height="92" rx="12" fill="#FFF1DA"/><path d="M334 500 h32 v26 a16 16 0 0 1 -32 0z" fill="#2F7F78"/><path d="M366 506 a10 10 0 0 1 0 16" stroke="#2F7F78" stroke-width="6" fill="none"/>
</svg>`;
}
