import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import fixture from "../../../evals/reels/good-recado-grupo-familia.json";

// Forma mínima do reel.json que este template usa. Campos extras são ignorados.
export type OnScreen = { text: string; y: number };
export type Beat = {
  id: string;
  start: number;
  end: number;
  kind?: string;
  vo?: string;
  on_screen?: OnScreen[];
};
export type ReelProps = {
  id: string;
  duration_s: number;
  fps: number;
  frame: { w: number; h: number };
  beats: Beat[];
  // Nome de arquivo dentro de public/ (ex.: "voz-cena1.wav"). Sem ele, o vídeo sai mudo e o reel-qa aponta.
  audio?: string;
};

export const reelDefaults = fixture as unknown as ReelProps;

const FADE_S = 0.12;

// Placeholder de cena: fundo sólido e texto no tempo do beat. O elenco, o rig e a
// voz continuam vindo do reelkit (conhecimento/reelkit); aqui fica a camada de
// tempo, texto e legenda, para variantes programáticas.
const BeatLayer: React.FC<{ beat: Beat; duration: number }> = ({ beat, duration }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const t = frame / fps;
  const fadeIn = interpolate(t, [0, FADE_S], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(t, [duration - FADE_S, duration], [1, 0], { extrapolateLeft: "clamp" });
  const opacity = Math.min(fadeIn, fadeOut);
  // Deriva lenta de câmera: evita quadro congelado (o reel-qa acusa imagem parada fora de reação).
  // Reações podem ficar quase paradas (hold); o resto recebe um pulso de câmera mais visível.
  const drift = beat.kind === "reaction" ? 1.02 : 1.1;
  const scale = interpolate(t, [0, duration], [1, drift], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ opacity, transform: `scale(${scale})` }}>
      {(beat.on_screen ?? []).map((o, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: o.y,
            left: 60,
            width: width - 120,
            textAlign: "center",
            fontFamily: "Arial, Helvetica, sans-serif",
            fontWeight: 800,
            fontSize: 72,
            lineHeight: 1.1,
            color: "#fff",
            textShadow: "0 4px 16px rgba(0,0,0,0.5)",
          }}
        >
          {o.text}
        </div>
      ))}
      {beat.vo ? (
        <div
          style={{
            position: "absolute",
            bottom: 260,
            left: 80,
            width: width - 160,
            textAlign: "center",
            fontFamily: "Arial, Helvetica, sans-serif",
            fontSize: 52,
            color: "#f4f1e8",
            background: "rgba(0,0,0,0.45)",
            borderRadius: 16,
            padding: "18px 24px",
          }}
        >
          {beat.vo}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

export const Reel: React.FC<ReelProps> = (props) => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const t = frame / fps;
  // Fundo com luz que se move devagar: fundo chapado não tem movimento e o reel-qa
  // (corretamente) o acusa como quadro congelado.
  const lx = 50 + 18 * Math.sin(t * 1.3);
  const ly = 40 + 12 * Math.cos(t * 0.9);
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at ${lx}% ${ly}%, #2f5c3f 0%, #16301f 62%)`,
      }}
    >
      {props.audio ? <Audio src={staticFile(props.audio)} /> : null}
      {props.beats.map((beat) => {
        const from = Math.round(beat.start * fps);
        const durationInFrames = Math.max(1, Math.round((beat.end - beat.start) * fps));
        return (
          <Sequence key={beat.id} from={from} durationInFrames={durationInFrames}>
            <BeatLayer beat={beat} duration={beat.end - beat.start} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
