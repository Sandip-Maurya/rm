export interface SqliteOriginStoryProps {
  enableAudio?: boolean;
}

export interface SfxCue {
  from: number;
  src: string;
  durationInFrames: number;
  volume?: number;
}
