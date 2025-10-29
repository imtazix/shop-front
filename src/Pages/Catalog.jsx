import { useEffect, useState } from "react";
import { listProducts, listCategories } from "../api/products";
import CategoryPills from "../components/CategoryPills";
import ProductGrid from "../components/ProductGrid";
import { DUMMY_PRODUCTS } from "../utils/dummy"; // voir section C

export default function Catalog() {
  const [cats, setCats] = useState([]);
  const [cat, setCat] = useState("");
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    listCategories()
      .then(setCats)
      .catch(() => setCats([])); // pas bloquant
  }, []);

  const load = () => {
    setLoading(true);
    setErr("");
    listProducts(cat || undefined)
      .then(setItems)
      .catch(() => {
        setErr("Impossible de charger le catalogue (500).");
        setItems(DUMMY_PRODUCTS); // fallback local
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [cat]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Catalogue</h1>
        {err && (
          <div className="text-sm text-red-600">
            {err} <button className="underline" onClick={load}>Réessayer</button>
          </div>
        )}
      </div>

      <CategoryPills categories={cats} active={cat} onChange={setCat} />
      <ProductGrid items={items} loading={loading} />
    </div>
  );
}
