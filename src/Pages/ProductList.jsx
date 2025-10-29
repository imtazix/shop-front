// src/Pages/ProductList.jsx (ou src/pages/ProductList.jsx)
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
// ⬇️ choisis la bonne casse selon ton dossier
import { api } from "../Api/client"; // ou: "../api/client"

const fmt = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export default function ProductList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    const ctrl = new AbortController();
    setLoading(true);
    setErr(null);

    (async () => {
      try {
        const data = await api.get("/products", { signal: ctrl.signal });
        setItems(Array.isArray(data) ? data : []);
      } catch (e) {
        if (e.name !== "CanceledError" && e.name !== "AbortError") {
          setErr(e?.message || "Erreur de chargement");
        }
      } finally {
        setLoading(false);
      }
    })();

    return () => ctrl.abort();
  }, []);

  if (loading) {
    // skeleton très simple
    return (
      <div className="grid">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="card" style={{ height: 230, opacity: 0.6, background: "#eee" }} />
        ))}
      </div>
    );
  }

  if (err) return <p className="page error">{err}</p>;
  if (!items.length) return <p className="page">Aucun produit trouvé.</p>;

  return (
    <div className="grid">
      {items.map((p) => (
        <article key={p.id} className="card">
          <img
            src={p.image}
            alt={p.title}
            className="img"
            onError={(e) => { e.currentTarget.src = "https://via.placeholder.com/300x300?text=No+Image"; }}
          />
          <h3 className="title">{p.title}</h3>
          <div className="price">{fmt.format(p.price)}</div>
          <Link to={`/product/${p.id}`} className="link">Voir détails →</Link>
        </article>
      ))}
    </div>
  );
}
