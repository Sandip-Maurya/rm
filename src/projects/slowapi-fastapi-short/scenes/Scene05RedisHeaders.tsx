import React from "react";
import { HttpInspector } from "../../../practices/practice-56-http-inspector";

export const Scene05RedisHeaders: React.FC = () => {
  return (
    <HttpInspector
      badge="REDIS + HEADERS"
      title="Distributed & Standard"
      method="POST"
      path="/ai-chat"
      statusCode={429}
      statusText="Too Many Requests"
      headers={[
        { key: "storage_uri", value: "redis://prod:6379" },
        { key: "X-RateLimit-Remaining", value: "0", highlight: true },
        { key: "Retry-After", value: "42", highlight: true },
      ]}
      bodyJson={'{\n  "error": "Rate limit exceeded"\n}'}
    />
  );
};
