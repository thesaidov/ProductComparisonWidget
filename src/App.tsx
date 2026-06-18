import { products } from "./data/products";
import type { Product } from "./types/product";
import { useLocalStorage } from "./hooks/useLocalStorage";

import ProductList from "./components/ProductList";
import CompareTable from "./components/CompareTable";

export default function App() {
  const [compare, setCompare] = useLocalStorage<Product[]>("comparison", []);

  const add = (product: Product) => {
    if (compare.length >= 3) return;

    if (compare.find((p) => p.id === product.id)) return;

    setCompare([...compare, product]);
  };

  const remove = (id: number) => {
    setCompare(compare.filter((p) => p.id !== id));
  };

  return (
    <div className="container">
      <h1>Product Comparison</h1>

      <ProductList products={products} selected={compare} add={add} />

      <h2>Comparison</h2>

      <CompareTable products={compare} remove={remove} />
    </div>
  );
}
