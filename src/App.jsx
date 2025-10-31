import React, { useEffect, useMemo, useState } from "react";

// --- Produits : Jeans Homme --------------------------------------------------
const ALL_PRODUCTS = [
  {
    id: "j1",
    title: "Jeans Slim Indigo",
    price: 79,
    category: "Hommes",
    sizes: ["28", "30", "32", "34", "36"],
    fit: "Slim",
    color: "Indigo",
    isNew: true,
    onSale: false,
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "j2",
    title: "Jeans Regular Noir",
    price: 75,
    category: "Hommes",
    sizes: ["28", "30", "32", "34", "36"],
    fit: "Regular",
    color: "Noir",
    isNew: false,
    onSale: true,
    image: "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "j3",
    title: "Jeans Tapered Stretch Indigo",
    price: 82,
    category: "Hommes",
    sizes: ["28", "30", "32", "34", "36"],
    fit: "Tapered",
    color: "Indigo",
    isNew: false,
    onSale: false,
    image: "https://images.unsplash.com/photo-1495121605193-b116b5b09a0d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "j4",
    title: "Jeans Relaxed Bleu Moyen",
    price: 72,
    category: "Hommes",
    sizes: ["28", "30", "32", "34", "36"],
    fit: "Relaxed",
    color: "Bleu moyen",
    isNew: false,
    onSale: false,
    image: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?q=80&w=1200&auto=format&fit=crop",
  },
];

const CATEGORIES = ["Tous", "Hommes", "Nouveautés", "Soldes"];
const FITS = ["Tous", "Slim", "Regular", "Tapered", "Relaxed"];
const COLORS = ["Toutes", "Indigo", "Noir", "Bleu moyen"];
const SIZES = ["Toutes", "28", "30", "32", "34", "36"];

// --- Helpers ----------------------------------------------------------------
function classNames(...s) { return s.filter(Boolean).join(" "); }

function useCart() {
  const [items, setItems] = useState([]);
  function add(product, size) {
    setItems((cur) => {
      const idx = cur.findIndex((i) => i.id === product.id && i.size === size);
      if (idx > -1) {
        const copy = [...cur];
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + 1 };
        return copy;
      }
      return [...cur, { id: product.id, title: product.title, price: product.price, image: product.image, size, qty: 1 }];
    });
  }
  function remove(id, size) { setItems((cur) => cur.filter((i) => !(i.id === id && i.size === size))); }
  function setQty(id, size, qty) { setItems((cur) => cur.map((i) => (i.id === id && i.size === size ? { ...i, qty } : i))); }
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  return { items, add, remove, setQty, total };
}

// --- Simple Carousel ---------------------------------------------------------
function Carousel({ images = [] }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (!images.length) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % images.length), 4000);
    return () => clearInterval(id);
  }, [images.length]);
  return (
    <div className="relative w-full h-72 sm:h-96 rounded-3xl overflow-hidden">
      {images.map((src, i) => (
        <img
          key={src}
          src={src}
          alt="Hero"
          className={classNames(
            "absolute inset-0 w-full h-full object-cover transition-opacity duration-700",
            i === index ? "opacity-100" : "opacity-0"
          )}
        />
      ))}
      <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
        {images.map((_, i) => (
          <button key={i} onClick={() => setIndex(i)} className={classNames("w-2 h-2 rounded-full", i === index ? "bg-black/80" : "bg-white/60 border border-black/20")}/>
        ))}
      </div>
    </div>
  );
}

