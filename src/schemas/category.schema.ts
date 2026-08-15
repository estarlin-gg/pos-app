import { z } from "zod";

export const categorySchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Category name is required").max(12),
  uid: z.string().optional(),
});

export const categoryFormSchema = z.object({
  name: z.string().min(1, "Category name is required").max(12),
});

export type Category = z.infer<typeof categorySchema>;
export type CategoryFormValues = z.infer<typeof categoryFormSchema>;
