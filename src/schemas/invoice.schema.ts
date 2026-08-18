import { Timestamp } from "firebase/firestore";
import { z } from "zod";

const invoiceItemSchema = z.object({
  name: z.string(),
  price: z.number(),
  quantity: z.number(),
});

export const invoiceSchema = z.object({
  id: z.string(),
  createdAt: z.custom<Timestamp>(
    (value) =>
      typeof value === "object" &&
      value !== null &&
      typeof (value as Timestamp).toDate === "function"
  ),
  customer: z.string(),
  pdfUrl: z.string().optional().default(""),
  totalPay: z.number(),
  uid: z.string(),
  subtotal: z.number().optional().default(0),
  tax: z.number().optional().default(0),
  items: z.array(invoiceItemSchema).optional().default([]),
  synced: z.boolean().optional().default(false),
});

export const createInvoiceSchema = invoiceSchema.omit({
  createdAt: true,
  synced: true,
});

export type InvoiceItem = z.infer<typeof invoiceItemSchema>;
export type Invoice = z.infer<typeof invoiceSchema>;
export type CreateInvoiceInput = z.infer<typeof createInvoiceSchema>;
