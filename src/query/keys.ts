export const queryKeys = {
  products: {
    all: ["products"] as const,
    byUid: (uid: string) => ["products", uid] as const,
  },
  categories: {
    all: ["categories"] as const,
    byUid: (uid: string) => ["categories", uid] as const,
  },
  invoices: {
    all: ["invoices"] as const,
    byUid: (uid: string) => ["invoices", uid] as const,
  },
};
