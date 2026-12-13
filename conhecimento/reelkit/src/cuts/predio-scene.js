// Prédio em corte, domingo de manhã (Reel z16). Mundo 2400 × 4300. 3 colunas × 4 andares, cada apê 600 × 640.
// Vetor chapado na família das salas dos Reels. Os móveis que cobrem o corpo (cobertor) são peças "front" no reel.
export const PW = 2400, PH = 4300;
export const COL = (c) => 276 + c * 624;                    // x esquerdo do interior
export const ROW = (r) => 730 + r * 670;                    // y do teto do interior (r 0 = 4º andar)
export const FLOOR = (r) => ROW(r) + 640;                   // y do piso (onde ficam os pés)
export const CX = (c) => COL(c) + 300, CY = (r) => ROW(r) + 320;
export const APT = (c, r) => `${4 - r}0${c + 1}`;

const R = (x, y, w, h, f, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${extra}/>`;
const shade = (x, y, rx, ry, op = 0.18) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#2A1810" opacity="${op}"/>`;
const plant = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${shade(0, 4, 54, 11, 0.16)}<path d="M-34 0 l-8 -62 h84 l-8 62z" fill="#E77B4F"/><path d="M0 -62 c-38 -14 -58 -58 -38 -94 c26 18 38 52 38 94z M0 -62 c34 -18 56 -60 34 -98 c-26 20 -36 56 -34 98z M0 -62 c-6 -40 4 -80 0 -110 c10 30 10 70 0 110z" fill="#3FA395"/></g>`;
const frame = (x, y, w, h, c1, c2) => `${R(x, y, w, h, '#6E4B32', 6)}${R(x + 10, y + 10, w - 20, h - 20, c1, 3)}<circle cx="${x + w * 0.62}" cy="${y + h * 0.4}" r="${Math.min(w, h) * 0.16}" fill="${c2}"/>`;
const win = (x, y, w, h) => `${R(x - 14, y - 14, w + 28, h + 28, '#FFF8EA', 10)}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#ceu)"/>${R(x + w / 2 - 5, y, 10, h, '#FFF8EA')}${R(x, y + h / 2 - 5, w, 10, '#FFF8EA')}`;
const bedBack = (x, y) => `${R(x - 30, y - 250, 60 + 380, 250, '#8A5A3C', 26)}${R(x, y - 150, 120, 70, '#FFF6E4', 34)}${R(x - 20, y - 90, 420, 90, '#6E4B32', 18)}`;
const plaque = (c, r) => `<text x="${COL(c) + 22}" y="${ROW(r) + 44}" font-family="Arial, sans-serif" font-weight="700" font-size="30" fill="#14241C" opacity=".45">${APT(c, r)}</text>`;

// janela de noite com cortinas (vista da cidade)
const nwin = (x, y, w, h, cur = '#FFFDF7') => `${R(x - 12, y - 12, w + 24, h + 24, '#FFF8EA', 8)}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#ceu)"/>
<path d="M${x} ${y + h} V${y + h * 0.55} h${w * 0.3} v-${h * 0.2} h${w * 0.25} v${h * 0.12} h${w * 0.2} v-${h * 0.3} h${w * 0.25} V${y + h}z" fill="#120F2C"/>
${R(x + w * 0.36, y + h * 0.42, 8, 10, '#FFD27A', 1)}${R(x + w * 0.82, y + h * 0.32, 8, 10, '#FFD27A', 1)}${R(x + w * 0.1, y + h * 0.66, 8, 10, '#FFD27A', 1)}
<circle cx="${x + w * 0.22}" cy="${y + h * 0.2}" r="3" fill="#FFFDF7"/><circle cx="${x + w * 0.68}" cy="${y + h * 0.14}" r="2.5" fill="#FFFDF7"/>
${R(x + w / 2 - 4, y, 8, h, '#FFF8EA')}${R(x - 24, y + h + 8, w + 48, 16, '#E9DCC4', 6)}
<path d="M${x - 30} ${y - 26} h${w * 0.34} q-14 ${h * 0.5} 10 ${h + 30} h-${w * 0.34 + 10}z" fill="${cur}"/><path d="M${x + w + 30} ${y - 26} h-${w * 0.34} q14 ${h * 0.5} -10 ${h + 30} h${w * 0.34 + 10}z" fill="${cur}"/>
<path d="M${x - 14} ${y - 20} q4 ${h * 0.5} 0 ${h + 20} M${x + w + 14} ${y - 20} q-4 ${h * 0.5} 0 ${h + 20}" stroke="#000" stroke-opacity=".1" stroke-width="6" fill="none"/>${R(x - 44, y - 34, w + 88, 12, '#6E4B32', 6)}`;
const outlet = (x, y) => `${R(x, y, 34, 44, '#FFFDF7', 6, 'opacity=".85"')}<circle cx="${x + 12}" cy="${y + 22}" r="3" fill="#6E7479"/><circle cx="${x + 22}" cy="${y + 22}" r="3" fill="#6E7479"/>`;
const books = (x, y, cs) => cs.map((cc, i) => R(x + i * 22, y - 50 - (i % 3) * 8, 18, 50 + (i % 3) * 8, cc, 3)).join('');
const PATS = {
  stripe: (id, k) => `<pattern id="${id}" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="26" height="60" fill="${k}" opacity=".07"/></pattern>`,
  dot: (id, k) => `<pattern id="${id}" width="56" height="56" patternUnits="userSpaceOnUse"><circle cx="14" cy="14" r="5" fill="${k}" opacity=".12"/><circle cx="42" cy="42" r="5" fill="${k}" opacity=".12"/></pattern>`,
  diamond: (id, k) => `<pattern id="${id}" width="70" height="70" patternUnits="userSpaceOnUse"><path d="M35 6 L64 35 L35 64 L6 35z" fill="none" stroke="${k}" stroke-opacity=".1" stroke-width="4"/></pattern>`,
  tile: (id, k) => `<pattern id="${id}" width="50" height="50" patternUnits="userSpaceOnUse"><rect x="2" y="2" width="46" height="46" rx="4" fill="#fff" opacity=".18"/><rect width="50" height="50" fill="none" stroke="${k}" stroke-opacity=".12" stroke-width="3"/></pattern>`,
  leaf: (id, k) => `<pattern id="${id}" width="90" height="90" patternUnits="userSpaceOnUse"><path d="M20 30 q14 -20 30 0 q-14 20 -30 0z M65 75 q14 -20 30 0 q-14 20 -30 0z" fill="${k}" opacity=".1"/></pattern>`,
};
const FLOORS = {
  wood: (x, y) => `${R(x, y + 560, 600, 80, '#B5784A')}${Array.from({ length: 4 }, (_, i) => R(x, y + 560 + i * 20, 600, 2, '#7A4A2C', 0, 'opacity=".45"')).join('')}${Array.from({ length: 8 }, (_, i) => R(x + ((i * 157 + (i % 2) * 60) % 580), y + 560 + (i % 4) * 20, 3, 20, '#7A4A2C', 0, 'opacity=".45"')).join('')}`,
  tile: (x, y) => `${R(x, y + 560, 600, 80, '#E9E2D3')}${Array.from({ length: 12 }, (_, i) => R(x + i * 50, y + 560, 2, 80, '#B9AE98')).join('')}${R(x, y + 600, 600, 2, '#B9AE98')}`,
  carpet: (x, y) => `${R(x, y + 560, 600, 80, '#6F5EA8')}${R(x, y + 560, 600, 6, '#000', 0, 'opacity=".12"')}`,
};
function room(c, r, wallC, inner, o = {}) {
  const x = COL(c), y = ROW(r), id = 'v' + c + r, pid = 'p' + c + r;
  const pat = PATS[o.pat || 'stripe'](pid, o.patC || '#14241C');
  return `<defs><radialGradient id="${id}" cx=".5" cy=".18" r=".85"><stop offset="0" stop-color="#FFE7B0" stop-opacity=".3"/><stop offset=".45" stop-color="#FFE7B0" stop-opacity=".06"/><stop offset="1" stop-color="#1A1030" stop-opacity=".38"/></radialGradient>${pat}
<linearGradient id="s${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1A1030" stop-opacity=".22"/><stop offset=".07" stop-color="#1A1030" stop-opacity="0"/><stop offset=".93" stop-color="#1A1030" stop-opacity="0"/><stop offset="1" stop-color="#1A1030" stop-opacity=".22"/></linearGradient>
<linearGradient id="c${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9B8" stop-opacity=".22"/><stop offset="1" stop-color="#FFE9B8" stop-opacity="0"/></linearGradient></defs>
${R(x, y, 600, 640, wallC)}${R(x, y, 600, 560, `url(#${pid})`)}${R(x, y, 600, 22, '#FFFDF7', 0, 'opacity=".35"')}${R(x, y + 22, 600, 6, '#000', 0, 'opacity=".08"')}
${(FLOORS[o.floor || 'wood'])(x, y)}${R(x, y + 540, 600, 20, '#FFFDF7', 0, 'opacity=".75"')}${R(x, y + 558, 600, 4, '#000', 0, 'opacity=".15"')}
${o.win ? nwin(x + o.win[0], y + o.win[1], o.win[2], o.win[3], o.cur) : ''}${o.rug ? `<ellipse cx="${x + o.rug[0]}" cy="${y + 612}" rx="${o.rug[1]}" ry="24" fill="${o.rug[2]}"/><ellipse cx="${x + o.rug[0]}" cy="${y + 612}" rx="${o.rug[1] - 18}" ry="14" fill="none" stroke="#FFFDF7" stroke-opacity=".4" stroke-width="4"/>` : ''}
${o.plug ? outlet(x + o.plug, y + 470) : ''}${inner(x, y)}<path d="M${x + 270} ${y + 106} L${x + 120} ${y + 640} H${x + 480} L${x + 330} ${y + 106}z" fill="url(#c${id})"/>${R(x, y, 600, 640, `url(#${id})`)}${R(x, y, 600, 640, `url(#s${id})`)}
<path d="M${x + 300} ${y} V${y + 70}" stroke="#2A2340" stroke-width="5"/><path d="M${x + 262} ${y + 104} Q${x + 300} ${y + 52} ${x + 338} ${y + 104} Z" fill="#FFFDF7"/><ellipse cx="${x + 300}" cy="${y + 106}" rx="22" ry="9" fill="#FFE27A"/>${plaque(c, r)}`;
}

export function predioSVG() {
  const rnd = (i) => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  const sky = `<defs><linearGradient id="ceuG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E0B2A"/><stop offset=".5" stop-color="#241A4E"/><stop offset="1" stop-color="#3A2766"/></linearGradient>
<linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A1540"/><stop offset="1" stop-color="#3A2766"/></linearGradient><radialGradient id="lua" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF4C8" stop-opacity=".55"/><stop offset="1" stop-color="#FFF4C8" stop-opacity="0"/></radialGradient></defs>`;
  const stars = Array.from({ length: 70 }, (_, i) => `<circle cx="${(rnd(i) * PW).toFixed(0)}" cy="${(rnd(i + 99) * 1500).toFixed(0)}" r="${(2 + rnd(i + 7) * 4).toFixed(1)}" fill="#FFFDF7" opacity="${(0.35 + rnd(i + 3) * 0.6).toFixed(2)}"/>`).join('');
  const sky2 = (x, y, w, h, c) => R(x, y, w, h, c) + Array.from({ length: Math.floor(h / 120) * Math.floor(w / 90) }, (_, i) => { const cols = Math.floor(w / 90), cx = x + 24 + (i % cols) * 90, cy = y + 40 + Math.floor(i / cols) * 120; return rnd(i + x) > 0.62 ? R(cx, cy, 40, 56, '#FFD27A', 4, `opacity="${(0.55 + rnd(i + y) * 0.45).toFixed(2)}"`) : ''; }).join('');
  const back = `${R(0, 0, PW, PH, 'url(#ceuG)')}${stars}<circle cx="1690" cy="400" r="520" fill="url(#lua)"/><circle cx="1690" cy="400" r="230" fill="#FFF1C1"/><circle cx="1620" cy="340" r="34" fill="#F2DFA0" opacity=".7"/><circle cx="1760" cy="460" r="22" fill="#F2DFA0" opacity=".7"/>
<path d="M120 900 q90 -40 180 0 q60 -30 130 0 h-310z M1900 1150 q80 -36 160 0 q70 -30 140 0 h-300z" fill="#4A3A7A" opacity=".6"/>
${sky2(-60, 1500, 320, 2200, '#17143A')}${sky2(2160, 1250, 300, 2500, '#1A1640')}${sky2(40, 2300, 220, 1300, '#221D4C')}`;
  // fachada (o corte) + lajes
  const shell = `${R(232, 690, 1936, 2730, '#1C1838', 8)}${Array.from({ length: 5 }, (_, i) => R(232, 700 + i * 670, 1936, 30, '#2E2858', 4)).join('')}${R(232, 3380, 1936, 34, '#2E2858', 4)}`;
  // telhado: caixa d'água azul, antena, varal com roupa
  const roof = `${R(1540, 470, 300, 230, '#15122E', 30)}${R(1520, 450, 340, 50, '#1B1838', 22)}<path d="M700 700 V430 M640 470 H760 M660 520 H740" stroke="#15122E" stroke-width="10" stroke-linecap="round"/><path d="M880 600 Q1110 640 1340 600" stroke="#15122E" stroke-width="5" fill="none"/>${R(880, 590, 12, 110, '#15122E')}${R(1336, 590, 12, 110, '#15122E')}<path d="M960 618 h90 v110 h-90z M1080 626 h70 l10 80 h-90z M1190 624 h100 v60 h-100z" fill="#15122E"/>`;
  const rooms = [
    // 4º andar
    room(0, 0, '#F2A0B8', (x, y) => `${frame(x + 340, y + 130, 150, 190, '#FFF3C4', '#E7505A')}${plant(x + 530, y + 640, 0.9)}` + books(x + 350, y + 380, ['#3FA395', '#F8C637', '#2F78C4', '#E77B4F']), { pat: 'dot', win: [50, 120, 150, 170], cur: '#E7505A', rug: [280, 190, '#C0587A'], plug: 450 }),
    room(1, 0, '#7FC8E0', (x, y) => `${nwin(x + 380, y + 110, 160, 190, '#F8C637')}${R(x + 300, y + 410, 290, 22, '#6E4B32', 8)}${R(x + 320, y + 430, 18, 210, '#6E4B32')}${R(x + 560, y + 430, 18, 210, '#6E4B32')}
${R(x + 420, y + 330, 140, 84, '#2A2F45', 8)}${R(x + 430, y + 340, 120, 64, '#7FE3D5', 4)}${R(x + 330, y + 380, 70, 30, '#E7505A', 4)}${R(x + 335, y + 352, 60, 28, '#F8C637', 4)}
${R(x + 60, y + 120, 230, 150, '#FFFDF7', 10)}<text x="${x + 175}" y="${y + 175}" font-family="Arial, sans-serif" font-weight="700" font-size="34" fill="#2F78C4" text-anchor="middle">TO BE</text><text x="${x + 175}" y="${y + 222}" font-family="Arial, sans-serif" font-size="28" fill="#14241C" text-anchor="middle">I am · you are</text>`, { pat: 'stripe', floor: 'wood', plug: 250, cur: '#F8C637' }),
    room(2, 0, '#9C86D8', (x, y) => `${R(x + 400, y + 90, 170, 230, '#8C7BC4', 12)}${R(x + 470, y + 90, 26, 230, '#6F5EA8')}${bedBack(x + 110, y + 640)}${R(x + 20, y + 470, 80, 170, '#6E4B32', 8)}`, { pat: 'diamond', floor: 'carpet', win: [170, 100, 170, 140], cur: '#6F5EA8' }),
    // 3º andar
    room(0, 1, '#F6CF5E', (x, y) => `${R(x + 400, y + 120, 140, 260, '#BFE3F4', 70, 'stroke="#6E4B32" stroke-width="12"')}${plant(x + 70, y + 640, 1.0)}` + R(x + 180, y + 470, 70, 70, '#6E4B32', 8) + R(x + 192, y + 430, 46, 40, '#2F78C4', 6) + `<circle cx='${x + 215}' cy='${y + 420}' r='10' fill='#14241C'/>`, { pat: 'leaf', patC: '#7A4A10', win: [50, 120, 150, 170], cur: '#3FA395', rug: [270, 200, '#E7505A'], plug: 530 }),
    room(1, 1, '#F4AE7A', (x, y) => `${frame(x + 400, y + 100, 150, 120, '#CFE8EE', '#F8C637')}${bedBack(x + 60, y + 640)}${R(x + 480, y + 470, 100, 170, '#6E4B32', 8)}
${R(x + 492, y + 404, 76, 66, '#E7505A', 14)}<text x="${x + 530}" y="${y + 450}" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="28" fill="#FFFDF7" text-anchor="middle">2:47</text>` + '', { pat: 'stripe', patC: '#7A3A10', win: [120, 100, 170, 140], cur: '#2F7F78' }),
    room(2, 1, '#A9D7C8', (x, y) => `${R(x + 30, y + 120, 220, 300, '#C9CED3', 6)}<circle cx="${x + 70}" cy="${y + 300}" r="9" fill="#4A4F58"/><circle cx="${x + 120}" cy="${y + 260}" r="9" fill="#4A4F58"/><circle cx="${x + 95}" cy="${y + 340}" r="7" fill="#4A4F58"/>
<path d="M${x + 430} ${y + 640} L${x + 470} ${y + 230} M${x + 560} ${y + 640} L${x + 520} ${y + 230} M${x + 445} ${y + 520} H${x + 545} M${x + 455} ${y + 400} H${x + 535} M${x + 462} ${y + 300} H${x + 528}" stroke="#B98A4A" stroke-width="14" stroke-linecap="round"/>
${R(x + 280, y + 560, 150, 80, '#E7505A', 8)}${R(x + 320, y + 545, 70, 20, '#4A4F58', 6)}` + `<path d='M${x + 30} ${y + 420} l40 -30 l30 50 l40 -40' stroke='#4A4F58' stroke-width='4' fill='none'/>` + R(x + 260, y + 240, 30, 30, '#E7505A', 4) + R(x + 300, y + 236, 22, 34, '#F8C637', 4), { pat: 'dot', floor: 'wood', plug: 280, rug: [330, 160, '#E77B4F'] }),
    // 2º andar
    room(0, 2, '#A8D67E', (x, y) => `${R(x + 20, y + 140, 170, 500, '#F3F6F7', 18)}${R(x + 180, y + 300, 12, 90, '#9AA3A8', 4)}${R(x + 230, y + 440, 330, 200, '#6E4B32', 10)}${R(x + 220, y + 430, 350, 26, '#8A5A3C', 8)}
<path d="M${x + 290} ${y + 430} h80 l-10 -150 h-60z" fill="#BFE3F4" opacity=".9"/>${R(x + 285, y + 400, 90, 34, '#4A4F58', 6)}${R(x + 295, y + 262, 70, 22, '#4A4F58', 6)}` + R(x + 230, y + 120, 330, 120, '#8A5A3C', 10) + R(x + 240, y + 130, 150, 100, '#A86F48', 6) + R(x + 400, y + 130, 150, 100, '#A86F48', 6) + `<circle cx='${x + 375}' cy='${y + 200}' r='7' fill='#F8C637'/><circle cx='${x + 415}' cy='${y + 200}' r='7' fill='#F8C637'/>` + R(x + 40, y + 200, 40, 40, '#E7505A', 20) + R(x + 90, y + 260, 60, 20, '#F8C637', 6), { pat: 'tile', floor: 'tile', plug: 400 }),
    room(1, 2, '#F09CC0', (x, y) => `${frame(x + 250, y + 110, 120, 150, '#FFF3C4', '#3FA395')}${R(x + 420, y + 380, 160, 150, '#3A3F4E', 10)}${R(x + 432, y + 392, 136, 104, '#7FA7C9', 4)}${R(x + 470, y + 530, 60, 110, '#6E4B32')}
${R(x + 20, y + 470, 260, 170, '#C0587A', 40)}${R(x + 20, y + 440, 260, 60, '#A8466A', 28)}<circle cx="${x + 220}" cy="${y + 455}" r="26" fill="#F8C637"/>` + R(x + 420, y + 330, 160, 18, '#6E4B32', 6) + `<circle cx='${x + 500}' cy='${y + 312}' r='18' fill='#3FA395'/>`, { pat: 'leaf', patC: '#7A1A40', win: [40, 110, 150, 150], cur: '#FFF3C4', rug: [300, 220, '#7FC8E0'], plug: 380 }),
    room(2, 2, '#F7C46B', (x, y) => `${R(x + 360, y + 430, 220, 210, '#9AA3A8', 10)}${R(x + 350, y + 420, 240, 26, '#6E7479', 8)}${R(x + 380, y + 470, 180, 120, '#2D3238', 8)}
${R(x + 410, y + 330, 120, 92, '#C9CED3', 30)}${R(x + 400, y + 316, 140, 26, '#9AA3A8', 12)}${R(x + 458, y + 288, 24, 32, '#4A4F58', 6)}${R(x + 30, y + 150, 260, 22, '#8A5A3C', 6)}${R(x + 50, y + 100, 50, 50, '#E7505A', 8)}${R(x + 120, y + 92, 60, 58, '#3FA395', 8)}${R(x + 200, y + 108, 50, 42, '#F8C637', 8)}` + `<path d='M${x + 60} ${y + 300} v60 M${x + 100} ${y + 300} v70 M${x + 140} ${y + 300} v55' stroke='#6E7479' stroke-width='6' stroke-linecap='round'/>` + R(x + 40, y + 292, 130, 12, '#6E4B32', 4) + R(x + 50, y + 360, 22, 40, '#9AA3A8', 6) + R(x + 128, y + 355, 26, 30, '#E7505A', 8), { pat: 'tile', floor: 'tile', win: [340, 110, 170, 140], cur: '#E7505A' }),
    // 1º andar
    room(0, 3, '#E59E7A', (x, y) => `<path d="M${x + 250} ${y} l20 40 l-30 30 l25 35" stroke="#9C8268" stroke-width="5" fill="none"/>${R(x + 330, y + 470, 250, 170, '#2F7F78', 40)}${R(x + 330, y + 440, 250, 60, '#256A64', 28)}${plant(x + 70, y + 640, 1.1)}` + frame(x + 70, y + 150, 120, 150, '#FFF3C4', '#E7505A') + R(x + 230, y + 520, 80, 30, '#6E4B32', 8), { pat: 'diamond', patC: '#7A2A10', win: [380, 110, 160, 160], cur: '#F8C637', rug: [430, 150, '#3FA395'] }),
    room(1, 3, '#8F8AA8', (x, y) => `${R(x + 150, y + 130, 300, 230, '#FFFDF7', 8)}<text x="${x + 300}" y="${y + 230}" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="58" fill="#E7505A" text-anchor="middle">ALUGA-SE</text><text x="${x + 300}" y="${y + 300}" font-family="Arial, sans-serif" font-weight="700" font-size="34" fill="#14241C" text-anchor="middle">tratar c/ síndico</text>`, { pat: 'stripe', floor: 'wood' }),
    room(2, 3, '#6FC6C4', (x, y) => `${frame(x + 60, y + 110, 220, 150, '#8FCDEB', '#F8C637')}${R(x + 430, y + 470, 140, 170, '#E7505A', 16)}${R(x + 470, y + 440, 60, 40, '#4A4F58', 10)}` + books(x + 60, y + 330, ['#E7505A', '#F8C637', '#2F7F78', '#7FC8E0', '#E77B4F']) + R(x + 50, y + 330, 140, 12, '#6E4B32', 4), { pat: 'dot', win: [370, 110, 160, 150], cur: '#2F78C4', rug: [250, 190, '#F8C637'], plug: 330 }),
  ].join('');
  // térreo/rua: calçada, árvore, poste, asfalto com faixa
  const street = `${R(0, 3414, PW, 200, '#2B2648')}${Array.from({ length: 20 }, (_, i) => `<path d="M${i * 130} 3500 q32 -40 65 0 t65 0" stroke="#3A3360" stroke-width="10" fill="none"/>`).join('')}${R(0, 3614, PW, 700, '#15142A')}${Array.from({ length: 9 }, (_, i) => R(60 + i * 300, 3920, 170, 22, '#3B3760', 8)).join('')}
<path d="M140 3590 V2950" stroke="#1E1530" stroke-width="40"/><circle cx="140" cy="2860" r="170" fill="#173A3A"/><circle cx="60" cy="2960" r="120" fill="#123232"/><circle cx="230" cy="2950" r="120" fill="#1B4444"/>
<path d="M2010 3620 L2080 2890 L2260 3620z" fill="#FFD27A" opacity=".14"/><path d="M2260 3600 V2950 q0 -60 -60 -60 h-40" stroke="#0E0C22" stroke-width="18" fill="none"/>${R(2100, 2878, 80, 30, '#FFE27A', 12)}<circle cx="2140" cy="2900" r="90" fill="#FFE27A" opacity=".25"/>
<g transform="translate(560 3560)"><rect x="0" y="40" width="420" height="110" rx="40" fill="#C8434E"/><path d="M70 40 q40 -70 110 -70 h80 q60 0 90 70z" fill="#A83440"/><path d="M110 34 q26 -46 70 -46 h50 v46z M250 34 v-46 h20 q40 0 60 46z" fill="#8FB7E0" opacity=".55"/><circle cx="90" cy="150" r="38" fill="#0E0C22"/><circle cx="330" cy="150" r="38" fill="#0E0C22"/></g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${PW} ${PH}" width="${PW}" height="${PH}">${sky}${back}${roof}${shell}${rooms}${street}</svg>`;
}

// peças da frente (HTML com SVG): cobertor sobre a cama, furadeira, chinelo, pandeiro, vassoura, barata, caminhão do gás
export const blanketSVG = (w = 440, h = 230, c = '#2F7F78') => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect x="0" y="0" width="${w}" height="${h}" rx="40" fill="${c}"/><rect x="0" y="0" width="${w}" height="44" rx="22" fill="#FFFDF7" opacity=".9"/><rect x="0" y="${h - 60}" width="${w}" height="60" fill="#6E4B32"/></svg>`;
export const drillSVG = `<svg width="190" height="120" viewBox="0 0 190 120"><rect x="40" y="14" width="120" height="52" rx="18" fill="#F8C637"/><rect x="0" y="32" width="46" height="14" rx="5" fill="#9AA3A8"/><rect x="96" y="56" width="40" height="64" rx="12" fill="#2D3238"/><rect x="140" y="22" width="30" height="36" rx="8" fill="#2D3238"/></svg>`;
export const chineloSVG = `<svg width="150" height="70" viewBox="0 0 150 70"><rect x="0" y="10" width="150" height="50" rx="25" fill="#2F78C4"/><path d="M40 12 Q75 54 110 12" stroke="#F8C637" stroke-width="10" fill="none"/></svg>`;
export const pandeiroSVG = `<svg width="150" height="150" viewBox="0 0 150 150"><circle cx="75" cy="75" r="68" fill="#8A5A3C"/><circle cx="75" cy="75" r="56" fill="#F6E7C8"/>${Array.from({ length: 6 }, (_, i) => { const a = i * Math.PI / 3; return `<circle cx="${75 + 62 * Math.cos(a)}" cy="${75 + 62 * Math.sin(a)}" r="9" fill="#C9CED3"/>`; }).join('')}</svg>`;
export const broomSVG = `<svg width="90" height="520" viewBox="0 0 90 520"><rect x="38" y="90" width="14" height="430" rx="7" fill="#B98A4A"/><path d="M5 0 h80 l-10 100 h-60z" fill="#E7505A"/><path d="M15 10 v80 M30 10 v85 M45 10 v88 M60 10 v85 M75 10 v80" stroke="#B8394A" stroke-width="4"/></svg>`;
export const roachSVG = `<svg width="80" height="50" viewBox="0 0 80 50"><ellipse cx="40" cy="28" rx="30" ry="16" fill="#5A3420"/><path d="M14 20 L0 4 M66 20 L80 4 M18 40 L6 50 M40 42 L40 50 M62 40 L74 50" stroke="#3A2014" stroke-width="4"/></svg>`;
export const steamSVG = `<svg width="120" height="140" viewBox="0 0 120 140"><circle cx="60" cy="100" r="34" fill="#FFFDF7" opacity=".85"/><circle cx="40" cy="60" r="26" fill="#FFFDF7" opacity=".75"/><circle cx="76" cy="34" r="22" fill="#FFFDF7" opacity=".6"/></svg>`;
export const truckSVG = `<svg width="760" height="360" viewBox="0 0 760 360"><ellipse cx="380" cy="330" rx="360" ry="26" fill="#B14CFF" opacity=".55"/>
<path d="M30 200 q0 -40 40 -50 l120 -20 l70 -80 h240 l90 80 l90 14 q40 8 40 46 v60 h-690z" fill="#2F78C4"/><path d="M290 62 h200 l60 70 h-300z" fill="#8FCDEB" opacity=".8"/><rect x="380" y="62" width="14" height="70" fill="#2F78C4"/>
<rect x="560" y="110" width="170" height="150" rx="14" fill="#14122A"/><circle cx="604" cy="160" r="34" fill="#3A3760"/><circle cx="604" cy="160" r="14" fill="#14122A"/><circle cx="686" cy="160" r="34" fill="#3A3760"/><circle cx="686" cy="160" r="14" fill="#14122A"/><circle cx="645" cy="226" r="26" fill="#3A3760"/>
<path d="M30 190 l-300 -40 v120z" fill="#FFF1C1" opacity=".22"/><rect x="24" y="176" width="34" height="26" rx="8" fill="#FFF1C1"/>
<circle cx="170" cy="275" r="52" fill="#0E0C22"/><circle cx="170" cy="275" r="22" fill="#C9CED3"/><circle cx="580" cy="275" r="52" fill="#0E0C22"/><circle cx="580" cy="275" r="22" fill="#C9CED3"/></svg>`;
export const burstSVG = (w = 900, h = 420) => { const n = 18, pts = Array.from({ length: n * 2 }, (_, i) => { const a = (i / (n * 2)) * Math.PI * 2, r = i % 2 ? 0.78 : 1; return `${(w / 2 + Math.cos(a) * r * w / 2).toFixed(1)},${(h / 2 + Math.sin(a) * r * h / 2).toFixed(1)}`; }).join(' '); return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><polygon points="${pts}" fill="#FFFDF7"/><polygon points="${pts}" fill="#E7505A" transform="translate(${w / 2} ${h / 2}) scale(.9) translate(${-w / 2} ${-h / 2})"/></svg>`; };
