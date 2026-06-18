import type { Product } from "../types/product";

type Props = {
  products: Product[];
  remove: (id: number) => void;
};

const fields = ["brand", "price", "color", "memory", "battery", "rating"];

export default function CompareTable({ products, remove }: Props) {
  if (!products.length) return <h2>No products selected</h2>;

  const different = (field: string) => {
    const values = products.map((p) => (p as any)[field]);

    return new Set(values).size > 1;
  };

  return (
    <table>
      <thead>
        <tr>
          <th>Feature</th>

          {products.map((p) => (
            <th key={p.id}>
              {p.name}

              <button onClick={() => remove(p.id)}>X</button>
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {fields.map((field) => (
          <tr className={different(field) ? "highlight" : ""} key={field}>
            <td>{field}</td>

            {products.map((p) => (
              <td key={p.id}>{(p as any)[field]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
