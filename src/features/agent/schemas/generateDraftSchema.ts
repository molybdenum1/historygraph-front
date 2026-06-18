import { z } from "zod";

export const generateDraftSchema = z.object({
  topic: z.string().trim().min(3, "Enter at least 3 characters").max(200),
});

export type GenerateDraftFormValues = z.infer<typeof generateDraftSchema>;
