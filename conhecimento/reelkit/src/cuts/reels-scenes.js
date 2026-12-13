// Cenários dos Reels de 01/12/2026: vetor chapado, a mesma família das salas do campeão (dias-scenes.js).
// Mundo de 1440 × 2400, piso em y≈1760 (onde os pés ficam). Cada móvel que cobre as pernas (sofá, mesa,
// carro, balcão) é uma peça "front" separada, para o personagem ficar atrás dela. Uma luz por cena.
const open = (w = 1440, h = 2400) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">`;
const shade = (x, y, rx, ry, op = 0.18) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#2A1810" opacity="${op}"/>`;
const plant = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${shade(0, 4, 54, 11, 0.16)}<path d="M-34 0 l-8 -62 h84 l-8 62z" fill="#E77B4F"/><path d="M0 -62 c-38 -14 -58 -58 -38 -94 c26 18 38 52 38 94z M0 -62 c26 -34 72 -48 104 -28 c-18 30 -58 46 -104 28z M0 -62 c-4 -48 14 -90 46 -106 c4 44 -14 80 -46 106z" fill="#3FB28D"/></g>`;
const frame = (x, y, w, h, c1, c2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#6E4B32"/><rect x="${x + 14}" y="${y + 14}" width="${w - 28}" height="${h - 28}" rx="4" fill="${c1}"/><circle cx="${x + w * 0.62}" cy="${y + h * 0.36}" r="${h * 0.14}" fill="${c2}"/><path d="M${x + 14} ${y + h - 14} l${w * 0.3} ${-h * 0.42} l${w * 0.22} ${h * 0.26} l${w * 0.18} ${-h * 0.14} l${w * 0.3 - 28} ${h * 0.3}z" fill="${c2}" opacity=".7"/>`;
const win = (x, y, w, h, sky = ['#9FD3EE', '#F8E8C8'], night = false) => `<defs><linearGradient id="sk${x}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs>
<rect x="${x - 22}" y="${y - 22}" width="${w + 44}" height="${h + 44}" rx="14" fill="#FFF8EA"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#sk${x})"/>
${night ? `<circle cx="${x + w * 0.7}" cy="${y + h * 0.28}" r="46" fill="#FFF3C4"/>` : `<circle cx="${x + w * 0.72}" cy="${y + h * 0.3}" r="54" fill="#FFF3B0" opacity=".9"/>`}
${Array.from({ length: 6 }, (_, i) => `<rect x="${x + i * w / 6}" y="${y + h * (0.55 + (i % 3) * 0.08)}" width="${w / 6 - 8}" height="${h}" fill="${night ? '#2B3355' : '#C9D9E2'}" opacity=".8"/>`).join('')}
<rect x="${x + w / 2 - 7}" y="${y}" width="14" height="${h}" fill="#FFF8EA"/><rect x="${x}" y="${y + h / 2 - 7}" width="${w}" height="14" fill="#FFF8EA"/>`;
const floor = (y, c1, c2) => `<rect y="${y}" width="1440" height="${2400 - y}" fill="${c1}"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 130 - 40} ${y} L${i * 150 - 260} 2400" stroke="${c2}" stroke-width="5" opacity=".5"/>`).join('')}<rect y="${y - 8}" width="1440" height="16" fill="#000" opacity=".1"/>`;
const wall = (c, stripe) => `<rect width="1440" height="2400" fill="${c}"/>${stripe ? Array.from({ length: 16 }, (_, i) => `<rect x="${i * 96}" y="0" width="44" height="1760" fill="${stripe}" opacity=".35"/>`).join('') : ''}`;
const lamp = (x, len) => `<path d="M${x} 0 V${len}" stroke="#5A4636" stroke-width="5"/><path d="M${x - 78} ${len + 70} Q${x} ${len - 24} ${x + 78} ${len + 70} Z" fill="#2F7F78"/><ellipse cx="${x}" cy="${len + 74}" rx="40" ry="10" fill="#FFE9A6"/>`;
const close = '</svg>';

/** Sala com sofá (o sofá da frente é a peça `sofaFront`), TV na parede da esquerda (a tela é DOM). */
export function livingBackSVG(night = false) {
  return `${open()}${wall(night ? '#5C5478' : '#F3D9B8', night ? '#4E4768' : '#EAC9A2')}
