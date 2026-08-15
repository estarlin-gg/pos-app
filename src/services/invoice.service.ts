import {
  collection,
  doc,
  getDocs,
  query,
  setDoc,
  Timestamp,
  where,
} from "firebase/firestore";
import { db } from "../firebase/firebase";
import {
  createInvoiceSchema,
  invoiceSchema,
  type CreateInvoiceInput,
  type Invoice,
} from "../schemas/invoice.schema";

export const invoiceService = {
  async getByUid(uid: string): Promise<Invoice[]> {
    const invoicesCollection = collection(db, "invoices");
    const q = query(invoicesCollection, where("uid", "==", uid));
    const snapshot = await getDocs(q);

    return snapshot.docs.map((doc) =>
      invoiceSchema.parse({ id: doc.id, ...doc.data() })
    );
  },

  async create(data: CreateInvoiceInput): Promise<Invoice> {
    const invoice = createInvoiceSchema.parse(data);
    const createdAt = Timestamp.now();

    await setDoc(doc(db, "invoices", invoice.id), {
      ...invoice,
      createdAt,
    });

    return invoiceSchema.parse({ ...invoice, createdAt });
  },
};
