import { Link } from "react-router-dom";
export default function Failure(){
  return <div className="space-y-3">
    <h1 className="text-2xl font-semibold">Paiement échoué ❌</h1>
    <p>Veuillez réessayer avec une autre carte.</p>
    <Link to="/checkout" className="underline">Retour au paiement</Link>
  </div>;
}