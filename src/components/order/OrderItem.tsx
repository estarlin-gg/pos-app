import { FaRegTrashAlt } from "react-icons/fa";
import { Button } from "../Button";
import { useOrdersStore } from "../../stores/orders.store";
import { ProductImage } from "../products/ProductImage";

interface CartItemProps {
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
  id: string;
}

export const OrderItem = ({
  name,
  price,
  quantity,
  imageUrl,
  id,
}: CartItemProps) => {
  const deleteOrderItem = useOrdersStore((s) => s.deleteOrderItem);

  return (
    <div className="flex border items-center justify-between p-3 bg-base-100 rounded-lg shadow">
      <div className="flex items-center space-x-4">
        <ProductImage
          src={imageUrl}
          alt={name}
          className="w-[68px] h-[68px] rounded-md aspect-square"
        />
        <div className="max-w-[180px]">
          <h4 className="font-medium text-ellipsis overflow-hidden whitespace-nowrap text-base-content capitalize ">
            {name}
          </h4>
          <p className="text-sm text-base-content/60">
            ${price.toFixed(2)} x {quantity}
          </p>
        </div>
      </div>
      <Button
        onClick={() => {
          deleteOrderItem(id);
        }}
        classes="p-2 text-base-content/40 hover:text-base-content/70"
      >
        <FaRegTrashAlt color="red" className="w-5 h-5" />
      </Button>
    </div>
  );
};
