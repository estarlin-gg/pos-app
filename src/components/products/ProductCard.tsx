import { useState } from "react";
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
  const [count, setCount] = useState(0);
  const data: Product = { id, image, price, name, category };
  const orderExist = orders.find((o) => o.id === id);

  const handleAdd = () => {
    setCount(count + 1);
    addOrder(data, count + 1);
  };

  const handleRemove = () => {
    if (count > 0) {
      setCount(count - 1);
      addOrder(data, count - 1);
    }
  };

  return (
    <div className="flex flex-col border rounded-xl max-h-[350px]  p-2 gap-2 ">
      <figure className="w-full flex justify-center">
        <ProductImage
          src={image}
          alt={name}
          className="w-[95%] min-h-[200px] max-h-[200px] rounded-lg"
        />
      </figure>
      <div className="">
        <h2 className="text-lg font-semibold capitalize">
          <span>{name}</span>
          <span className="text-base-content/50 font-mono">(${price})</span>
        </h2>
      </div>
      <div className="mt-auto flex justify-between items-center gap-4">
        {mode === "menu" ? (
          count <= 0 || !orderExist ? (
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
          <>
            <Button
              text="Edit"
              onClick={() => {
                setEditedProduct(data);
                setModal("product");
              }}
              classes="btn btn-primary w-[40%]"
            />
            <Button
              text="Delete"
              onClick={() => deleteProduct(id, image)}
              classes="btn btn-error w-[40%]"
            />
          </>
        ) : null}
      </div>
    </div>
  );
};
