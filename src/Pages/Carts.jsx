import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CartsApi } from "../Api/carts.api"; // ou "../api/carts.api"

export default function Carts() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setErr(null);

    CartsApi.list()
      .then((data) => { if (alive) setRows(data); })
      .catch((e) => { if (alive) setErr(e?.message || "Erreur"); })
      .finally(() => { if (alive) setLoading(false); });

    return () => { alive = false; };
  }, []);

  if (loading) return <p className="page">Chargement…</p>;
  if (err) return <p className="page error">{err}</p>;

  return (
    <div className="page">
      <h2>Liste des paniers</h2>
      {!rows.length ? <p>Aucun panier.</p> : (
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%", borderCollapse:"collapse"}}>
            <thead>
              <tr>
                <th style={th}>ID</th>
                <th style={th}>User</th>
                <th style={th}>Date</th>
                <th style={th}>Produits (count)</th>
                <th style={th}></th>
              </tr>
            </thead>
            <tbody>
              {rows.map(c => (
                <tr key={c.id} style={{borderTop:"1px solid #eee"}}>
                  <td style={td}>{c.id}</td>
                  <td style={td}>{c.userId}</td>
                  <td style={td}>{new Date(c.date).toLocaleDateString()}</td>
                  <td style={td}>{c.products?.reduce((s,p)=>s+p.quantity,0) ?? 0}</td>
                  <td style={td}><Link to={`/carts/${c.id}`} className="link">Voir</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const th = { textAlign:"left", padding:"8px 10px", background:"#fafafa", borderBottom:"1px solid #eee" };
const td = { padding:"8px 10px" };
