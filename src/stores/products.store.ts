import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { useAuthStore } from "./auth.store";
import { useUIStore } from "./ui.store";
import { categoryService, productService } from "../services";
import { notify } from "../utils/notify";
import { queryClient, isNetworkError } from "../query/queryClient";
import { queryKeys } from "../query/keys";
import type { Category, Product, ProductFormValues } from "../schemas";

export type ProductModal = "category" | "product" | null;

interface ProductsState {
  products: Product[];
  categories: Category[];
  category: string;
  search: string;
  modal: ProductModal;
  editedProduct: Product | null;
  editedCategory: Category | null;
  file: File | null;
  fetchAll: () => Promise<void>;
  createCategory: (name: string) => Promise<void>;
  updateCategory: (id: string, name: string) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;
  createProduct: (data: ProductFormValues) => Promise<void>;
  editProduct: (data: ProductFormValues, id: string) => Promise<void>;
  deleteProduct: (id: string, imageUrl: string) => Promise<void>;
  setCategory: (category: string) => void;
  setSearch: (search: string) => void;
  setModal: (modal: ProductModal) => void;
  setEditedProduct: (product: Product) => void;
  setEditedCategory: (category: Category | null) => void;
  setFile: (file: File | null) => void;
  closeModal: () => void;
  reset: () => void;
}

const getUid = (): string | undefined => useAuthStore.getState().user?.uid;

const getErrorMessage = (error: unknown): string =>
  (error as Error)?.message || "Something went wrong. Please try again.";

