import { IoAdd } from "react-icons/io5";
import { Button } from "../Button";
import { IoIosRemove } from "react-icons/io";

interface Props {
  count: number;
  handleAdd: () => void;
  handleRemove: () => void;
}

export const ProductCounter = ({ count, handleAdd, handleRemove }: Props) => {
  return (
    <div className="flex gap-2 items-center bg-base-200 rounded-full p-1 justify-evenly w-full">
      <Button
        text=""
        onClick={handleRemove}
        classes="btn btn-circle text-lg bg-base-100 "
      >
        <IoIosRemove className="text-base-content" />
      </Button>
      <span className="text-xl font-mono">{count}</span>

      <Button
        text=""
        onClick={handleAdd}
        classes="btn btn-circle text-lg bg-base-100 "
      >
        <IoAdd className="text-base-content" />
      </Button>
    </div>
  );
};
