export interface RateGateProps {
  title?: string;
  limit?: number;
  windowLabel?: string;
  clientLabel?: string;
  gateLabel?: string;
  targetLabel?: string;
  blockedStatus?: string;
  retryAfter?: string;
  shieldAppearFrame?: number;
}
