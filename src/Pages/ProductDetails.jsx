import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
// ton dossier est "Api" (A majuscule) -> respecte la casse :
import { api } from "../Api/client";  // <— ../ (on remonte d’un dossier) + A majuscule

export default function ProductDetails() {
  const { id } = useParams();
  const [p, setP] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    setLoading(true);
    api.get(`/products/${id}`)
      .then((data) => { setP(data); setLoading(false); })
      .catch((e) => { setErr(e?.message || "Erreur"); setLoading(false); });
  }, [id]);

  if (loading) return <p className="page">Chargement…</p>;
  if (err) return <p className="page error">{err}</p>;
  if (!p) return null;

  return (
    <div className="detail">
      <img src={p.image} alt={p.title} className="detail-img" />
      <div>
        <h1 className="detail-title">{p.title}</h1>
        <div className="detail-cat">{p.category}</div>
        <p className="detail-desc">{p.description}</p>
        <div className="detail-price">${p.price}</div>
        <Link to="/" className="link">← Retour à la liste</Link>
      </div>
    </div>
  );
}
