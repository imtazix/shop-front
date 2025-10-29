export default function CatalogControls({ q, setQ, sort, setSort }) {
  return (
    <div className="controls">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Rechercher un produit…"
      />
      <select value={sort} onChange={(e) => setSort(e.target.value)}>
        <option value="relevance">Pertinence</option>
        <option value="price-asc">Prix ↑</option>
        <option value="price-desc">Prix ↓</option>
      </select>
    </div>
  );
}
