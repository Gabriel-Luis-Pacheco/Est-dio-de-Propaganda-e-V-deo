// Flags do Chromium para capturar quadros COMPLETOS e repetíveis. Render, provas (determinismo,
// emenda, diagnóstico) e folhas de contato usam as mesmas, para a prova valer para o render.
export const CAPTURE_ARGS = [
  '--disable-gpu', '--force-color-profile=srgb', '--disable-lcd-text', '--font-render-hinting=none',
  // NÃO usar --run-all-compositor-stages-before-draw: com ela o iframe do palco chega um quadro
  // atrasado em relação ao documento do filme (testado em 21/10 com verify-determinism)
  // imagens decodificadas no próprio quadro (sem "checker imaging" assíncrono)
  '--disable-checker-imaging',
  '--disable-threaded-animation', '--disable-threaded-scrolling',
  '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows',
];
// Captura de aquecimento antes de cada quadro de verdade (ver render.mjs): força o compositor a
// produzir um quadro e a terminar máscaras/blocos pendentes. Mínima e descartada.
export const WARMUP = { format: 'jpeg', quality: 1, clip: { x: 0, y: 0, width: 8, height: 8, scale: 1 } };
