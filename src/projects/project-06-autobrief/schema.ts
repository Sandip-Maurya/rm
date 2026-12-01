import { z } from "zod";

export const AutoBriefSchema = z.object({
  companyName: z.string().min(1),
  periodLabel: z.string().min(1),
  brandColor: z.string().min(4),
  headlineMetric: z.object({
    label: z.string().min(1),
    value: z.number(),
    suffix: z.string(),
  }),
  trendPoints: z.array(z.number()).min(4).max(12),
  trendLabels: z.array(z.string()).optional(),
  highlights: z.array(z.string()).min(2).max(5),
  enableAudio: z.boolean().optional(),
});

export type AutoBriefProps = z.infer<typeof AutoBriefSchema>;

export const DEFAULT_AUTOBRIEF_PROPS: AutoBriefProps = {
  companyName: "Acme Cloud",
  periodLabel: "Q4 EXECUTIVE BRIEF",
  brandColor: "#38BDF8",
  headlineMetric: {
    label: "Net Revenue Retention",
    value: 128,
    suffix: "%",
  },
  trendPoints: [84, 92, 98, 108, 118, 128],
  trendLabels: ["Q3'25", "Q4'25", "Q1'26", "Q2'26", "Q3'26", "Q4'26"],
  highlights: [
    "Enterprise deals up +42% YoY",
    "Gross churn at record low 1.4%",
    "Global expansion on track across 3 regions",
  ],
  enableAudio: true,
};
