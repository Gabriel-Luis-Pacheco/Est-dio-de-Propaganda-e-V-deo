// Cenários de "A confiança do gringo" (28/10). O café é o Café Central do próprio app
// (assets/interiors: fundo + balcão, o mesmo traço vetorial das salas); a padaria brasileira foi
// desenhada aqui na MESMA grade (1536 × 1024, tampo do balcão a 71%, quem atende no centro) para
// os dois lugares rimarem no corte: mesmo enquadramento, papéis trocados.
// Padaria: parede amarela, faixa de azulejo azul, ventilador de teto, janela para uma rua com
// palmeira e casas coloridas, prateleira de pão francês, cardápio iluminado em reais, garrafão de
// café, copo americano, espada-de-são-jorge, estufa de vidro com pão de queijo, coxinha e esfiha.
// SVG de arte não leva <text> (como <img> não carrega as fontes da marca): os textos vão no canvas.

export const ART = { w: 1536, h: 1024, top: 727 };

const tiles = (x0, y0, x1, y1, s, grout) => {
  let o = '';
  for (let x = x0 + s; x < x1; x += s) o += `<rect x="${x - 1}" y="${y0}" width="2" height="${y1 - y0}" fill="${grout}"/>`;
  for (let y = y0 + s; y < y1; y += s) o += `<rect x="${x0}" y="${y - 1}" width="${x1 - x0}" height="2" fill="${grout}"/>`;
  return o;
};
// faixa de azulejo português: losango e quartos de círculo azuis em cada peça
const azulejo = (x0, y0, x1, s) => {
  let o = `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${s}" fill="#F7F4EC"/>`;
  for (let x = x0; x < x1; x += s) {
    const cx = x + s / 2, cy = y0 + s / 2, r = s * 0.3, q = s * 0.24;
    o += `<path d="M${cx} ${cy - r}L${cx + r} ${cy}L${cx} ${cy + r}L${cx - r} ${cy}Z" fill="#2F5DA8"/>`;
    o += `<circle cx="${cx}" cy="${cy}" r="${s * 0.09}" fill="#F7F4EC"/><circle cx="${cx}" cy="${cy}" r="${s * 0.04}" fill="#E2A33B"/>`;
    o += [[x, y0, 0], [x + s, y0, 90], [x + s, y0 + s, 180], [x, y0 + s, 270]].map(([px, py, a]) => `<path transform="translate(${px} ${py}) rotate(${a})" d="M0 0H${q}A${q} ${q} 0 0 1 0 ${q}Z" fill="#3E6FBF"/>`).join('');
    o += `<rect x="${x}" y="${y0}" width="1.6" height="${s}" fill="#D6CDBD"/>`;
  }
  return o + `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="2" fill="#D6CDBD"/><rect x="${x0}" y="${y0 + s - 2}" width="${x1 - x0}" height="2" fill="#D6CDBD"/>`;
};
// pão francês: corpo dourado, pestana clara, sombra embaixo
const roll = (x, y, s = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><ellipse cx="0" cy="3" rx="23" ry="12" fill="#C47E36"/><ellipse cx="0" cy="0" rx="23" ry="13" fill="#E4A452"/><path d="M-13 -2C-4 -7 6 -7 14 -2" stroke="#F7D893" stroke-width="5" stroke-linecap="round" fill="none"/><ellipse cx="-9" cy="-5" rx="6" ry="2.4" fill="#F3C77A" opacity=".8"/></g>`;
const basket = (cx, y, w = 112, n = 4, seed = 0) => {
  let o = '';
  const rolls = [];
  for (let i = 0; i < n; i++) rolls.push(roll(cx - w / 2 + 22 + i * ((w - 44) / Math.max(1, n - 1)), y - 40 - ((i + seed) % 2) * 6, 0.95, ((i * 37 + seed * 11) % 30) - 15));
  rolls.push(roll(cx - 14, y - 52, 0.9, -8), roll(cx + 16, y - 54, 0.9, 10));
  o += rolls.join('');
  o += `<path d="M${cx - w / 2} ${y - 34}H${cx + w / 2}L${cx + w / 2 - 10} ${y}H${cx - w / 2 + 10}Z" fill="#C9934F"/>`;
  for (let k = 1; k < 4; k++) o += `<rect x="${cx - w / 2 + 4 + k * 2}" y="${y - 34 + k * 8.5}" width="${w - 8 - k * 4}" height="2.2" fill="#A97636" opacity=".7"/>`;
  o += `<rect x="${cx - w / 2 - 2}" y="${y - 37}" width="${w + 4}" height="7" rx="3.5" fill="#B9813F"/>`;
  return o;
};
const copo = (x, y, h = 34, coffee = 0) => {
  const w0 = h * 0.62, w1 = h * 0.52;
  let o = '';
  if (coffee) o += `<path d="M${x - w1 * 0.96} ${y - h * coffee}H${x + w1 * 0.96}L${x + w1 * 0.86} ${y - 2}H${x - w1 * 0.86}Z" fill="#B88550"/>`;
  o += `<path d="M${x - w0 / 2 * 1.06} ${y - h}H${x + w0 / 2 * 1.06}L${x + w1 / 2 * 1.04} ${y}H${x - w1 / 2 * 1.04}Z" fill="#E3F2F4" opacity=".55" stroke="#A9C4C9" stroke-width="2"/>`;
  for (let k = -2; k <= 2; k++) o += `<rect x="${x + k * w1 / 5 - 0.7}" y="${y - h * 0.62}" width="1.4" height="${h * 0.6}" fill="#9FBCC2" opacity=".55"/>`;
  return o + `<rect x="${x - w0 / 2 * 1.06}" y="${y - h + 4}" width="${w0 * 1.06}" height="2" fill="#FFFFFF" opacity=".8"/>`;
};

export function padariaBackSVG() {
  const lamp = (x, cable) => `<path d="M${x} 0V${cable}" stroke="#4A4038" stroke-width="3"/><rect x="${x - 7}" y="${cable - 4}" width="14" height="12" rx="3" fill="#5A4E44"/><path d="M${x - 46} ${cable + 40}C${x - 42} ${cable + 12} ${x - 22} ${cable + 6} ${x} ${cable + 6}C${x + 22} ${cable + 6} ${x + 42} ${cable + 12} ${x + 46} ${cable + 40}Z" fill="#FFFFFF"/><path d="M${x - 46} ${cable + 40}C${x - 42} ${cable + 12} ${x - 22} ${cable + 6} ${x} ${cable + 6}C${x - 12} ${cable + 12} ${x - 24} ${cable + 24} ${x - 26} ${cable + 40}Z" fill="#E7E1D5"/><ellipse cx="${x}" cy="${cable + 41}" rx="46" ry="6" fill="#F0EADF"/><ellipse cx="${x}" cy="${cable + 43}" rx="24" ry="5" fill="#FFF3C4"/><circle cx="${x}" cy="${cable + 120}" r="150" fill="url(#pdGlow)"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1536 1024" width="1536" height="1024"><defs>
<linearGradient id="pdWall" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#FCEDB8"/><stop offset="1" stop-color="#F6D98C"/></linearGradient>
<linearGradient id="pdSky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#8FD0EE"/><stop offset=".7" stop-color="#D4EEF0"/><stop offset="1" stop-color="#F3F1DE"/></linearGradient>
<linearGradient id="pdCab" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#2F6E93"/><stop offset="1" stop-color="#245977"/></linearGradient>
<linearGradient id="pdRack" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#6E4A2E"/><stop offset="1" stop-color="#5B3C25"/></linearGradient>
<linearGradient id="pdSteel" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#A9B1B6"/><stop offset=".35" stop-color="#E6EAEC"/><stop offset=".7" stop-color="#C3CACE"/><stop offset="1" stop-color="#959EA4"/></linearGradient>
<radialGradient id="pdGlow"><stop stop-color="#FFE9A6" stop-opacity=".5"/><stop offset=".55" stop-color="#FFE9A6" stop-opacity=".14"/><stop offset="1" stop-color="#FFE9A6" stop-opacity="0"/></radialGradient>
<linearGradient id="pdBeam" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#FFF8DC" stop-opacity=".6"/><stop offset="1" stop-color="#FFF8DC" stop-opacity="0"/></linearGradient>
<clipPath id="pdWin"><rect x="50" y="164" width="236" height="384"/></clipPath>
</defs>
<rect width="1536" height="1024" fill="url(#pdWall)"/>
<rect width="1536" height="18" fill="#EBC877"/><rect y="18" width="1536" height="4" fill="#DDB768" opacity=".7"/>
<rect x="0" y="402" width="1536" height="212" fill="#FAF7F0"/>${tiles(0, 402, 1536, 614, 38, '#E8E0D2')}
${azulejo(0, 350, 1536, 52)}
<g>
<rect x="36" y="150" width="264" height="412" rx="6" fill="#EDE6D6"/>
<rect x="50" y="164" width="236" height="384" fill="url(#pdSky)"/>
<g clip-path="url(#pdWin)">
<circle cx="230" cy="214" r="46" fill="#FFF6D2" opacity=".85"/>
<rect x="44" y="352" width="132" height="210" fill="#F4A79F"/><rect x="44" y="352" width="132" height="12" fill="#E08A82"/>
${[0, 1].map((r) => [0, 1, 2].map((c) => `<rect x="${60 + c * 40}" y="${384 + r * 74}" width="24" height="40" rx="3" fill="#FCEBDD"/><rect x="${58 + c * 40}" y="${424 + r * 74}" width="28" height="5" fill="#D9746C"/>`).join('')).join('')}
<rect x="176" y="318" width="118" height="244" fill="#F6CD58"/><rect x="176" y="318" width="118" height="12" fill="#E2B13E"/>
${[0, 1, 2].map((r) => [0, 1].map((c) => `<rect x="${196 + c * 50}" y="${348 + r * 66}" width="28" height="38" rx="3" fill="#FFF4D8"/><rect x="${193 + c * 50}" y="${348 + r * 66}" width="34" height="5" fill="#3E8E7E"/>`).join('')).join('')}
<path d="M120 562C126 470 140 380 168 300" stroke="#9B6A3E" stroke-width="13" fill="none" stroke-linecap="round"/>
${[[-150, 70], [-110, 92], [-60, 82], [-15, 76], [25, 66], [70, 58], [-190, 54]].map(([a, l], i) => `<path transform="translate(168 300) rotate(${a})" d="M0 0C${l * 0.4} -16 ${l * 0.8} -14 ${l} 6C${l * 0.7} -2 ${l * 0.35} 2 0 0Z" fill="${i % 2 ? '#3D7F4A' : '#4E9A5B'}"/>`).join('')}
</g>
<rect x="164" y="164" width="9" height="384" fill="#EDE6D6"/><rect x="50" y="340" width="236" height="9" fill="#EDE6D6"/>
<rect x="28" y="556" width="280" height="16" rx="4" fill="#E2D8C3"/>
<path d="M50 164L170 164L50 330Z" fill="url(#pdBeam)" opacity=".7"/>
</g>
<path d="M330 0V44" stroke="#5A4A3E" stroke-width="6"/>
<ellipse cx="330" cy="52" rx="22" ry="10" fill="#7A6A5E"/>
<ellipse cx="248" cy="56" rx="78" ry="8" fill="#A97A4E"/><ellipse cx="412" cy="56" rx="78" ry="8" fill="#9C6E44"/><ellipse cx="330" cy="62" rx="16" ry="12" fill="#8A6A4E"/>
<g transform="translate(-48 0)"><circle cx="440" cy="236" r="40" fill="#C0392B"/><circle cx="440" cy="236" r="33" fill="#FFFFFF"/>
${Array.from({ length: 12 }, (_, i) => `<rect x="438.6" y="206" width="2.8" height="${i % 3 ? 5 : 9}" fill="#3A3330" transform="rotate(${i * 30} 440 236)"/>`).join('')}
<rect x="438" y="216" width="4" height="22" rx="2" fill="#2C2522" transform="rotate(-120 440 236)"/><rect x="438.5" y="208" width="3" height="30" rx="1.5" fill="#2C2522" transform="rotate(30 440 236)"/><circle cx="440" cy="236" r="3.5" fill="#C0392B"/></g>
${lamp(532, 150)}${lamp(1478, 150)}
<rect x="596" y="40" width="528" height="114" rx="24" fill="#B8432A"/>
<rect x="600" y="44" width="520" height="104" rx="21" fill="#D8502F"/>
<rect x="610" y="54" width="500" height="84" rx="15" fill="none" stroke="#FBE3B0" stroke-width="3" opacity=".9"/>
<circle cx="664" cy="96" r="22" fill="#F7C04A"/>${Array.from({ length: 8 }, (_, i) => `<rect x="661" y="62" width="6" height="12" rx="3" fill="#F7C04A" transform="rotate(${i * 45} 664 96)"/>`).join('')}<circle cx="664" cy="96" r="13" fill="#FBD56E"/>
<path d="M664 0V40" stroke="#4A4038" stroke-width="3"/><path d="M1056 0V40" stroke="#4A4038" stroke-width="3"/>
<rect x="572" y="228" width="392" height="18" rx="4" fill="#B07A45"/>
<rect x="588" y="246" width="360" height="356" fill="url(#pdRack)"/>
<rect x="572" y="228" width="18" height="380" rx="4" fill="#B07A45"/><rect x="946" y="228" width="18" height="380" rx="4" fill="#A26F3D"/>
<rect x="575" y="232" width="5" height="370" fill="#CB955C" opacity=".6"/>
<rect x="668" y="252" width="200" height="38" rx="8" fill="#FFF4D6"/><rect x="668" y="252" width="200" height="38" rx="8" fill="none" stroke="#8A5A3C" stroke-width="3"/>
<path d="M690 228V252M846 228V252" stroke="#8A5A3C" stroke-width="2.5"/>
${basket(650, 330, 104, 4, 0)}${basket(768, 330, 104, 3, 1)}${basket(886, 330, 104, 4, 2)}
<rect x="588" y="330" width="360" height="13" fill="#C48A4E"/><rect x="588" y="341" width="360" height="5" fill="#9C6A38"/>
<g>
${[612, 668, 724].map((x, i) => `<rect x="${x}" y="${398 - (i % 2) * 6}" width="50" height="42" rx="14" fill="#D9964C"/><rect x="${x + 4}" y="${400 - (i % 2) * 6}" width="42" height="10" rx="5" fill="#ECB672"/>`).join('')}
<path d="M806 440L846 360" stroke="#C88A45" stroke-width="16" stroke-linecap="round"/><path d="M830 440L868 352" stroke="#D69A52" stroke-width="16" stroke-linecap="round"/><path d="M856 440L896 358" stroke="#C88A45" stroke-width="16" stroke-linecap="round"/>
${[[846, 360], [868, 352], [896, 358]].map(([x, y]) => `<path d="M${x - 10} ${y + 22}l8 -6M${x - 6} ${y + 36}l8 -6" stroke="#F2CF8F" stroke-width="3" stroke-linecap="round"/>`).join('')}
<path d="M796 440H912L904 404H804Z" fill="#B9813F"/>
</g>
<rect x="588" y="440" width="360" height="13" fill="#C48A4E"/><rect x="588" y="451" width="360" height="5" fill="#9C6A38"/>
<rect x="600" y="536" width="336" height="12" rx="3" fill="#D5DADC"/>
${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${626 + i * 56}" cy="${514 - (i % 2) * 4}" r="22" fill="#E3A35C"/><circle cx="${626 + i * 56}" cy="${510 - (i % 2) * 4}" r="19" fill="#EDB775"/><ellipse cx="${626 + i * 56}" cy="${520 - (i % 2) * 4}" rx="12" ry="4" fill="#F6E6C8"/>${[[-8, -8], [5, -11], [9, -3], [-3, -2], [-11, 1]].map(([dx, dy]) => `<circle cx="${626 + i * 56 + dx}" cy="${510 - (i % 2) * 4 + dy}" r="2.2" fill="#FFFFFF"/>`).join('')}`).join('')}
<rect x="588" y="548" width="360" height="13" fill="#C48A4E"/><rect x="588" y="559" width="360" height="5" fill="#9C6A38"/>
<rect x="1046" y="114" width="352" height="232" rx="12" fill="#C9CFD3"/>
<rect x="1054" y="122" width="336" height="216" rx="7" fill="#FFFDF6"/>
<rect x="1054" y="122" width="336" height="44" rx="7" fill="#C8432C"/><rect x="1054" y="152" width="336" height="14" fill="#C8432C"/>
<path d="M1100 0V114M1344 0V114" stroke="#4A4038" stroke-width="3"/>
<rect x="0" y="600" width="1536" height="16" fill="#ECE6DA"/><rect x="0" y="612" width="1536" height="4" fill="#D7CFC0"/>
<rect x="0" y="616" width="1536" height="108" fill="url(#pdCab)"/>
${[192, 384, 576, 768, 960, 1152, 1344].map((x) => `<rect x="${x - 2}" y="622" width="4" height="102" fill="#1E4D69" opacity=".8"/>`).join('')}
${[96, 288, 480, 672, 864, 1056, 1248, 1440].map((x) => `<rect x="${x - 18}" y="640" width="36" height="7" rx="3.5" fill="#E2B24A"/>`).join('')}
<g>
<rect x="352" y="590" width="150" height="12" rx="4" fill="#E9E3D6"/><rect x="420" y="560" width="14" height="32" fill="#D9D1C2"/>
<rect x="368" y="514" width="118" height="48" rx="12" fill="#F2A541"/><path d="M368 528C368 512 378 506 390 506H464C476 506 486 512 486 528V532C478 540 472 530 464 538C456 546 450 532 440 540C430 548 424 534 414 542C404 550 398 534 388 542C380 548 374 538 368 536Z" fill="#5A3524"/>
<path d="M346 590V520C346 470 380 450 427 450C474 450 508 470 508 520V590Z" fill="#E3F2F4" opacity=".28" stroke="#BFD3D6" stroke-width="3"/><circle cx="427" cy="446" r="8" fill="#C9CFD3"/>
<path d="M366 540C368 500 384 478 410 468" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity=".5" fill="none"/>
</g>
<g>
<rect x="196" y="566" width="110" height="34" rx="8" fill="#E8E8E4"/><rect x="206" y="574" width="54" height="18" rx="4" fill="#2A3A30"/><rect x="212" y="580" width="30" height="6" rx="2" fill="#7CE0A0"/><rect x="270" y="576" width="26" height="6" rx="3" fill="#C9CFD3"/>
<rect x="186" y="552" width="130" height="12" rx="4" fill="#C9CFD3"/>
</g>
<g>
<path d="M1116 470C1116 456 1124 450 1140 450C1156 450 1164 456 1164 470Z" fill="#B5BDC2"/><circle cx="1140" cy="446" r="6" fill="#8E979D"/>
<rect x="1106" y="470" width="68" height="130" rx="8" fill="url(#pdSteel)"/><rect x="1106" y="488" width="68" height="4" fill="#8E979D" opacity=".6"/>
<rect x="1118" y="516" width="44" height="26" rx="5" fill="#2F6E93"/>
<rect x="1132" y="572" width="16" height="12" rx="3" fill="#6B6F72"/><rect x="1137" y="584" width="6" height="10" fill="#4C5053"/>
<rect x="1100" y="596" width="80" height="6" rx="3" fill="#8E979D"/>
</g>
${copo(1214, 600, 30)}${copo(1214, 572, 30)}${copo(1214, 544, 30)}${copo(1252, 600, 30, 0.6)}${copo(1290, 600, 30, 0.6)}
<g><rect x="1318" y="556" width="30" height="44" rx="6" fill="#E3F2F4" opacity=".5" stroke="#A9C4C9" stroke-width="2"/><rect x="1320" y="576" width="26" height="22" rx="4" fill="#FFFFFF" opacity=".9"/><path d="M1316 556C1316 544 1324 540 1333 540C1342 540 1350 544 1350 556Z" fill="#C9CFD3"/><rect x="1346" y="541" width="12" height="4" rx="2" fill="#AEB6BA"/></g>
<g>
<path d="M1420 600L1428 548H1500L1508 600Z" fill="#C96F3C"/><rect x="1416" y="540" width="96" height="14" rx="5" fill="#D98250"/>
${[[1436, -10, 150], [1450, -4, 196], [1464, 2, 176], [1476, 8, 210], [1490, 14, 160], [1500, 20, 128], [1458, -16, 120]].map(([x, a, h]) => `<path transform="translate(${x} 544) rotate(${a})" d="M-9 0C-11 ${-h * 0.5} -6 ${-h * 0.85} 0 ${-h}C6 ${-h * 0.85} 11 ${-h * 0.5} 9 0Z" fill="#3E7A45"/><path transform="translate(${x} 544) rotate(${a})" d="M-9 0C-11 ${-h * 0.5} -6 ${-h * 0.85} 0 ${-h}C-3 ${-h * 0.82} -6 ${-h * 0.5} -5 0Z" fill="#C9C35A"/><path transform="translate(${x} 544) rotate(${a})" d="M-3 ${-h * 0.2}L3 ${-h * 0.26}M-4 ${-h * 0.45}L3 ${-h * 0.5}M-3 ${-h * 0.7}L2 ${-h * 0.74}" stroke="#2C5A33" stroke-width="2.4" stroke-linecap="round"/>`).join('')}
</g>
</svg>`;
}

// textos da padaria (no canvas, por cima do SVG): letreiro, plaquinha do pão, cardápio em reais
export const PADARIA_TEXTS = [
  { text: 'PADARIA', x: 900, y: 84, font: '700 24px "DM Sans"', color: '#FBE3B0', spacing: 9 },
  { text: 'BOM DIA', x: 900, y: 132, font: '600 54px Fredoka', color: '#FFF6E0', spacing: 2 },
  { text: 'PÃO QUENTINHO', x: 768, y: 278, font: '700 21px "DM Sans"', color: '#8A3B23', spacing: 2 },
  { text: 'CARDÁPIO', x: 1222, y: 154, font: '600 30px Fredoka', color: '#FFFDF6', spacing: 3 },
  ...[['Pão de queijo', '3,50'], ['Café coado', '4,00'], ['Pingado', '5,00'], ['Coxinha', '7,00'], ['Pão na chapa', '6,00']].flatMap(([a, b], i) => [
    { text: a, x: 1074, y: 200 + i * 30, font: '600 23px "DM Sans"', color: '#3B2A20', align: 'left' },
    { text: `R$ ${b}`, x: 1372, y: 200 + i * 30, font: '700 23px "DM Sans"', color: '#C8432C', align: 'right' },
  ]),
  { text: 'CAFÉ', x: 1140, y: 536, font: '700 16px "DM Sans"', color: '#FFFDF6', spacing: 2 },
];

// balcão da frente: tampo de granito, frente de azulejo, rodapé de inox e a estufa de vidro
// (centrada em quem atende: ela aparece através do vidro, acima dos salgados)
export function padariaFrontSVG() {
  const speck = [];
  for (let i = 0; i < 260; i++) { const x = (i * 97.31) % 1536, y = 728 + ((i * 41.7) % 26); speck.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${1 + (i % 3) * 0.6}" fill="${i % 2 ? '#B9AE9F' : '#EFE9E0'}"/>`); }
  const queijo = [];
  for (let r = 0; r < 2; r++) for (let i = 0; i < 5 - r; i++) { const x = 622 + i * 21 + r * 10, y = 700 - r * 15; queijo.push(`<circle cx="${x}" cy="${y + 2}" r="11" fill="#D9963F"/><circle cx="${x}" cy="${y}" r="10.5" fill="#F2C063"/><circle cx="${x - 3}" cy="${y - 4}" r="3.2" fill="#FBE0A0"/>`); }
  const coxinha = [0, 1, 2, 3].map((i) => { const x = 740 + i * 22, y = 708 - (i % 2) * 4; return `<path d="M${x} ${y - 30}C${x + 4} ${y - 18} ${x + 13} ${y - 10} ${x + 12} ${y - 1}C${x + 11} ${y + 7} ${x - 11} ${y + 7} ${x - 12} ${y - 1}C${x - 13} ${y - 10} ${x - 4} ${y - 18} ${x} ${y - 30}Z" fill="#D2832F"/><path d="M${x} ${y - 30}C${x - 2} ${y - 20} ${x - 8} ${y - 12} ${x - 8} ${y - 4}" stroke="#ECAA5A" stroke-width="3" fill="none" stroke-linecap="round"/>`; }).join('');
  const esfiha = [0, 1, 2].map((i) => { const x = 852 + i * 28, y = 712 - (i % 2) * 5; return `<path d="M${x - 15} ${y}L${x} ${y - 26}L${x + 15} ${y}Z" fill="#E7A24D" stroke="#C9842F" stroke-width="2" stroke-linejoin="round"/><circle cx="${x - 3}" cy="${y - 8}" r="3" fill="#C0392B"/><circle cx="${x + 4}" cy="${y - 4}" r="2.4" fill="#C0392B"/>`; }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1536 1024" width="1536" height="1024"><defs>
<linearGradient id="pfTop" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#DCD4C8"/><stop offset="1" stop-color="#C6BCAE"/></linearGradient>
<linearGradient id="pfKick" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#C5CCD0"/><stop offset="1" stop-color="#959EA4"/></linearGradient>
<linearGradient id="pfGlass" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#FFF0C2" stop-opacity=".34"/><stop offset=".45" stop-color="#E4F4F3" stop-opacity=".12"/><stop offset="1" stop-color="#E4F4F3" stop-opacity=".2"/></linearGradient>
</defs>
<rect x="0" y="758" width="1536" height="266" fill="#FAF7F1"/>${tiles(0, 758, 1536, 962, 34, '#E6DED0')}
${azulejo(0, 796, 1536, 48)}
<rect x="0" y="962" width="1536" height="62" fill="url(#pfKick)"/><rect x="0" y="962" width="1536" height="4" fill="#E9EDEF"/><rect x="0" y="996" width="1536" height="28" fill="#7E878C" opacity=".3"/>
<rect x="0" y="722" width="1536" height="36" fill="url(#pfTop)"/>${speck.join('')}<rect x="0" y="722" width="1536" height="5" fill="#F1EBE1"/><rect x="0" y="754" width="1536" height="4" fill="#A79C8D" opacity=".6"/>
<g>
<rect x="580" y="712" width="376" height="12" rx="3" fill="#D3D8DB"/>
${queijo.join('')}${coxinha}${esfiha}
<rect x="596" y="714" width="344" height="6" fill="#B7BEC2"/>
${[[660, '3,50'], [772, '7,00'], [880, '6,00']].map(([x]) => `<rect x="${x - 18}" y="704" width="36" height="17" rx="3" fill="#FFFFFF" stroke="#C8432C" stroke-width="1.5"/>`).join('')}
<path d="M594 722V640Q594 614 620 612H916Q942 614 942 640V722Z" fill="url(#pfGlass)" stroke="#BCD2D3" stroke-width="3"/>
<rect x="604" y="618" width="328" height="7" rx="3.5" fill="#FFF2C2" opacity=".95"/>
<path d="M622 712L690 622M650 712L708 636" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity=".32"/>
<path d="M870 712L924 640" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity=".26"/>
<rect x="586" y="612" width="12" height="112" rx="4" fill="#C9CFD3"/><rect x="938" y="612" width="12" height="112" rx="4" fill="#B3BBC0"/>
</g>
<g>
<rect x="196" y="676" width="66" height="48" rx="6" fill="#C9CFD3"/><rect x="204" y="664" width="50" height="24" rx="3" fill="#FFFFFF"/><rect x="196" y="700" width="66" height="6" fill="#AEB6BA"/>
<path d="M300 724V690C300 670 312 660 330 660C348 660 360 670 360 690V724Z" fill="#E3F2F4" opacity=".4" stroke="#A9C4C9" stroke-width="2.5"/>
${[[312, 712, '#E8505B'], [326, 716, '#F2C063'], [340, 711, '#4FB3A9'], [320, 700, '#8E5BD6'], [336, 698, '#E8505B'], [348, 704, '#F2C063'], [316, 688, '#4FB3A9']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="6" fill="${c}"/>`).join('')}
<rect x="320" y="652" width="20" height="10" rx="3" fill="#C9CFD3"/>
</g>
<g>
<ellipse cx="1130" cy="722" rx="34" ry="6" fill="#E9E3D6"/>${copo(1130, 718, 34, 0.62)}
<g transform="translate(1196 0)"><rect x="-15" y="682" width="30" height="40" rx="6" fill="#E3F2F4" opacity=".5" stroke="#A9C4C9" stroke-width="2"/><rect x="-13" y="700" width="26" height="20" rx="4" fill="#FFFFFF" opacity=".9"/><path d="M-17 682C-17 670 -9 666 0 666C9 666 17 670 17 682Z" fill="#C9CFD3"/></g>
</g>
</svg>`;
}

export const PADARIA_FRONT_TEXTS = [
  { text: 'R$ 3,50', x: 660, y: 717, font: '700 10px "DM Sans"', color: '#C8432C' },
  { text: 'R$ 7,00', x: 772, y: 717, font: '700 10px "DM Sans"', color: '#C8432C' },
  { text: 'R$ 6,00', x: 880, y: 717, font: '700 10px "DM Sans"', color: '#C8432C' },
];

// Uma camada vira bitmap: SVG (texto ou URL) na grade da arte, com faixa de teto em cima e de chão
// embaixo (o 9:16 mostra mais altura que a arte 3:2), textos no canvas e desfoque de profundidade.
export async function layerBitmap({ svg, url, texts = [], blur = 0, scale = 2, top = 0, bottom = 0, ceiling = null, floor = null, cables = [] }) {
  const src = url ?? URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  const img = new Image(); img.src = src; await img.decode();
  if (!url) URL.revokeObjectURL(src);
  const W = ART.w, H = ART.h + top + bottom;
  const c = document.createElement('canvas'); c.width = W * scale; c.height = H * scale;
  const g = c.getContext('2d'); g.scale(scale, scale);
  if (ceiling && top) { g.fillStyle = ceiling; g.fillRect(0, 0, W, top + 2); for (const x of cables) { g.fillStyle = '#3B4F42'; g.fillRect(x - 1.5, 0, 3, top + 2); } }
  if (floor && bottom) floor(g, ART.h + top, W, bottom);
  g.drawImage(img, 0, top, W, ART.h);
  await Promise.all(texts.map((x) => document.fonts.load(x.font)));
  for (const x of texts) {
    g.save(); g.font = x.font; g.fillStyle = x.color; g.textAlign = x.align ?? 'center'; g.textBaseline = 'alphabetic';
    if (x.spacing) g.letterSpacing = `${x.spacing}px`;
    g.fillText(x.text, x.x, x.y + top); g.restore();
  }
  let out = c;
  if (blur) {
    const c2 = document.createElement('canvas'); c2.width = c.width; c2.height = c.height;
    const g2 = c2.getContext('2d'); g2.filter = `blur(${blur * scale}px)`; g2.drawImage(c, 0, 0); out = c2;
  }
  const data = out.toDataURL('image/png');
  c.width = c.height = 1; if (out !== c) out.width = out.height = 1;
  return { data, w: W, h: H, top };
}

// chão por baixo do balcão: tábua corrida (café) e lajota vermelha (padaria)
export const woodFloor = (g, y, w, h) => {
  g.fillStyle = '#8C6440'; g.fillRect(0, y, w, h);
  for (let k = 0; k < h; k += 26) { g.fillStyle = k % 52 ? '#94693F' : '#835C3A'; g.fillRect(0, y + k, w, 24); g.fillStyle = 'rgba(60,38,20,.35)'; g.fillRect(0, y + k + 24, w, 2); }
};
export const lajota = (g, y, w, h) => {
  g.fillStyle = '#B5553A'; g.fillRect(0, y, w, h);
  for (let x = 0; x < w; x += 64) for (let k = 0; k < h; k += 40) {
    g.fillStyle = (x / 64 + k / 40) % 2 ? '#BC5D40' : '#AE4F35'; g.fillRect(x + 1, y + k + 1, 62, 38);
  }
};
