import { TbCategory, TbTrash, TbPencil } from "react-icons/tb";
import { useProductsStore } from "../stores/products.store";
import { Button } from "./Button";
import type { Category } from "../schemas";

interface FilterCategoryProps {
  classes?: string;
  mode?: "edit" | "menu" | null;
}

export const FilterCategory = ({ classes, mode }: FilterCategoryProps) => {
  const categories = useProductsStore((s) => s.categories);
  const setCategory = useProductsStore((s) => s.setCategory);
  const products = useProductsStore((s) => s.products);
  const deleteCategory = useProductsStore((s) => s.deleteCategory);
  const setEditedCategory = useProductsStore((s) => s.setEditedCategory);
  const setModal = useProductsStore((s) => s.setModal);

  const handleDeleteCategory = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>,
    categoryId: string
  ) => {
    event.stopPropagation();
    deleteCategory(categoryId);
  };

  const handleEditCategory = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>,
    category: Category
  ) => {
    event.stopPropagation();
    setEditedCategory(category);
    setModal("category");
  };

  return (
    <div className={`dropdown ${classes}`}>
      <div tabIndex={0} className="btn m-1 flex justify-between items-center">
        <TbCategory size={25} />
      </div>
      <ul
        tabIndex={0}
        className="flex flex-col gap-2 dropdown-content bg-base-100 rounded-box z-[1] w-52 p-2 shadow"
      >
        <li
          onClick={() => setCategory("all")}
          className="w-full capitalize flex cursor-pointer justify-between items-center p-2 rounded-lg hover:bg-base-300"
        >
          <span>All</span>
        </li>
        {categories.map((c) => (
          <li
            key={c.name}
            className="w-full capitalize flex justify-between items-center p-1 rounded-lg hover:bg-base-300 cursor-pointer"
            onClick={() => setCategory(c.name)}
          >
            <span>
              {c.name}
              <span className="bg-blue-400 px-1 text-sm rounded ml-2">
                {
                  products.filter((product) => product.category === c.name)
                    .length
                }
              </span>
            </span>

            {mode === "edit" && (
              <div className="flex gap-1 items-center">
                <Button
                  classes="btn btn-xs btn-circle bg-blue-500 hover:bg-blue-600 border-0 text-white"
                  onClick={(event) => handleEditCategory(event, c)}
                  ariaLabel={`Edit category ${c.name}`}
                >
                  <TbPencil size={12} />
                </Button>
                <Button
                  classes="btn btn-xs btn-circle bg-red-500 hover:bg-red-600 border-0 text-white"
                  onClick={(event) => handleDeleteCategory(event, c.id)}
                  ariaLabel={`Delete category ${c.name}`}
                >
                  <TbTrash size={12} />
                </Button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};
