import { useCart } from "../store/cartStore";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { simulateStripeCharge } from "../payments/simulate";

export default function Checkout() {
  const { items, total, clear } = useCart();
  const nav = useNavigate();
  const [form, setForm] = useState({ name:"", email:"", address:"", card:"" });
  const [loading, setLoading] = useState(false);
  const disabled = !items.length || !form.name || !form.email || !form.address || !form.card;

  const submit = async () => {
    setLoading(true);
    const res = await simulateStripeCharge({ amount: total(), cardPan: form.card });
    setLoading(false);
    if (res.ok) { clear(); nav(`/success?orderId=${res.chargeId}`); }
    else { nav(`/failure`); }
  };

  if (!items.length) return <div>Panier vide.</div>;

  return (
    <div className="max-w-xl space-y-3">
      <h1 className="text-2xl font-semibold">Paiement (simulation)</h1>
      <input className="border rounded px-3 py-2 w-full" placeholder="Nom complet"
             value={form.name} onChange={e=>setForm({...form, name:e.target.value})}/>
      <input className="border rounded px-3 py-2 w-full" placeholder="Email"
             value={form.email} onChange={e=>setForm({...form, email:e.target.value})}/>
      <input className="border rounded px-3 py-2 w-full" placeholder="Adresse"
             value={form.address} onChange={e=>setForm({...form, address:e.target.value})}/>
      <input className="border rounded px-3 py-2 w-full" placeholder="Numéro de carte (…4242 succès, …0002 échec)"
             value={form.card} onChange={e=>setForm({...form, card:e.target.value})}/>
      <button disabled={disabled||loading}
              onClick={submit}
              className="bg-black text-white rounded px-4 py-2 disabled:opacity-50">
        {loading ? "Traitement…" : "Payer (simuler)"}
      </button>
    </div>
  );
}