// --- App principale ----------------------------------------------------------
export default function App() {
  const [category, setCategory] = useState("Tous");
  const [query, setQuery] = useState("");
  const [dark, setDark] = useState(false);
  const [selected, setSelected] = useState(null);
  const [fit, setFit] = useState("Tous");
  const [color, setColor] = useState("Toutes");
  const [size, setSize] = useState("Toutes");
  const cart = useCart();

  const products = useMemo(() => {
    let list = ALL_PRODUCTS;
    if (category === "Nouveautés") list = list.filter((p) => p.isNew);
    if (category === "Soldes") list = list.filter((p) => p.onSale);
    if (category !== "Tous" && category !== "Nouveautés" && category !== "Soldes") {
      list = list.filter((p) => p.category === category);
    }
    if (fit !== "Tous") list = list.filter((p) => p.fit === fit);
    if (color !== "Toutes") list = list.filter((p) => p.color === color);
    if (size !== "Toutes") list = list.filter((p) => p.sizes.includes(size));
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((p) => p.title.toLowerCase().includes(q));
    }
    return list;
  }, [category, query, fit, color, size]);

  const current = ALL_PRODUCTS.find((p) => p.id === selected);

  function resetFilters() { setFit("Tous"); setColor("Toutes"); setSize("Toutes"); setQuery(""); setCategory("Tous"); }

  return (
    <div className={classNames(dark ? "dark" : "", "min-h-screen bg-white dark:bg-neutral-950")}>      
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 dark:bg-neutral-950/70 border-b border-neutral-200 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-4">
          <button className="px-3 py-1 rounded-full border text-sm border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800" onClick={() => setDark((d) => !d)}>
            {dark ? "Mode clair" : "Mode sombre"}
          </button>
          <nav className="flex-1">
            <ul className="flex flex-wrap gap-2 sm:gap-3">
              {CATEGORIES.map((c) => (
                <li key={c}>
                  <button onClick={() => setCategory(c)} className={classNames("px-3 py-1 rounded-full text-sm border",
                    category === c ? "bg-black text-white border-black dark:bg-white dark:text-black dark:border-white" : "border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800")}>{c}</button>
                </li>
              ))}
            </ul>
          </nav>
          <CartButton count={cart.items.reduce((n, i) => n + i.qty, 0)} onClick={() => document.getElementById("cart-panel").showModal()} />
        </div>
      </header>

      {/* Hero avec carrousel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight">Jeans Homme — Coupe Parfaite</h1>
            <p className="mt-3 text-neutral-600 dark:text-neutral-300 max-w-prose">Une collection dédiée aux hommes : jeans bien coupés, confortables et durables, pensés pour s’adapter à tous les styles.</p>
            <div className="mt-4 flex gap-3">
              <a href="#catalogue" className="px-4 py-2 rounded-xl bg-black text-white dark:bg-white dark:text-black">Découvrir</a>
              <button onClick={resetFilters} className="px-4 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700">Réinitialiser</button>
            </div>
          </div>
          <Carousel images={[
            "https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=1600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1495121605193-b116b5b09a0d?q=80&w=1600&auto=format&fit=crop",
          ]} />
        </div>
      </section>

      {/* Barre de recherche + filtres */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid md:grid-cols-5 gap-3 items-center">
          <input className="md:col-span-2 px-4 py-2 rounded-2xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 outline-none" placeholder="Rechercher un jean…" value={query} onChange={(e) => setQuery(e.target.value)} />
          <select className="px-4 py-2 rounded-2xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900" value={fit} onChange={(e) => setFit(e.target.value)}>
            {FITS.map((f) => (<option key={f} value={f}>{f === "Tous" ? "Coupe (toutes)" : f}</option>))}
          </select>
          <select className="px-4 py-2 rounded-2xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900" value={color} onChange={(e) => setColor(e.target.value)}>
            {COLORS.map((c) => (<option key={c} value={c}>{c === "Toutes" ? "Couleur (toutes)" : c}</option>))}
          </select>
          <select className="px-4 py-2 rounded-2xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900" value={size} onChange={(e) => setSize(e.target.value)}>
            {SIZES.map((s) => (<option key={s} value={s}>{s === "Toutes" ? "Taille (toutes)" : s}</option>))}
          </select>
        </div>
        <div className="mt-2 text-sm text-neutral-500">{products.length} résultat{products.length > 1 ? 's' : ''}</div>
      </section>

      {/* Catalogue */}
      <section id="catalogue" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 mb-24">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((p) => (
            <article key={p.id} className="group border border-neutral-200 dark:border-neutral-800 rounded-3xl overflow-hidden">
              <div className="relative">
                {p.isNew && <span className="absolute left-2 top-2 text-xs px-2 py-1 rounded-full bg-black text-white">Nouveau</span>}
                {p.onSale && <span className="absolute right-2 top-2 text-xs px-2 py-1 rounded-full bg-black text-white">-20%</span>}
                <button onClick={() => setSelected(p.id)} className="block text-left w-full">
                  <img src={p.image} alt={p.title} className="w-full aspect-[3/4] object-cover group-hover:opacity-90 transition" />
                </button>
              </div>
              <div className="p-3">
                <h3 className="text-sm font-medium text-neutral-900 dark:text-neutral-50 line-clamp-1">{p.title}</h3>
                <p className="text-xs text-neutral-500">{p.fit} • {p.color}</p>
                <div className="mt-1 flex items-center justify-between">
                  <p className="text-neutral-900 dark:text-neutral-50">{p.price.toFixed(2)} $</p>
                  <button onClick={() => setSelected(p.id)} className="px-3 py-1 rounded-xl border border-neutral-300 dark:border-neutral-700 text-sm">Voir</button>
                </div>
              </div>
            </article>
          ))}
        </div>
        {products.length === 0 && (
          <div className="text-center text-neutral-500 py-16">Aucun résultat avec ces filtres. <button onClick={resetFilters} className="underline">Réinitialiser</button></div>
        )}
      </section>

      {/* Dialog produit */}
      <dialog id="product-dialog" className="backdrop:bg-black/50 p-0 rounded-3xl w-full max-w-2xl">
        {current && (
          <div className="bg-white dark:bg-neutral-950 rounded-3xl overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              <img src={current.image} alt={current.title} className="w-full h-full object-cover md:rounded-l-3xl" />
              <div className="p-6">
                <h3 className="text-xl font-medium text-neutral-900 dark:text-neutral-50">{current.title}</h3>
                <p className="mt-1 text-neutral-500">{current.price.toFixed(2)} $ • {current.fit} • {current.color}</p>
                <div className="mt-4">
                  <label className="block text-sm text-neutral-600 dark:text-neutral-300 mb-1">Taille</label>
                  <div className="flex flex-wrap gap-2">
                    {current.sizes.map((s) => (
                      <button key={s} onClick={() => cart.add(current, s)} className="px-3 py-1 rounded-xl border border-neutral-300 dark:border-neutral-700">{s}</button>
                    ))}
                  </div>
                </div>
                <p className="mt-6 text-sm text-neutral-600 dark:text-neutral-300">Denim de qualité, coupe précise et confortable. Choisissez votre taille et ajoutez au panier.</p>
                <div className="mt-6 flex gap-3">
                  <button onClick={() => document.getElementById("product-dialog").close()} className="px-4 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700">Fermer</button>
                  <button onClick={() => { cart.add(current, current.sizes[0]); document.getElementById("product-dialog").close(); document.getElementById("cart-panel").showModal(); }} className="px-4 py-2 rounded-xl bg-black text-white dark:bg-white dark:text-black">Ajouter au panier</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>

      {/* Panneau panier */}
      <dialog id="cart-panel" className="backdrop:bg-black/50 p-0 rounded-3xl w-full max-w-xl">
        <div className="bg-white dark:bg-neutral-950 rounded-3xl overflow-hidden">
          <div className="p-4 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
            <h3 className="text-lg font-medium">Votre panier</h3>
            <button onClick={() => document.getElementById("cart-panel").close()} className="px-3 py-1 rounded-xl border border-neutral-300 dark:border-neutral-700">Fermer</button>
          </div>
          <div className="p-4 divide-y divide-neutral-200 dark:divide-neutral-800 max-h-[60vh] overflow-auto">
            {cart.items.length === 0 && (<p className="text-neutral-500">Votre panier est vide.</p>)}
            {cart.items.map((i) => (
              <div key={`${i.id}-${i.size}`} className="py-3 flex gap-3 items-center">
                <img src={i.image} alt="" className="w-16 h-20 object-cover rounded-xl" />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">{i.title}</p>
                    <button onClick={() => cart.remove(i.id, i.size)} className="text-xs underline">Retirer</button>
                  </div>
                  <p className="text-xs text-neutral-500">Taille: {i.size}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <label className="text-xs">Qté</label>
                    <input type="number" min={1} value={i.qty} onChange={(e) => cart.setQty(i.id, i.size, Math.max(1, Number(e.target.value)))} className="w-16 px-2 py-1 rounded-lg border border-neutral-300 dark:border-neutral-700" />
                  </div>
                </div>
                <div className="text-sm">{(i.price * i.qty).toFixed(2)} $</div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
            <div className="text-sm text-neutral-600 dark:text-neutral-300">Total</div>
            <div className="text-lg font-medium">{cart.total.toFixed(2)} $</div>
          </div>
          <div className="p-4 flex gap-3">
            <button onClick={() => document.getElementById("cart-panel").close()} className="px-4 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 flex-1">Continuer mes achats</button>
            <button className="px-4 py-2 rounded-xl bg-black text-white dark:bg-white dark:text-black flex-1">Passer la commande (démo)</button>
          </div>
        </div>
      </dialog>

      {/* Gestion des dialogues */}
      {selected && (<OpenDialog onMount={() => document.getElementById("product-dialog").showModal()} onClose={() => setSelected(null)} />)}

      <footer className="border-t border-neutral-200 dark:border-neutral-800 py-10 text-center text-sm text-neutral-500">© {new Date().getFullYear()} Boutique de Jeans Homme — qualité et confort.</footer>
    </div>
  );
}

function OpenDialog({ onMount, onClose }) {
  useEffect(() => {
    onMount?.();
    const el = document.getElementById("product-dialog");
    const handleClose = () => onClose?.();
    el?.addEventListener("close", handleClose);
    return () => el?.removeEventListener("close", handleClose);
  }, []);
  return null;
}

function CartButton({ count, onClick }) {
  return (
    <button onClick={onClick} className="relative px-3 py-1 rounded-full border border-neutral-300 dark:border-neutral-700">
      Panier
      {count > 0 && <span className="absolute -top-2 -right-2 text-xs px-2 py-0.5 rounded-full bg-black text-white">{count}</span>}
    </button>
  );
}
