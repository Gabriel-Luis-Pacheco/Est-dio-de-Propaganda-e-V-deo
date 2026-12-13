import React from "react";
import { CalculateMetadataFunction, Composition } from "remotion";
import { Reel, ReelProps, reelDefaults } from "./Reel";

// Duração, fps e resolução vêm do reel.json (o mesmo que o reel-lint.py valida).
// Uso: npx remotion render src/index.ts Reel out/reel.mp4 --props=../../evals/reels/good-recado-grupo-familia.json
const calculateMetadata: CalculateMetadataFunction<ReelProps> = ({ props }) => {
  const fps = props.fps ?? 30;
  const width = props.frame?.w ?? 1080;
  const height = props.frame?.h ?? 1920;
  return {
    fps,
    width,
    height,
    durationInFrames: Math.max(1, Math.round((props.duration_s ?? 11) * fps)),
  };
};

export const RemotionRoot: React.FC = () => (
  <Composition
    id="Reel"
    component={Reel}
    durationInFrames={Math.round(reelDefaults.duration_s * reelDefaults.fps)}
    fps={reelDefaults.fps}
    width={reelDefaults.frame.w}
    height={reelDefaults.frame.h}
    defaultProps={reelDefaults}
    calculateMetadata={calculateMetadata}
  />
);
