"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Check, ChevronDown, Menu, Search, ShieldCheck, ShoppingBag, Sparkles, X } from "lucide-react";

type Product = { id: number; name: string; category: string; description: string; price: string; tag: string; tone: string };

const products: Product[] = [
  { id: 1, name: "Digital Access", category: "Digital", description: "Placeholder listing — supplier and product details will be added after authorization.", price: "—", tag: "COMING SOON", tone: "violet" },
  { id: 2, name: "Premium Bundle", category: "Bundles", description: "Placeholder listing — no product is currently available for purchase.", price: "—", tag: "COMING SOON", tone: "blue" },
  { id: 3, name: "Member Upgrade", category: "Memberships", description: "Placeholder listing — availability depends on approved reseller inventory.", price: "—", tag: "COMING SOON", tone: "pink" }
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cart, setCart] = useState<number[]>([]);
  const filtered = useMemo(() => products.filter(p =>
    (category === "All" || p.category === category) &&
    (p.name + " " + p.description).toLowerCase().includes(query.toLowerCase())
  ), [query, category]);
  const categories = ["All", "Digital", "Bundles", "Memberships"];

  return (
    <main>
      <div className="announcement"><Sparkles size={13}/> VANTA IS GETTING READY — PRODUCT LAUNCH COMING SOON</div>
      <header className="nav wrap">
        <a className="logo" href="#"><span className="logo-mark">V</span>VANTA<span className="dot">.</span></a>
        <nav className={mobileOpen ? "nav-links open" : "nav-links"}>
          <a href="#shop" onClick={() => setMobileOpen(false)}>Shop</a>
          <a href="#about" onClick={() => setMobileOpen(false)}>About</a>
          <a href="#support" onClick={() => setMobileOpen(false)}>Support</a>
        </nav>
        <div className="nav-actions">
          <button className="icon-button cart-button" aria-label="Open cart" onClick={() => setCartOpen(true)}><ShoppingBag size={18}/><span>Cart</span><b>{cart.length}</b></button>
          <button className="icon-button mobile-toggle" aria-label="Toggle menu" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse"/> THE NEXT DROP IS IN THE WORKS</div>
          <h1>YOUR DIGITAL<br/><span>UPGRADE.</span></h1>
          <p className="hero-text">A cleaner way to discover digital products. VANTA is being prepared for launch — stay close for the first drop.</p>
          <div className="hero-actions"><a className="primary-button" href="#shop">Explore the shop <ArrowUpRight size={17}/></a><a className="text-link" href="#about">Learn about VANTA <ChevronDown size={15}/></a></div>
          <div className="trust-row"><span><ShieldCheck size={15}/> Secure-first setup</span><span><Check size={15}/> Clear product details</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract purple VANTA artwork">
          <div className="orb orb-one"/><div className="orb orb-two"/><div className="orb orb-three"/>
          <div className="art-grid"/>
          <div className="art-card"><span className="art-kicker">VANTA / 001</span><div className="art-v">V</div><div className="art-bottom"><span>BUILT FOR WHAT'S NEXT</span><span>2026</span></div></div>
          <div className="floating-chip"><span className="chip-dot"/> LAUNCH PREVIEW</div>
        </div>
      </section>

      <section id="shop" className="shop-section">
        <div className="wrap">
          <div className="section-heading"><div><div className="eyebrow">THE COLLECTION</div><h2>Explore the <span>shop.</span></h2></div><div className="section-note">A preview of the storefront. Listings are not for sale yet.</div></div>
          <div className="shop-tools">
            <div className="filters">{categories.map(c => <button key={c} onClick={() => setCategory(c)} className={category === c ? "filter active" : "filter"}>{c}</button>)}</div>
            <label className="search"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products"/></label>
          </div>
          <div className="product-grid">
            {filtered.map(p => <article className="product-card" key={p.id}>
              <div className={"product-art " + p.tone}><span className="product-tag">{p.tag}</span><div className="product-symbol">{p.id === 1 ? "V" : p.id === 2 ? "✳" : "＋"}</div><span className="art-index">VANTA / 0{p.id}</span></div>
              <div className="product-info"><div><span className="category-label">{p.category}</span><h3>{p.name}</h3></div><span className="price">{p.price}</span></div>
              <p className="product-description">{p.description}</p>
              <button className="disabled-button" disabled title="Purchases are disabled until reseller authorization and product supply are confirmed">Coming soon <ArrowUpRight size={15}/></button>
            </article>)}
            {filtered.length === 0 && <div className="empty">No matching products. Try another search.</div>}
          </div>
        </div>
      </section>

      <section id="about" className="about wrap">
        <div className="about-icon"><ShieldCheck size={25}/></div>
        <div><div className="eyebrow">BUILT WITH CLARITY</div><h2>Good products.<br/><span>No guesswork.</span></h2></div>
        <p>VANTA is a new independent storefront. We’ll publish accurate product descriptions, transparent pricing, and support details once our supplier relationship and reseller permissions are confirmed.</p>
      </section>

      <section className="status-band"><div className="wrap status-inner"><div><span className="status-dot"/> STOREFRONT STATUS</div><strong>PRE-LAUNCH <span>·</span> PURCHASES DISABLED</strong><a href="#support">Questions? Contact us <ArrowUpRight size={15}/></a></div></section>

      <footer id="support" className="footer wrap"><a className="logo" href="#"><span className="logo-mark">V</span>VANTA<span className="dot">.</span></a><p>Independent digital marketplace. Not affiliated with Klar.gg unless and until formally authorized.</p><div className="footer-bottom"><span>© 2026 VANTA. All rights reserved.</span><span>Support: add your business email before launch</span></div></footer>

      {cartOpen && <div className="drawer-backdrop" onClick={() => setCartOpen(false)}><aside className="cart-drawer" onClick={e => e.stopPropagation()}><div className="drawer-head"><h2>Your cart</h2><button className="icon-button" onClick={() => setCartOpen(false)} aria-label="Close cart"><X/></button></div><div className="cart-empty"><ShoppingBag size={30}/><h3>Your cart is empty</h3><p>Purchases are disabled while VANTA is in pre-launch setup.</p><button className="primary-button" onClick={() => setCartOpen(false)}>Back to shop</button></div></aside></div>}
    </main>
  );
}
