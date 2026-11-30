import { z } from "zod";

export const detectionSchema = z.object({
  aulaId: z.string(),
  peopleCount: z.number().int().min(0),
  confidence: z.number().min(0).max(1),
  occupied: z.boolean(),
  source: z.string().default("yolo"),
  frameId: z.string().optional(),
  timestamp: z.string().datetime().optional()
});

export type Detection = z.infer<typeof detectionSchema>;
