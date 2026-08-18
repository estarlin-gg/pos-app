import { useOrdersStore } from "../../stores/orders.store";
import { Button } from "../Button";
import { Input } from "../form/Input";
import { OrderItem } from "./OrderItem";
import { pdf } from "@react-pdf/renderer";
import { InvoicePDF } from "../InvoicePDF";
import { uid } from "uid";
import { useEffect, useState } from "react";
import { CgClose } from "react-icons/cg";
import { FiTrash2 } from "react-icons/fi";
import type { InvoiceItem } from "../../schemas";

interface OrderListProps {
  classes: string;
  handleOpenOrder: () => void;
}

export const OrderList = ({ classes, handleOpenOrder }: OrderListProps) => {
  const [randomID, setRandomID] = useState("");
  const orders = useOrdersStore((s) => s.orders);
  const customer = useOrdersStore((s) => s.customer);
  const setCustomer = useOrdersStore((s) => s.setCustomer);
  const submitInvoice = useOrdersStore((s) => s.submitInvoice);
  const clearOrders = useOrdersStore((s) => s.clearOrders);

  useEffect(() => {
    setRandomID(uid());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orders.length === 0]);

  const subtotal = orders.map((o) => o.price * o.quantity);
  const totalPay = subtotal.reduce((acc, subtotal) => acc + subtotal, 0);
  const tax = totalPay * 0.1;
  const payWithTax = parseFloat((totalPay + tax).toFixed(2));

  const handlePay = async () => {
    if (orders.length <= 0) return;

    const items: InvoiceItem[] = orders.map((o) => ({
      name: o.name,
      price: o.price,
      quantity: o.quantity,
    }));

    try {
      const pdfBlob = await pdf(
        <InvoicePDF
          customer={customer}
          orders={orders}
          totalPay={totalPay}
          tax={tax}
          payWithTax={payWithTax}
          invoiceID={randomID}
        />
      ).toBlob();

      if (pdfBlob) {
        const url = URL.createObjectURL(pdfBlob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `invoice-${randomID}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      }

      submitInvoice(randomID, items, payWithTax, totalPay, tax);
    } catch (error) {
      console.error("Error generating PDF:", error);
    }
  };

  const handleClear = () => {
    if (orders.length <= 0) return;
    clearOrders();
    setRandomID(uid());
  };

  return (
    <div
      className={`${classes} relative z-50 h-full bg-base-100 border-l p-4 flex flex-col`}
    >
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Order Detail</h2>
        <div className="flex items-center gap-1">
          {orders.length > 0 && (
            <Button
              classes="btn btn-sm btn-ghost text-error"
              onClick={handleClear}
              ariaLabel="Clear order"
            >
              <FiTrash2 size={18} />
            </Button>
          )}
          <Button
            classes="btn btn-sm btn-circle btn-ghost z-50 lg:hidden "
            onClick={handleOpenOrder}
          >
            <CgClose size={30} />
          </Button>
        </div>
      </div>
      <div className="w-full shadow p-4 rounded-lg flex flex-col gap-3 mt-4">
        <div className="">
          <span className="text-base-content/50">
            Customer name:{" "}
            <span className="capitalize text-base-content font-medium">
              {customer}
            </span>
          </span>
        </div>
        <Input
          onChange={(e) => setCustomer(e.target.value)}
          type="text"
          classes="border-2 border-base-300 input-sm"
        />
      </div>
      <div className="divider m-2"></div>
      <div className="overflow-auto no-scrollbar flex flex-col gap-2 flex-1 min-h-0 pb-2">
        {orders.length > 0 ? (
          orders.map((o) => (
            <OrderItem
              key={o.id}
              id={o.id}
              name={o.name}
              price={o.price}
              quantity={o.quantity}
              imageUrl={o.image}
            />
          ))
        ) : (
          <p className="text-center mt-4">There are no products in the order.</p>
        )}
      </div>
      <div className="space-y-1 border-t pt-3 mt-3">
        <h4 className="flex justify-between text-sm font-medium capitalize text-base-content ">
          <span className="text-base-content/60 ">Subtotal</span>
          <span className="font-mono">${totalPay.toFixed(2)}</span>
        </h4>
        <h4 className="flex justify-between text-sm font-medium capitalize text-base-content ">
          <span className="text-base-content/60 ">Tax 10%</span>
          <span className="font-mono">${tax.toFixed(2)}</span>
        </h4>
        <div className="divider"></div>
        <div className="space-y-2 pb-1">
          <h2 className="text-lg font-bold capitalize flex justify-between items-center">
            <span>Pay</span>
            <span className="font-mono">{payWithTax.toFixed(2)}</span>
          </h2>

          <Button
            classes="w-full btn btn-primary"
            text={`Pay $${payWithTax.toFixed(2)}`}
            onClick={handlePay}
            disabled={orders.length <= 0 ? true : false}
          />
        </div>
      </div>
    </div>
  );
};
