import { useMemo } from "react";
import { useProductsStore } from "../../stores/products.store";
import { ProductCard } from "./ProductCard";

interface ProductsListProps {
  mode: "menu" | "edit";
  classes?: string;
}

export function ProductsList({ mode, classes }: ProductsListProps) {
  const products = useProductsStore((s) => s.products);
  const category = useProductsStore((s) => s.category);
  const search = useProductsStore((s) => s.search);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    if (category && category !== "all") {
      filtered = filtered.filter((p) => p.category === category);
    }

    if (search) {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    return filtered;
  }, [products, category, search]);

  return (
    <div
      className={`grid overflow-y-auto no-scrollbar pb-6 overflow-x-hidden max-h-[calc(100vh-170px)] lg:max-h-[calc(100vh-100px)]  ${classes}`}
    >
      {filteredProducts.map((product) => (
        <ProductCard
          key={product.id}
          category={product.category}
          image={product.image}
          price={product.price}
          name={product.name}
          id={product.id}
          mode={mode}
        />
      ))}
    </div>
  );
}