${win(980, 520, 340, 560, night ? ['#1B2347', '#3B3F6E'] : ['#9FD3EE', '#F8E8C8'], night)}
<rect x="80" y="560" width="660" height="400" rx="18" fill="#22252E"/><rect x="100" y="580" width="620" height="360" rx="8" fill="#3A4256"/>
<rect x="380" y="960" width="60" height="70" fill="#22252E"/><rect x="250" y="1028" width="320" height="18" rx="8" fill="#22252E"/>
${frame(820, 460, 120, 160, '#BFE3F4', '#F2B84B')}${lamp(560, 260)}${plant(1300, 1760, 1.4)}
<rect x="60" y="1120" width="1320" height="420" rx="70" fill="${night ? '#7A5B8C' : '#2F7F78'}"/><rect x="60" y="1120" width="1320" height="60" rx="30" fill="#000" opacity=".1"/>
${floor(1760, night ? '#5A4A62' : '#C98B5E', night ? '#4A3C52' : '#B57A4F')}
<rect x="40" y="1830" width="1360" height="260" rx="40" fill="${night ? '#6E5C86' : '#E77B4F'}" opacity=".5"/>${close}`;
}
export function sofaFrontSVG(night = false) {
  const c = night ? '#8B6A9E' : '#3FA395', d = night ? '#6E5280' : '#2F7F78';
  return `${open(1440, 700)}<rect x="40" y="120" width="1360" height="300" rx="60" fill="${c}"/><rect x="40" y="120" width="1360" height="40" rx="20" fill="#fff" opacity=".18"/>
<rect x="0" y="40" width="170" height="440" rx="70" fill="${d}"/><rect x="1270" y="40" width="170" height="440" rx="70" fill="${d}"/>
<rect x="90" y="400" width="1260" height="90" rx="30" fill="${d}"/><rect x="160" y="480" width="40" height="90" fill="#4A3426"/><rect x="1240" y="480" width="40" height="90" fill="#4A3426"/>
<rect x="420" y="150" width="200" height="120" rx="30" fill="#F8C637" opacity=".85"/>${close}`;
}
/** Cozinha: geladeira à esquerda (com os papéis do vô), bancada, telefone de parede, janela. */
export function kitchenSVG() {
  const tiles = Array.from({ length: 6 }, (_, r) => Array.from({ length: 16 }, (_, c) => `<rect x="${c * 92 + (r % 2) * 46}" y="${1080 + r * 92}" width="88" height="88" rx="6" fill="#FFF6E4" opacity=".9"/>`).join('')).join('');
  return `${open()}${wall('#BFE3D6')}<rect y="1060" width="1440" height="600" fill="#E9F3EE"/>${tiles}
${win(820, 420, 440, 480)}
<rect x="60" y="560" width="420" height="1200" rx="40" fill="#F4F6F8"/><rect x="60" y="560" width="420" height="420" rx="40" fill="#E6EAEE"/><rect x="80" y="980" width="380" height="10" fill="#C9CED6"/>
<rect x="420" y="700" width="22" height="160" rx="10" fill="#B8BEC8"/><rect x="420" y="1060" width="22" height="200" rx="10" fill="#B8BEC8"/>
<rect x="620" y="1260" width="820" height="500" fill="#C98B5E"/><rect x="600" y="1230" width="860" height="44" rx="10" fill="#8A5A3C"/>
<rect x="680" y="1330" width="300" height="360" rx="14" fill="#B57A4F"/><rect x="1020" y="1330" width="300" height="360" rx="14" fill="#B57A4F"/>
<rect x="700" y="1160" width="120" height="74" rx="20" fill="#E2503A"/><rect x="740" y="1130" width="40" height="34" rx="8" fill="#E2503A"/>
<rect x="1310" y="760" width="96" height="190" rx="18" fill="#F6E6C8"/><rect x="1326" y="776" width="64" height="70" rx="10" fill="#D8C7A8"/><path d="M1358 950 c0 60 -40 80 -40 140" stroke="#2A2A2A" stroke-width="5" fill="none"/>
${floor(1760, '#D7C3A4', '#C4AE8C')}${close}`;
}
/** Home office: estante e quadro atrás; a mesa com o notebook (de costas para a câmera) é `deskFront`. */
export function officeSVG(night = false) {
  const books = ['#E2503A', '#2F4C8C', '#F8C637', '#2E9E78', '#8A55F0', '#E77B4F'].map((c, i) => `<rect x="${980 + i * 52}" y="${700 - (i % 3) * 20}" width="42" height="${150 + (i % 3) * 20}" rx="6" fill="${c}"/>`).join('');
  return `${open()}${wall(night ? '#4E5A72' : '#E8DDCB', night ? '#45506A' : '#DCCFB9')}${win(120, 480, 380, 520, night ? ['#1B2347', '#3B3F6E'] : ['#9FD3EE', '#F8E8C8'], night)}
