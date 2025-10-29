import { useSearchParams, Link } from "react-router-dom";
export default function Success(){
  const [sp]=useSearchParams();
  return <div className="space-y-3">
    <h1 className="text-2xl font-semibold">Paiement réussi 🎉</h1>
    <p>OrderId: {sp.get("orderId")}</p>
    <Link to="/catalog" className="underline">Continuer vos achats</Link>
  </div>;
}