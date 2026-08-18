import { z } from "zod";

export const productSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Product name is required").max(100),
  price: z.number().nonnegative("Price cannot be negative"),
  image: z.string().default(""),
  uid: z.string().optional(),
  category: z.string(),
});

export const productFormSchema = z.object({
  name: z.string().min(1, "Product name is required").max(100),
  price: z.coerce.number().nonnegative("Price cannot be negative"),
  category: z.string().min(1, "Please select a category"),
});

export type Product = z.infer<typeof productSchema>;
export type ProductFormValues = z.infer<typeof productFormSchema>;
export type ProductFormInput = z.input<typeof productFormSchema>;
