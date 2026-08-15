import { Timestamp } from "firebase/firestore";
import { z } from "zod";

export const invoiceSchema = z.object({
  id: z.string(),
  createdAt: z.custom<Timestamp>(
    (value) =>
      typeof value === "object" &&
      value !== null &&
      typeof (value as Timestamp).toDate === "function"
  ),
  customer: z.string(),
  pdfUrl: z.string(),
  totalPay: z.number(),
  uid: z.string(),
});

export const createInvoiceSchema = invoiceSchema.omit({ createdAt: true });

export type Invoice = z.infer<typeof invoiceSchema>;
export type CreateInvoiceInput = z.infer<typeof createInvoiceSchema>;
