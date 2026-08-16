import { TbTrash, TbPencil } from "react-icons/tb";
import { Button } from "../Button";
import { useProductsStore } from "../../stores/products.store";

interface CategoryProps {
  title: string;
  // icon?: React.ReactNode;
  mode?: "edit" | null;
  id: string;
}
export const CategoryItem = ({
  title,
  mode,
  id,
}: CategoryProps) => {
  const setCategory = useProductsStore((s) => s.setCategory);
  const deleteCategory = useProductsStore((s) => s.deleteCategory);
  const setEditedCategory = useProductsStore((s) => s.setEditedCategory);
  const setModal = useProductsStore((s) => s.setModal);

  const handleDeleteClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    deleteCategory(id);
  };

  const handleEditClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setEditedCategory({ id, name: title });
    setModal("category");
  };

  return (
    <Button
      onClick={() => setCategory(title)}
      classes="btn-md flex z-0 relative items-center p-3 bg-base-100 border border-base-300 rounded-lg shadow-sm hover:bg-base-200"
    >
      <div className=" text-left">
        <p className="text-xs md:text-sm font-medium text-base-content capitalize">
          {title}
        </p>
      </div>
      {mode === "edit" && title !== "all" && (
        <>
          <Button
            onClick={handleEditClick}
            classes="btn btn-xs btn-circle bg-blue-500 hover:bg-blue-600 border-0 text-white absolute -top-2 -left-2 z-50 shadow"
            ariaLabel={`Edit category ${title}`}
          >
            <TbPencil size={10} />
          </Button>
          <Button
            onClick={handleDeleteClick}
            classes="btn btn-xs btn-circle bg-red-500 hover:bg-red-600 border-0 text-white absolute -top-2 -right-2 z-50 shadow"
            ariaLabel={`Delete category ${title}`}
          >
            <TbTrash size={10} />
          </Button>
        </>
      )}
    </Button>
  );
};
