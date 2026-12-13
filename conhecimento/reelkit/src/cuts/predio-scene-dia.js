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
const plaque = (c, r) => `${R(COL(c) + 20, ROW(r) + 22, 118, 58, '#14241C', 12)}<text x="${COL(c) + 79}" y="${ROW(r) + 64}" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="40" fill="#F8C637" text-anchor="middle">${APT(c, r)}</text>`;

function room(c, r, wallC, inner) {
  const x = COL(c), y = ROW(r);
  return `${R(x, y, 600, 640, wallC)}${R(x, y, 600, 36, '#000', 0, 'opacity=".07"')}${R(x, y + 590, 600, 50, '#000', 0, 'opacity=".08"')}${inner(x, y)}${plaque(c, r)}`;
}

export function predioSVG() {
  const sky = `<defs><linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FCDEB"/><stop offset=".55" stop-color="#CFE8EE"/><stop offset="1" stop-color="#FBE3BF"/></linearGradient>
<linearGradient id="ceuG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7CC2E6"/><stop offset=".6" stop-color="#BFE2EE"/><stop offset="1" stop-color="#FCE1B6"/></linearGradient></defs>`;
  const back = `${R(0, 0, PW, PH, 'url(#ceuG)')}<circle cx="430" cy="330" r="120" fill="#FFE59A"/><circle cx="430" cy="330" r="170" fill="#FFE59A" opacity=".3"/>
<path d="M1500 300 q30 -26 60 0 q30 -26 60 0" stroke="#2D3A45" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M1700 220 q22 -20 44 0 q22 -20 44 0" stroke="#2D3A45" stroke-width="8" fill="none" stroke-linecap="round"/>
${R(-40, 1300, 300, 2400, '#B9C8D6')}${R(2140, 1100, 320, 2600, '#AFC0CF')}${Array.from({ length: 8 }, (_, i) => `${R(40, 1380 + i * 260, 70, 110, '#E9F1F6', 6)}${R(140, 1380 + i * 260, 70, 110, '#E9F1F6', 6)}${R(2200, 1180 + i * 290, 70, 120, '#E6EEF4', 6)}${R(2300, 1180 + i * 290, 70, 120, '#E6EEF4', 6)}`).join('')}`;
  // fachada (o corte) + lajes
  const shell = `${R(252, 700, 1896, 2710, '#E9A27A')}${Array.from({ length: 5 }, (_, i) => R(232, 700 + i * 670, 1936, 30, '#B8694A', 6)).join('')}
${R(232, 3380, 1936, 34, '#B8694A', 4)}`;
  // telhado: caixa d'água azul, antena, varal com roupa
  const roof = `${R(1540, 470, 300, 230, '#2F78C4', 30)}${R(1520, 450, 340, 50, '#3D8BD8', 22)}${R(1600, 520, 180, 14, '#fff', 7, 'opacity=".3"')}
<path d="M700 700 V430 M640 470 H760 M660 520 H740" stroke="#4A4F58" stroke-width="10" stroke-linecap="round"/>
<path d="M880 600 Q1110 640 1340 600" stroke="#5A4636" stroke-width="5" fill="none"/>${R(880, 590, 12, 110, '#5A4636')}${R(1336, 590, 12, 110, '#5A4636')}
<path d="M960 618 h90 v110 h-90z" fill="#E7505A"/><path d="M1080 626 h70 l10 80 h-90z" fill="#F8C637"/><path d="M1190 624 h100 v60 h-100z" fill="#3FA395"/>`;
  const rooms = [
    // 4º andar
    room(0, 0, '#F6C9B8', (x, y) => `${frame(x + 340, y + 130, 150, 190, '#FFF3C4', '#E7505A')}${R(x + 60, y + 600, 480, 30, '#E77B4F', 14, 'opacity=".6"')}${plant(x + 530, y + 640, 0.9)}`),
    room(1, 0, '#CFE3F2', (x, y) => `${win(x + 380, y + 110, 160, 190)}${R(x + 300, y + 410, 290, 22, '#6E4B32', 8)}${R(x + 320, y + 430, 18, 210, '#6E4B32')}${R(x + 560, y + 430, 18, 210, '#6E4B32')}
${R(x + 420, y + 330, 140, 84, '#2A2F45', 8)}${R(x + 430, y + 340, 120, 64, '#7FE3D5', 4)}${R(x + 330, y + 380, 70, 30, '#E7505A', 4)}${R(x + 335, y + 352, 60, 28, '#F8C637', 4)}
${R(x + 60, y + 120, 230, 150, '#FFFDF7', 10)}<text x="${x + 175}" y="${y + 175}" font-family="Arial, sans-serif" font-weight="700" font-size="34" fill="#2F78C4" text-anchor="middle">TO BE</text><text x="${x + 175}" y="${y + 222}" font-family="Arial, sans-serif" font-size="28" fill="#14241C" text-anchor="middle">I am · you are</text>`),
    room(2, 0, '#D9D2EE', (x, y) => `${R(x + 400, y + 90, 170, 230, '#8C7BC4', 12)}${R(x + 470, y + 90, 26, 230, '#6F5EA8')}${bedBack(x + 110, y + 640)}${R(x + 20, y + 470, 80, 170, '#6E4B32', 8)}`),
    // 3º andar
    room(0, 1, '#F7E1A8', (x, y) => `${R(x + 400, y + 120, 140, 260, '#BFE3F4', 70, 'stroke="#6E4B32" stroke-width="12"')}${R(x + 40, y + 610, 330, 22, '#3FA395', 10)}${plant(x + 70, y + 640, 1.0)}`),
    room(1, 1, '#F3D2B5', (x, y) => `${frame(x + 400, y + 100, 150, 120, '#CFE8EE', '#F8C637')}${bedBack(x + 60, y + 640)}${R(x + 480, y + 470, 100, 170, '#6E4B32', 8)}
${R(x + 492, y + 404, 76, 66, '#E7505A', 14)}<text x="${x + 530}" y="${y + 450}" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="28" fill="#FFFDF7" text-anchor="middle">7:02</text>`),
    room(2, 1, '#E3E7EA', (x, y) => `${R(x + 30, y + 120, 220, 300, '#C9CED3', 6)}<circle cx="${x + 70}" cy="${y + 300}" r="9" fill="#4A4F58"/><circle cx="${x + 120}" cy="${y + 260}" r="9" fill="#4A4F58"/><circle cx="${x + 95}" cy="${y + 340}" r="7" fill="#4A4F58"/>
<path d="M${x + 430} ${y + 640} L${x + 470} ${y + 230} M${x + 560} ${y + 640} L${x + 520} ${y + 230} M${x + 445} ${y + 520} H${x + 545} M${x + 455} ${y + 400} H${x + 535} M${x + 462} ${y + 300} H${x + 528}" stroke="#B98A4A" stroke-width="14" stroke-linecap="round"/>
${R(x + 280, y + 560, 150, 80, '#E7505A', 8)}${R(x + 320, y + 545, 70, 20, '#4A4F58', 6)}`),
    // 2º andar
    room(0, 2, '#D6EBD9', (x, y) => `${R(x + 20, y + 140, 170, 500, '#F3F6F7', 18)}${R(x + 180, y + 300, 12, 90, '#9AA3A8', 4)}${R(x + 230, y + 440, 330, 200, '#6E4B32', 10)}${R(x + 220, y + 430, 350, 26, '#8A5A3C', 8)}
<path d="M${x + 290} ${y + 430} h80 l-10 -150 h-60z" fill="#BFE3F4" opacity=".9"/>${R(x + 285, y + 400, 90, 34, '#4A4F58', 6)}${R(x + 295, y + 262, 70, 22, '#4A4F58', 6)}`),
    room(1, 2, '#F2D0DE', (x, y) => `${frame(x + 250, y + 110, 120, 150, '#FFF3C4', '#3FA395')}${R(x + 420, y + 380, 160, 150, '#3A3F4E', 10)}${R(x + 432, y + 392, 136, 104, '#7FA7C9', 4)}${R(x + 470, y + 530, 60, 110, '#6E4B32')}
${R(x + 20, y + 470, 260, 170, '#C0587A', 40)}${R(x + 20, y + 440, 260, 60, '#A8466A', 28)}<circle cx="${x + 220}" cy="${y + 455}" r="26" fill="#F8C637"/>`),
    room(2, 2, '#FBE4C4', (x, y) => `${R(x + 360, y + 430, 220, 210, '#9AA3A8', 10)}${R(x + 350, y + 420, 240, 26, '#6E7479', 8)}${R(x + 380, y + 470, 180, 120, '#2D3238', 8)}
${R(x + 410, y + 330, 120, 92, '#C9CED3', 30)}${R(x + 400, y + 316, 140, 26, '#9AA3A8', 12)}${R(x + 458, y + 288, 24, 32, '#4A4F58', 6)}${R(x + 30, y + 150, 260, 22, '#8A5A3C', 6)}${R(x + 50, y + 100, 50, 50, '#E7505A', 8)}${R(x + 120, y + 92, 60, 58, '#3FA395', 8)}${R(x + 200, y + 108, 50, 42, '#F8C637', 8)}`),
    // 1º andar
    room(0, 3, '#E8D7C3', (x, y) => `<path d="M${x + 250} ${y} l20 40 l-30 30 l25 35" stroke="#9C8268" stroke-width="5" fill="none"/>${R(x + 330, y + 470, 250, 170, '#2F7F78', 40)}${R(x + 330, y + 440, 250, 60, '#256A64', 28)}${plant(x + 70, y + 640, 1.1)}`),
    room(1, 3, '#B9B3AA', (x, y) => `${R(x + 150, y + 130, 300, 230, '#FFFDF7', 8)}<text x="${x + 300}" y="${y + 230}" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="58" fill="#E7505A" text-anchor="middle">ALUGA-SE</text><text x="${x + 300}" y="${y + 300}" font-family="Arial, sans-serif" font-weight="700" font-size="34" fill="#14241C" text-anchor="middle">tratar c/ síndico</text>`),
    room(2, 3, '#CDE9E6', (x, y) => `${frame(x + 60, y + 110, 220, 150, '#8FCDEB', '#F8C637')}${R(x + 430, y + 470, 140, 170, '#E7505A', 16)}${R(x + 470, y + 440, 60, 40, '#4A4F58', 10)}${R(x + 30, y + 600, 300, 30, '#3FA395', 14, 'opacity=".5"')}`),
  ].join('');
  // térreo/rua: calçada, árvore, poste, asfalto com faixa
  const street = `${R(0, 3414, PW, 200, '#D8CDBD')}${Array.from({ length: 20 }, (_, i) => `<path d="M${i * 130} 3500 q32 -40 65 0 t65 0" stroke="#B9AE9C" stroke-width="10" fill="none"/>`).join('')}
${R(0, 3614, PW, 700, '#4B4F58')}${Array.from({ length: 9 }, (_, i) => R(60 + i * 300, 3920, 170, 22, '#F3E6C4', 8)).join('')}
<path d="M140 3590 V2950" stroke="#6E4B32" stroke-width="40"/><circle cx="140" cy="2860" r="170" fill="#3FA395"/><circle cx="60" cy="2960" r="120" fill="#348D82"/><circle cx="230" cy="2950" r="120" fill="#46B0A1"/>
<path d="M2260 3600 V2950 q0 -60 -60 -60 h-40" stroke="#4A4F58" stroke-width="18" fill="none"/>${R(2100, 2878, 80, 30, '#F8C637', 12)}`;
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
export const truckSVG = `<svg width="720" height="380" viewBox="0 0 720 380"><rect x="20" y="300" width="680" height="30" rx="10" fill="#2D3238"/>
<rect x="0" y="120" width="210" height="190" rx="30" fill="#FFFDF7"/><rect x="24" y="140" width="150" height="80" rx="14" fill="#8FCDEB"/><rect x="200" y="80" width="500" height="230" rx="18" fill="#F8C637"/>
${Array.from({ length: 5 }, (_, i) => `<rect x="${226 + i * 94}" y="110" width="74" height="170" rx="30" fill="#2F78C4"/><rect x="${246 + i * 94}" y="96" width="34" height="26" rx="8" fill="#2D3238"/>`).join('')}
<rect x="80" y="40" width="40" height="80" fill="#4A4F58"/><path d="M60 40 h80 l30 -36 h-140z" fill="#9AA3A8"/>
<circle cx="130" cy="330" r="48" fill="#2D3238"/><circle cx="130" cy="330" r="20" fill="#C9CED3"/><circle cx="560" cy="330" r="48" fill="#2D3238"/><circle cx="560" cy="330" r="20" fill="#C9CED3"/></svg>`;
export const burstSVG = (w = 900, h = 420) => { const n = 18, pts = Array.from({ length: n * 2 }, (_, i) => { const a = (i / (n * 2)) * Math.PI * 2, r = i % 2 ? 0.78 : 1; return `${(w / 2 + Math.cos(a) * r * w / 2).toFixed(1)},${(h / 2 + Math.sin(a) * r * h / 2).toFixed(1)}`; }).join(' '); return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><polygon points="${pts}" fill="#FFFDF7"/><polygon points="${pts}" fill="#E7505A" transform="translate(${w / 2} ${h / 2}) scale(.9) translate(${-w / 2} ${-h / 2})"/></svg>`; };
