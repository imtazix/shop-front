import { create } from "zustand";

export const useCart = create((set, get) => ({
  items: JSON.parse(localStorage.getItem("cart-v1") || "[]"),
  persist() { localStorage.setItem("cart-v1", JSON.stringify(get().items)); },
  add: (p) => {
    const items = [...get().items];
    const i = items.findIndex(it => it.id === p.id);
    if (i >= 0) items[i] = { ...items[i], qty: Math.min(99, items[i].qty + 1) };
    else items.push({ ...p, qty: 1 });
    set({ items }); get().persist();
  },
  setQty: (id, qty) => { 
    const items = get().items.map(it => it.id===id ? { ...it, qty: Math.max(1, Math.min(99, qty|0)) } : it);
    set({ items }); get().persist();
  },
  remove: (id) => { set({ items: get().items.filter(it => it.id !== id) }); get().persist(); },
  clear: () => { set({ items: [] }); get().persist(); },
  total: () => get().items.reduce((s, it) => s + it.price * it.qty, 0),
}));
