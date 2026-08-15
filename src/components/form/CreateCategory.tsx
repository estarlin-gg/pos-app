import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "../Button";
import { Input } from "./Input";
import { Modal } from "../Modal";
import { useProductsStore } from "../../stores/products.store";
import {
  categoryFormSchema,
  type CategoryFormValues,
} from "../../schemas/category.schema";

export const CreateCategory = () => {
  const editedCategory = useProductsStore((s) => s.editedCategory);
  const createCategory = useProductsStore((s) => s.createCategory);
  const updateCategory = useProductsStore((s) => s.updateCategory);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CategoryFormValues>({
    resolver: zodResolver(categoryFormSchema),
    defaultValues: editedCategory
      ? { name: editedCategory.name }
      : { name: "" },
  });

  const onSubmit = (data: CategoryFormValues) => {
    if (editedCategory?.id) {
      updateCategory(editedCategory.id, data.name);
    } else {
      createCategory(data.name);
    }
  };

  return (
    <Modal title={editedCategory?.id ? "Edit Category" : "Create Category"}>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
        <div className="space-y-4">
          <label htmlFor="" className="block">
            Category Name:
          </label>
          <Input
            {...register("name")}
            type="text"
            classes="input-bordered border-2  w-full outline-2"
          />
          {errors.name && (
            <span className="text-red-500 text-sm">{errors.name.message}</span>
          )}
        </div>
        <div className="">
          <Button
            classes="btn btn-primary w-full "
            text={editedCategory?.id ? "Save" : "Create"}
          />
        </div>
      </form>
    </Modal>
  );
};
