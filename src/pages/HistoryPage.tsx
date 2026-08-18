import { useEffect, useMemo, useState } from "react";
import { BsEye } from "react-icons/bs";
import { FaDollarSign, FaFileInvoice, FaSearch } from "react-icons/fa";
import { useOrdersStore } from "../stores/orders.store";
import { pdf } from "@react-pdf/renderer";
import { InvoicePDF } from "../components/InvoicePDF";
import type { Invoice } from "../schemas";

const generatePdfBlob = async (invoice: Invoice) => {
  const items = (invoice.items ?? []).map((i) => ({
    ...i,
    id: i.name,
    price: i.price,
    category: "",
    image: "",
  }));

  const subtotal = invoice.subtotal ?? invoice.totalPay / 1.1;
  const tax = invoice.tax ?? invoice.totalPay - subtotal;

  return pdf(
    <InvoicePDF
      customer={invoice.customer}
      orders={items as never[]}
      totalPay={subtotal}
      tax={tax}
      payWithTax={invoice.totalPay}
      invoiceID={invoice.id}
    />
  ).toBlob();
};

const viewInvoice = async (invoice: Invoice) => {
  const blob = await generatePdfBlob(invoice);
  const url = URL.createObjectURL(blob);
  window.open(url, "_blank");
};

const downloadInvoice = async (invoice: Invoice) => {
  const blob = await generatePdfBlob(invoice);
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `invoice-${invoice.id}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const HistoryPage = () => {
  const invoices = useOrdersStore((s) => s.invoices);
  const syncPendingInvoices = useOrdersStore((s) => s.syncPendingInvoices);
  const [search, setSearch] = useState("");

  useEffect(() => {
    syncPendingInvoices();
  }, [syncPendingInvoices]);

  const filtered = useMemo(() => {
    const term = search.toLowerCase();
    return invoices.filter(
      (i) =>
        i.customer.toLowerCase().includes(term) ||
        i.id.toLowerCase().includes(term) ||
        i.totalPay.toString().includes(term)
    );
  }, [invoices, search]);

  const totalSales = invoices.reduce((acc, i) => acc + i.totalPay, 0);

  return (
    <div className="h-full overflow-y-auto no-scrollbar">
      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-base-content">
              Invoice History
            </h1>
            <p className="text-sm text-base-content/60 mt-0.5">
              {invoices.length} invoice{invoices.length !== 1 ? "s" : ""} total
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40 text-sm" />
            <input
              type="text"
              placeholder="Search invoices..."
              className="input input-bordered w-full pl-9 text-sm bg-base-100"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="card bg-base-100 border border-base-200 shadow-sm">
            <div className="card-body p-4 flex-row items-center gap-4">
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                <FaDollarSign size={22} />
              </div>
              <div>
                <p className="text-xs font-medium text-base-content/60 uppercase">
                  Total Sales
                </p>
                <p className="text-xl font-bold text-base-content font-mono">
                  ${totalSales.toFixed(2)}
                </p>
              </div>
            </div>
          </div>
          <div className="card bg-base-100 border border-base-200 shadow-sm">
            <div className="card-body p-4 flex-row items-center gap-4">
              <div className="p-3 rounded-xl bg-secondary/10 text-secondary">
                <FaFileInvoice size={22} />
              </div>
              <div>
                <p className="text-xs font-medium text-base-content/60 uppercase">
                  Invoices
                </p>
                <p className="text-xl font-bold text-base-content font-mono">
                  {invoices.length}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="card bg-base-100 border border-base-200 shadow-sm">
              <div className="card-body items-center text-center py-12">
                <p className="text-base-content/50 text-lg">
                  {invoices.length === 0
                    ? "No invoices yet"
                    : "No invoices match your search"}
                </p>
              </div>
            </div>
          ) : (
            filtered
              .slice()
              .sort(
                (a, b) =>
                  b.createdAt.toDate().getTime() -
                  a.createdAt.toDate().getTime()
              )
              .map((invoice) => (
                <div
                  key={invoice.id}
                  className="card bg-base-100 border border-base-200 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="card-body p-4 sm:p-5">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-0 justify-between">
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-base-content truncate">
                            {invoice.customer}
                          </h3>
                          <span className="badge badge-ghost badge-sm text-xs font-mono shrink-0">
                            {invoice.id.slice(0, 8)}
                          </span>
                        </div>
                        <p className="text-sm text-base-content/60">
                          {invoice.createdAt
                            ? invoice.createdAt.toDate().toLocaleDateString(
                                undefined,
                                {
                                  weekday: "short",
                                  year: "numeric",
                                  month: "short",
                                  day: "numeric",
                                }
                              ) +
                              " at " +
                              invoice.createdAt
                                .toDate()
                                .toLocaleTimeString([], {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })
                            : "N/A"}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 sm:ml-6">
                        <span className="text-lg font-bold font-mono text-primary whitespace-nowrap">
                          ${invoice.totalPay.toFixed(2)}
                        </span>
                        <button
                          onClick={() => viewInvoice(invoice)}
                          className="btn btn-sm btn-ghost text-primary hover:bg-primary/10"
                          aria-label={`View invoice ${invoice.id}`}
                        >
                          <BsEye className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => downloadInvoice(invoice)}
                          className="btn btn-sm btn-primary"
                          aria-label={`Download invoice ${invoice.id}`}
                        >
                          Download
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
          )}
        </div>
      </div>
    </div>
  );
};
