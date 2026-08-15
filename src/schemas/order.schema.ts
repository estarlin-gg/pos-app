import { z } from "zod";
import { productSchema } from "./product.schema";

export const orderSchema = productSchema.extend({
  quantity: z.number().int().positive(),
});

export type Order = z.infer<typeof orderSchema>;
