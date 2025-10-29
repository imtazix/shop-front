export async function simulateStripeCharge({ amount, cardPan }) {
  await new Promise(r => setTimeout(r, 600));
  const okPan = (import.meta.env.VITE_CHECKOUT_SUCCESS_PAN || "4242");
  const koPan = (import.meta.env.VITE_CHECKOUT_FAIL_PAN || "0002");
  const prob = Number(import.meta.env.VITE_PAYMENT_RANDOM_SUCCESS || 0.8);
  const end = String(cardPan || "").slice(-4);
  if (end === okPan) return { ok: true, chargeId: crypto.randomUUID() };
  if (end === koPan) return { ok: false, error: "Insufficient funds" };
  return (Math.random() < prob)
    ? { ok: true, chargeId: crypto.randomUUID() }
    : { ok: false, error: "Payment failed" };
}
