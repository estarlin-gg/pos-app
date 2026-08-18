import { Button } from "../Button";
import { IoAdd } from "react-icons/io5";
import type { Product } from "../../schemas/product.schema";
import { useOrdersStore } from "../../stores/orders.store";
import { ProductCounter } from "./ProductCounter";
import { useProductsStore } from "../../stores/products.store";
import { ProductImage } from "./ProductImage";

interface Props {
  id: string;
  image: string;
  price: number;
  name: string;
  category: string;
  mode: string;
}

export const ProductCard = ({
  id,
  image,
  price,
  name,
  category,
  mode,
}: Props) => {
  const orders = useOrdersStore((s) => s.orders);
  const addOrder = useOrdersStore((s) => s.addOrder);
  const deleteProduct = useProductsStore((s) => s.deleteProduct);
  const setEditedProduct = useProductsStore((s) => s.setEditedProduct);
  const setModal = useProductsStore((s) => s.setModal);

  const orderItem = orders.find((o) => o.id === id);
  const count = orderItem?.quantity ?? 0;

  const data: Product = { id, image, price, name, category };

  const handleAdd = () => {
    addOrder(data, count + 1);
  };

  const handleRemove = () => {
    if (count > 0) {
      addOrder(data, count - 1);
    }
  };

  return (
    <div className="flex flex-col border rounded-xl p-3 gap-3 h-full">
      <figure className="w-full flex justify-center items-center">
        <ProductImage
          src={image}
          alt={name}
          className="w-full h-[180px] object-cover rounded-lg"
        />
      </figure>
      <div className="flex-1 flex items-center">
        <h2 className="text-base font-semibold capitalize truncate w-full">
          <span>{name}</span>
          <span className="text-base-content/50 font-mono ml-1">
            (${price})
          </span>
        </h2>
      </div>
      <div className="mt-auto">
        {mode === "menu" ? (
          count <= 0 ? (
            <Button
              onClick={handleAdd}
              classes="btn btn-primary text-lg rounded-2xl w-full"
              text="Choose"
            >
              <IoAdd size={23} />
            </Button>
          ) : (
            <ProductCounter
              count={count}
              handleAdd={handleAdd}
              handleRemove={handleRemove}
            />
          )
        ) : mode === "edit" ? (
          <div className="flex gap-2 w-full">
            <Button
              text="Edit"
              onClick={() => {
                setEditedProduct(data);
                setModal("product");
              }}
              classes="btn btn-primary flex-1"
            />
            <Button
              text="Delete"
              onClick={() => deleteProduct(id, image)}
              classes="btn btn-error flex-1"
            />
          </div>
        ) : null}
      </div>
    </div>
  );
};