export const useProductsStore = create<ProductsState>()(
  persist(
    (set, get) => ({
      products: [],
      categories: [],
      category: "",
      search: "",
      modal: null,
      editedProduct: null,
      editedCategory: null,
      file: null,

      fetchAll: async () => {
        const uid = getUid();
        if (!uid) return;

        if (!navigator.onLine) {
          console.warn("Offline — serving locally cached data");
          return;
        }

        try {
          const [products, categories] = await Promise.all([
            queryClient.fetchQuery({
              queryKey: queryKeys.products.byUid(uid),
              queryFn: () => productService.getByUid(uid),
            }),
            queryClient.fetchQuery({
              queryKey: queryKeys.categories.byUid(uid),
              queryFn: () => categoryService.getByUid(uid),
            }),
          ]);
          set({ products, categories });
        } catch (error) {
          if (isNetworkError(error)) {
            console.warn("Offline — keeping locally cached data");
          } else {
            console.error(error);
          }
        }
      },

  createCategory: async (name) => {
    const uid = getUid();
    if (!uid) return;

    useUIStore.getState().setLoading(true);

    try {
      const category = await categoryService.create(name, uid);
      set({ categories: [...get().categories, category] });
      queryClient.setQueryData<Category[]>(
        queryKeys.categories.byUid(uid),
        (old) => (old ? [...old, category] : [category])
      );
      get().closeModal();
      notify.success("Category created", "The category was added successfully.");
    } catch (error) {
      console.error(error);
      notify.error("Unable to create category", getErrorMessage(error));
    } finally {
      useUIStore.getState().setLoading(false);
    }
  },

  updateCategory: async (id, name) => {
    const uid = getUid();
    if (!uid) return;

    useUIStore.getState().setLoading(true);

    try {
      const oldCategory = get().categories.find((c) => c.id === id);
      const category = await categoryService.update(id, name, uid);

      const categories = get().categories.map((c) =>
        c.id === id ? category : c
      );
      const products = get().products.map((p) =>
        oldCategory && p.category === oldCategory.name
          ? { ...p, category: category.name }
          : p
      );

      set({ categories, products });

      queryClient.setQueryData<Category[]>(
        queryKeys.categories.byUid(uid),
        (old) => (old ? old.map((c) => (c.id === id ? category : c)) : [category])
      );
      queryClient.setQueryData<Product[]>(
        queryKeys.products.byUid(uid),
        (old) =>
          old
            ? old.map((p) =>
                oldCategory && p.category === oldCategory.name
                  ? { ...p, category: category.name }
                  : p
              )
            : []
      );

      get().closeModal();
      notify.success("Category updated", "The category was updated successfully.");
    } catch (error) {
      console.error(error);
      notify.error("Unable to update category", getErrorMessage(error));
    } finally {
      useUIStore.getState().setLoading(false);
    }
  },

  deleteCategory: async (id) => {
    const uid = getUid();
    if (!uid) return;

    const result = await notify.confirm(
      "Delete category?",
      "This action cannot be undone."
    );

    if (!result.isConfirmed) return;

    useUIStore.getState().setLoading(true);

    try {
      await categoryService.remove(id);
      set({ categories: get().categories.filter((c) => c.id !== id) });
      queryClient.setQueryData<Category[]>(
        queryKeys.categories.byUid(uid),
        (old) => (old ?? []).filter((c) => c.id !== id)
      );
      notify.success("Category deleted");
    } catch (error) {
      console.error(error);
      notify.error("Unable to delete category", getErrorMessage(error));
    } finally {
      useUIStore.getState().setLoading(false);
    }
  },

  createProduct: async (data) => {
    const uid = getUid();
    if (!uid) return;

    const { file } = get();
    useUIStore.getState().setLoading(true);

    try {
      const product = await productService.create(data, uid, file);
      set({
        products: [...get().products, product],
        file: null,
      });
      queryClient.setQueryData<Product[]>(
        queryKeys.products.byUid(uid),
        (old) => (old ? [...old, product] : [product])
      );
      get().closeModal();
      notify.success("Product created", "The product was added successfully.");
    } catch (error) {
      console.error(error);
      notify.error("Unable to create product", getErrorMessage(error));
    } finally {
      useUIStore.getState().setLoading(false);
    }
  },

  editProduct: async (data, id) => {
    const uid = getUid();
    if (!uid) return;

    const { file, products } = get();
    useUIStore.getState().setLoading(true);

    try {
      const product = await productService.update(id, data, uid, file);
      set({
        products: products.map((p) => (p.id === id ? product : p)),
        file: null,
      });
      queryClient.setQueryData<Product[]>(
        queryKeys.products.byUid(uid),
        (old) =>
          old ? old.map((p) => (p.id === id ? product : p)) : [product]
      );
      get().closeModal();
      notify.success("Product updated", "The changes were saved successfully.");
    } catch (error) {
      console.error(error);
      notify.error("Unable to update product", getErrorMessage(error));
    } finally {
      useUIStore.getState().setLoading(false);
    }
  },

  deleteProduct: async (id, imageUrl) => {
    const uid = getUid();
    if (!uid) return;

    const result = await notify.confirm(
      "Delete product?",
      "This action cannot be undone."
    );

    if (!result.isConfirmed) return;

    useUIStore.getState().setLoading(true);

    try {
      await productService.remove(id, imageUrl);
      set({ products: get().products.filter((p) => p.id !== id) });
      queryClient.setQueryData<Product[]>(
        queryKeys.products.byUid(uid),
        (old) => (old ?? []).filter((p) => p.id !== id)
      );
      notify.success("Product deleted");
    } catch (error) {
      console.error(error);
      notify.error("Unable to delete product", getErrorMessage(error));
    } finally {
      useUIStore.getState().setLoading(false);
    }
  },

  setCategory: (category) => set({ category }),
  setSearch: (search) => set({ search }),
  setModal: (modal) => set({ modal }),
  setEditedProduct: (editedProduct) => set({ editedProduct }),
  setEditedCategory: (editedCategory) => set({ editedCategory }),
  setFile: (file) => set({ file }),

  closeModal: () =>
    set({
      modal: null,
      editedProduct: null,
      editedCategory: null,
      file: null,
    }),

  reset: () =>
    set({
      products: [],
      categories: [],
      category: "",
      search: "",
      modal: null,
      editedProduct: null,
      editedCategory: null,
      file: null,
    }),
    }),
    {
      name: "mima-products",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        products: state.products,
        categories: state.categories,
      }),
    }
  )
);
