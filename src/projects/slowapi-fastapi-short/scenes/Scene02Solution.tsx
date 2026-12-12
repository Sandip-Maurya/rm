import React from "react";
import { RateGate } from "../../../practices/practice-54-rate-gate";

export const Scene02Solution: React.FC = () => {
  return (
    <RateGate
      title="Enter: SlowAPI"
      limit={5}
      windowLabel="5 / min"
      clientLabel="Bot / Flood"
      gateLabel="SlowAPI Shield"
      targetLabel="FastAPI Server"
      blockedStatus="429 Too Many Requests"
      retryAfter="Retry-After: 42s"
      shieldAppearFrame={130}
    />
  );
};
