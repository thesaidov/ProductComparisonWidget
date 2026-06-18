import type { Product } from "../types/product";

type Props = {
  product: Product;
  selected: boolean;
  onAdd: () => void;
};

export default function ProductCard({ product, selected, onAdd }: Props) {
  return (
    <div className="card">
      <h3>{product.name}</h3>

      <p>{product.brand}</p>

      <p>${product.price}</p>

      <button disabled={selected} onClick={onAdd}>
        {selected ? "Added" : "Compare"}
      </button>
    </div>
  );
}
