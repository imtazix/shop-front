import { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { CartsApi } from "../Api/carts.api";  // ou "../api/carts.api"
import { api } from "../Api/client";          // ou "../api/client"

const fmt = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export default function CartDetails() {
  const { id } = useParams();
  const [cart, setCart] = useState(null);
  const [pmap, setPmap] = useState({}); // productId -> product data
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      setErr(null);
      try {
        const c = await CartsApi.get(id);
        if (!alive) return;
        setCart(c);

        // Résoudre les produits
        const ids = Array.from(new Set(c?.products?.map(p => p.productId) || []));
        if (ids.length) {
          const results = await Promise.allSettled(ids.map(pid => api.get(`/products/${pid}`)));
          if (!alive) return;
          const map = {};
          results.forEach((r, idx) => {
            const pid = ids[idx];
            if (r.status === "fulfilled") map[pid] = r.value;
          });
          setPmap(map);
        } else {
          setPmap({});
        }
      } catch (e) {
        if (!alive) return;
        setErr(e?.message || "Erreur");
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => { alive = false; };
  }, [id]);

  const total = useMemo(() => {
    if (!cart) return 0;
    return cart.products?.reduce((sum, line) => {
      const prod = pmap[line.productId];
      const price = prod?.price ?? 0;
      return sum + price * line.quantity;
    }, 0) ?? 0;
  }, [cart, pmap]);

  if (loading) return <p className="page">Chargement…</p>;
  if (err) return <p className="page error">{err}</p>;
  if (!cart) return <p className="page">Panier introuvable.</p>;

  return (
    <div className="page">
      <h2>Panier #{cart.id}</h2>
      <p style={{color:"#6b7280"}}>Utilisateur: {cart.userId} • Date: {new Date(cart.date).toLocaleString()}</p>

      <div style={{overflowX:"auto", marginTop:12}}>
        <table style={{width:"100%", borderCollapse:"collapse"}}>
          <thead>
            <tr>
              <th style={th}>Produit</th>
              <th style={th}>Prix</th>
              <th style={th}>Qté</th>
              <th style={th}>Sous-total</th>
            </tr>
          </thead>
          <tbody>
            {cart.products?.map((line, i) => {
              const prod = pmap[line.productId];
              const price = prod?.price ?? 0;
              const subtotal = price * line.quantity;
              return (
                <tr key={i} style={{borderTop:"1px solid #eee"}}>
                  <td style={td}>
                    <div style={{display:"flex", gap:10, alignItems:"center"}}>
                      <img
                        src={prod?.image || "https://via.placeholder.com/60?text=No+Image"}
                        alt={prod?.title || `#${line.productId}`}
                        style={{width:50, height:50, objectFit:"contain", background:"#fff", border:"1px solid #eee", borderRadius:8}}
                      />
                      <div>
                        <div style={{fontWeight:600}}>{prod?.title || `Produit #${line.productId}`}</div>
                        <div style={{color:"#6b7280", fontSize:12}}>{prod?.category || "-"}</div>
                      </div>
                    </div>
                  </td>
                  <td style={td}>{fmt.format(price)}</td>
                  <td style={td}>{line.quantity}</td>
                  <td style={td}>{fmt.format(subtotal)}</td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr>
              <td style={td} colSpan={3}><b>Total</b></td>
              <td style={td}><b>{fmt.format(total)}</b></td>
            </tr>
          </tfoot>
        </table>
      </div>

      <div style={{marginTop:16}}>
        <Link to="/carts" className="link">← Retour aux paniers</Link>
      </div>
    </div>
  );
}

const th = { textAlign:"left", padding:"8px 10px", background:"#fafafa", borderBottom:"1px solid #eee" };
const td = { padding:"8px 10px" };
