import { Input } from "./Input";
import { Button } from "../Button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useProductsStore } from "../../stores/products.store";
import { Modal } from "../Modal";
import {
  productFormSchema,
  type ProductFormInput,
  type ProductFormValues,
} from "../../schemas/product.schema";

const MAX_NAME_LENGTH = 100;

export const FormProduct = () => {
  const editedProduct = useProductsStore((s) => s.editedProduct);
  const categories = useProductsStore((s) => s.categories);
  const setFile = useProductsStore((s) => s.setFile);
  const closeModal = useProductsStore((s) => s.closeModal);
  const createProduct = useProductsStore((s) => s.createProduct);
  const editProduct = useProductsStore((s) => s.editProduct);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ProductFormInput, unknown, ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues: editedProduct
      ? {
          name: editedProduct.name,
          price: editedProduct.price,
          category: editedProduct.category,
        }
      : { name: "", price: 0, category: "" },
  });

  const nameValue = watch("name") ?? "";

  const onSubmit = (data: ProductFormValues) => {
    if (editedProduct?.id) {
      editProduct(data, editedProduct.id);
    } else {
      createProduct(data);
    }
  };

  return (
    <Modal title={editedProduct?.id ? "Edit Product" : "Create Product"}>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
        <div className="space-y-4">
          <label htmlFor="name" className="block">
            Product Name:
          </label>
          <Input
            id="name"
            {...register("name")}
            type="text"
            classes="input-bordered border-2 w-full outline-2"
            maxLength={MAX_NAME_LENGTH}
          />
          {errors.name && (
            <span className="text-red-500 text-sm">{errors.name.message}</span>
          )}
          <span className="text-xs text-base-content/50">
            {nameValue.length}/{MAX_NAME_LENGTH}
          </span>
        </div>

        <div className="space-y-4">
          <label htmlFor="price" className="block">
            Product Price:
          </label>
          <Input
            id="price"
            {...register("price")}
            type="number"
            classes="input-bordered border-2 w-full outline-2"
          />
          {errors.price && (
            <span className="text-red-500 text-sm">{errors.price.message}</span>
          )}
        </div>

        <div className="space-y-4">
          <label htmlFor="category" className="block">
            Category:
          </label>
          <select
            className="select select-bordered border-2 w-full capitalize"
            {...register("category")}
          >
            <option value="" disabled>
              Select a category
            </option>
            {categories.map((c) => (
              <option value={c.name} key={c.id} className="capitalize">
                {c.name}
              </option>
            ))}
          </select>
          {errors.category && (
            <span className="text-red-500 text-sm">
              {errors.category.message}
            </span>
          )}
        </div>

        <div className="space-y-4">
          <label htmlFor="image" className="block">
            Image:
          </label>
          <input
            id="image"
            type="file"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="file-input file-input-bordered w-full border-2"
          />
        </div>

        <div className="flex gap-4 items-center">
          <Button
            classes="btn btn-primary"
            text={editedProduct?.id ? "Save" : "Create"}
          />
          <Button classes="btn btn-error" text="Cancel" onClick={closeModal} />
        </div>
      </form>
    </Modal>
  );
};
