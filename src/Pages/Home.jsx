import Hero from "../components/Hero";
import ProductGrid from "../components/ProductGrid";
import { useEffect, useState } from "react";
import { listProducts } from "../api/products";

export default function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    listProducts().then(d => {
      setItems(d.slice(0, 8)); // trending = 8 produits
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  return (
    <>
      <Hero />
      <section id="trending" className="mt-10">
        <div className="flex items-end justify-between mb-4">
          <h2 className="text-xl md:text-2xl font-semibold tracking-tight">Tendances</h2>
          <a href="/catalog" className="text-sm underline">Voir tout</a>
        </div>
        <ProductGrid items={items} loading={loading} />
      </section>
    </>
  );
}
