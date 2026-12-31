export interface PythonOriginStoryProps {
  enableAudio?: boolean;
}

export interface SfxCue {
  from: number;
  src: string;
  durationInFrames: number;
  volume?: number;
}
