export interface HttpHeaderRow {
  key: string;
  value: string;
  highlight?: boolean;
}

export interface HttpInspectorProps {
  title?: string;
  badge?: string;
  method?: string;
  path?: string;
  statusCode?: number;
  statusText?: string;
  headers?: HttpHeaderRow[];
  bodyJson?: string;
}