<rect x="950" y="860" width="420" height="24" rx="8" fill="#8A5A3C"/>${books}<rect x="950" y="1100" width="420" height="24" rx="8" fill="#8A5A3C"/>${plant(1080, 1100, 0.9)}
${frame(620, 520, 240, 180, '#F8E8C8', '#2F7F78')}${floor(1760, '#B8A48C', '#A89276')}${close}`;
}
export function deskFrontSVG() {
  return `${open(1440, 900)}<rect x="0" y="260" width="1440" height="70" rx="20" fill="#9A6439"/><rect x="40" y="330" width="1360" height="600" fill="#7E5230"/>
<rect x="430" y="0" width="580" height="270" rx="26" fill="#C9CED8"/><rect x="430" y="0" width="580" height="20" rx="10" fill="#fff" opacity=".4"/><circle cx="720" cy="130" r="30" fill="#E6EAF0"/>
<rect x="1100" y="150" width="90" height="120" rx="14" fill="#FFFDF7"/><path d="M1190 180 a26 26 0 0 1 0 52" stroke="#FFFDF7" stroke-width="12" fill="none"/><path d="M1120 140 c10 -30 30 -30 20 -60 M1160 140 c10 -30 30 -30 20 -60" stroke="#fff" stroke-width="6" opacity=".6" fill="none"/>${close}`;
}
/** Fundo do escritório da chefe na chamada de vídeo (estante clara, planta, luz fria de janela). */
export function callSVG() {
  return `${open()}${wall('#DDE6EC', '#D2DDE4')}<rect x="760" y="420" width="560" height="1000" rx="20" fill="#B9C6CF"/>${Array.from({ length: 4 }, (_, r) => `<rect x="780" y="${520 + r * 230}" width="520" height="16" fill="#8E9DA8"/>${Array.from({ length: 6 }, (_, i) => `<rect x="${800 + i * 80}" y="${400 + r * 230}" width="54" height="${100 + (i % 2) * 20}" rx="6" fill="${['#2F4C8C', '#E2503A', '#F8C637', '#2E9E78'][(i + r) % 4]}" opacity=".85"/>`).join('')}`).join('')}${plant(300, 1500, 1.6)}${floor(1760, '#A9B5BD', '#97A4AD')}${close}`;
}
/** Mesa de almoço de domingo (peça da frente): toalha xadrez, travessas, refrigerante. */
export function lunchFrontSVG() {
  const check = Array.from({ length: 30 }, (_, i) => `<rect x="${i * 50}" y="80" width="25" height="500" fill="#E2503A" opacity=".55"/>`).join('');
  return `${open(1440, 700)}<rect x="0" y="80" width="1440" height="620" fill="#FFF6E4"/>${check}<rect x="0" y="60" width="1440" height="40" rx="12" fill="#FFFDF7"/>
