export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="f-col">
          <h4>ShopFront</h4>
          <p>Mini démo React + FakeStoreAPI.</p>
        </div>

        <div className="f-col">
          <h5>Liens</h5>
          <a href="/">Accueil</a>
          <a href="/product/1">Exemple produit</a>
          <a href="https://fakestoreapi.com" target="_blank">API</a>
        </div>

        <div className="f-col">
          <h5>Contact</h5>
          <a href="mailto:hello@example.com">hello@example.com</a>
          <span>+212 6 00 00 00 00</span>
        </div>
      </div>

      <div className="footer-bottom">
        © {year} • ShopFront — Tous droits réservés
      </div>
    </footer>
  );
}
