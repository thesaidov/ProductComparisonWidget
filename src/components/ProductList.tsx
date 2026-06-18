import type { Product } from "../types/product";
import ProductCard from "./ProductCard";

type Props = {
  products: Product[];
  selected: Product[];
  add: (p: Product) => void;
};

export default function ProductList({ products, selected, add }: Props) {
  return (
    <div className="products">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          selected={selected.some((x) => x.id === product.id)}
          onAdd={() => add(product)}
        />
      ))}
    </div>
  );
}