<ellipse cx="380" cy="60" rx="170" ry="54" fill="#F4F1EC"/><ellipse cx="380" cy="50" rx="130" ry="38" fill="#F2B84B"/><ellipse cx="900" cy="60" rx="150" ry="50" fill="#F4F1EC"/><ellipse cx="900" cy="50" rx="110" ry="34" fill="#6E3B1F"/>
<rect x="1180" y="-110" width="70" height="170" rx="20" fill="#3A1F14"/><rect x="1180" y="-40" width="70" height="50" fill="#E2503A"/>${close}`;
}
/** A rua com o carro em corte (para o Thiago cantando): céu de fim de tarde, semáforo. O carro é `carFront`. */
export function carStreetSVG() {
  let blds = '', x = -40; const cols = ['#E8C9A0', '#C9A0B4', '#A0C9C0', '#E8B89A', '#B4C48A'];
  for (let i = 0; x < 1500; i++) { const w = 220 + (i * 53) % 120, h = 600 + (i * 131) % 500; blds += `<rect x="${x}" y="${1500 - h}" width="${w}" height="${h}" fill="${cols[i % 5]}"/>${Array.from({ length: 5 }, (_, r) => Array.from({ length: 2 }, (_, c) => `<rect x="${x + 40 + c * 90}" y="${1500 - h + 60 + r * 130}" width="54" height="78" rx="6" fill="#fff" opacity=".55"/>`).join('')).join('')}`; x += w + 8; }
  return `${open()}<defs><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7A36B"/><stop offset="1" stop-color="#FCE3B8"/></linearGradient></defs><rect width="1440" height="2400" fill="url(#dusk)"/><circle cx="1120" cy="520" r="120" fill="#FFE9A6"/>${blds}
<rect x="1270" y="560" width="24" height="1000" fill="#4A4A58"/><rect x="1220" y="440" width="124" height="300" rx="30" fill="#2A2A33"/><circle cx="1282" cy="510" r="38" fill="#FF4A3A"/><circle cx="1282" cy="600" r="38" fill="#5A4A2A"/><circle cx="1282" cy="690" r="38" fill="#2A4A2A"/>
<rect y="1500" width="1440" height="900" fill="#4A4A58"/><rect y="1490" width="1440" height="20" fill="#6A6A78"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${i * 200 + 30}" y="2100" width="120" height="16" rx="6" fill="#F8E8C8"/>`).join('')}${close}`;
}
/** O carro em corte de lado: porta e painel cobrem as pernas; janela aberta; volante. 1440 × 1100. */
export function carFrontSVG() {
  return `${open(1440, 1100)}<path d="M1180 360 L1290 170 L1330 180 L1240 360Z" fill="#BFE3F4" opacity=".75"/><rect x="1180" y="330" width="80" height="40" rx="10" fill="#26262E"/>
<rect x="600" y="300" width="300" height="70" rx="20" fill="#14241C"/><circle cx="560" cy="300" r="70" fill="none" stroke="#26262E" stroke-width="22"/>
<rect x="-40" y="360" width="1520" height="740" fill="#E2503A"/><rect x="-40" y="360" width="1520" height="34" fill="#F06A52"/><rect x="-40" y="394" width="1520" height="16" fill="#B93A28"/>
<rect x="380" y="520" width="140" height="22" rx="10" fill="#B93A28"/><rect x="980" y="520" width="140" height="22" rx="10" fill="#B93A28"/>
<circle cx="260" cy="1010" r="120" fill="#26262E"/><circle cx="260" cy="1010" r="56" fill="#C9CED8"/><circle cx="1180" cy="1010" r="120" fill="#26262E"/><circle cx="1180" cy="1010" r="56" fill="#C9CED8"/>${close}`;
}
/** A moto do Beto (peça da frente), 900 × 700. */
export function motoFrontSVG() {
  return `${open(900, 700)}<circle cx="190" cy="560" r="130" fill="#26262E"/><circle cx="190" cy="560" r="60" fill="#C9CED8"/><circle cx="720" cy="560" r="130" fill="#26262E"/><circle cx="720" cy="560" r="60" fill="#C9CED8"/>
<path d="M120 420 Q300 220 560 260 L760 330 L720 470 H200Z" fill="#2F7F78"/><rect x="260" y="230" width="300" height="60" rx="26" fill="#14241C"/><rect x="560" y="120" width="26" height="220" rx="10" fill="#5A5A66" transform="rotate(18 573 230)"/><rect x="590" y="110" width="120" height="22" rx="10" fill="#26262E"/>
<rect x="140" y="250" width="160" height="150" rx="20" fill="#F8C637"/><rect x="150" y="260" width="140" height="40" rx="10" fill="#E0A82C"/>${close}`;
}
/** Salão do casamento: arco de flores, varal de luzes, mesa redonda da frente (`weddingFront`). */
export function weddingSVG() {
  const bulbs = Array.from({ length: 22 }, (_, i) => { const x = 40 + i * 66, u = i / 21, y = 300 + 160 * 4 * u * (1 - u); return `<circle cx="${x}" cy="${y}" r="30" fill="#FFF1C2" opacity=".35"/><circle cx="${x}" cy="${y}" r="10" fill="#FFF1C2"/>`; }).join('');
  const flowers = Array.from({ length: 26 }, (_, i) => { const a = Math.PI * (i / 25), x = 720 - Math.cos(a) * 430, y = 1300 - Math.sin(a) * 760; return `<circle cx="${x}" cy="${y}" r="${34 + (i % 3) * 8}" fill="${['#FF9BD8', '#FFFDF7', '#F8C637'][i % 3]}"/><circle cx="${x + 20}" cy="${y + 18}" r="18" fill="#3FB28D"/>`; }).join('');
  return `${open()}${wall('#F6E6E9', '#F0D6DB')}<path d="M0 0 H1440 V200 Q720 340 0 200Z" fill="#E9C8D0" opacity=".6"/>${bulbs}${flowers}
<rect x="300" y="1300" width="840" height="40" rx="12" fill="#E9C8D0"/>${floor(1760, '#D8B49A', '#C9A086')}${close}`;
}
export function weddingFrontSVG() {
  return `${open(1440, 600)}<ellipse cx="720" cy="120" rx="760" ry="90" fill="#FFFDF7"/><rect x="-40" y="120" width="1520" height="480" fill="#FFFDF7"/><path d="M-40 120 Q720 230 1480 120" stroke="#E9C8D0" stroke-width="10" fill="none"/>
<rect x="640" y="-60" width="22" height="160" rx="10" fill="#C9CED8" opacity=".9"/><circle cx="651" cy="-80" r="40" fill="#FF9BD8"/><circle cx="625" cy="-60" r="26" fill="#FFFDF7"/><circle cx="680" cy="-62" r="26" fill="#F8C637"/>${close}`;
}
/** Quarto à noite (cama de lado; a coberta é DOM do corte). */
export function bedroomSVG(day = false) {
  return `${open()}${wall(day ? '#F4E3C6' : '#3E4466', day ? '#EAD5B2' : '#363B5A')}${win(900, 420, 380, 480, day ? ['#9FD3EE', '#F8E8C8'] : ['#141B3A', '#2B3360'], !day)}
${frame(180, 520, 260, 200, day ? '#F8E8C8' : '#5C6286', day ? '#E77B4F' : '#8A90B8')}
<rect x="40" y="1300" width="1360" height="120" rx="30" fill="${day ? '#8A5A3C' : '#4A3A44'}"/><rect x="40" y="1060" width="80" height="500" rx="20" fill="${day ? '#8A5A3C' : '#4A3A44'}"/>
<rect x="100" y="1240" width="1280" height="120" rx="40" fill="${day ? '#FFFDF7' : '#C9CCE6'}"/><rect x="150" y="1170" width="280" height="110" rx="50" fill="${day ? '#FFF6E4' : '#E6E8F6'}"/>
<rect x="1290" y="1420" width="120" height="340" rx="10" fill="${day ? '#C98B5E' : '#5A4650'}"/>${floor(1760, day ? '#C98B5E' : '#3A3448', day ? '#B57A4F' : '#30293C')}${close}`;
}
/** Telão do karaokê (peça DOM do corte usa barSVG de fundo). */
export const karaokeScreen = (lines) => `<div style="position:absolute;inset:0;border-radius:26px;background:#141A2E;border:14px solid #2A2F45;box-shadow:0 0 80px rgba(120,160,255,.35)"></div><div style="position:absolute;left:0;right:0;top:44%;transform:translateY(-50%);text-align:center;font:700 58px/1.25 var(--display);color:#FFFDF7">${lines}</div>`;
