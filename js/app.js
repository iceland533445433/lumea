/* =========================================================
   Shared code for every page:
   header, footer, cart, wishlist, search, toasts.
   ========================================================= */

/* ---------- Icons (SVG) ---------- */
const ICONS = {
  logo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 21c0-6 0-11 0-11M12 10C12 6 9 3 5 3c0 4 3 7 7 7zM12 13c0-4 3-7 7-7 0 4-3 7-7 7z"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 20s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.6-9 9-9 9z"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 8h14l-1 13H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M5 19C5 10 10 5 20 4c0 10-5 15-14 15z"/><path d="M5 19 13 11"/></svg>',
  flask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M9 3h6M10 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4A1.5 1.5 0 0 0 19 19l-5-10V3"/><path d="M7.5 14h9"/></svg>',
  bunny: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M9 10C8 6 8 3 9.5 3S11 7 11 10M15 10c1-4 1-7-.5-7S13 7 13 10"/><ellipse cx="12" cy="15" rx="6" ry="5.5"/><circle cx="10" cy="14" r=".6" fill="currentColor"/><circle cx="14" cy="14" r=".6" fill="currentColor"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>',
  drop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 3s7 7.5 7 12a7 7 0 0 1-14 0c0-4.5 7-12 7-12z"/></svg>',
  truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>',
  return: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3z"/><path d="m9 12 2 2 4-4"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 3v18M3 12h18M6 6l12 12M18 6 6 18"/></svg>',
  recycle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M7 19H4l3-5M17 19h3l-3-5M12 4l-2 3.5M12 4l2 3.5M8 12l-2-3.5h4M16 12l2-3.5h-4M9 19h6"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 12 5 5 9-10"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 21s-7-6-7-12a7 7 0 0 1 14 0c0 6-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>',
  tg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 4 3 11l6 2 2 6 3-4 5 4 2-15zM9 13l9-6"/></svg>',
  aloe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 21V8M12 21c-1-5-4-8-7-9 1 4 3 7 7 9zM12 21c1-5 4-8 7-9-1 4-3 7-7 9zM12 8c-1.5-2-1.5-4 0-5 1.5 1 1.5 3 0 5z"/></svg>',
  tea: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 9h13v4a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6V9zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M3 21h16"/><path d="M9 3c-1 1.5 1 2.5 0 4M13 3c-1 1.5 1 2.5 0 4"/></svg>',
  citrus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="6"/><path d="M12 6v12M6 12h12M7.8 7.8l8.4 8.4M16.2 7.8l-8.4 8.4"/></svg>',
  flower: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="2.5"/><path d="M12 9.5C10 6 10 3.5 12 3s2 3 0 6.5zM12 14.5c2 3.5 2 6 0 6.5s-2-3 0-6.5zM9.5 12C6 14 3.5 14 3 12s3-2 6.5 0zM14.5 12c3.5-2 6-2 6.5 0s-3 2-6.5 0z"/></svg>',
  vk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M7 9c1 4 3 6 5 6V12c1 0 2 1 3 3h1.5c-.5-2-2-3-2.5-3.5 1-.5 2-2 2.5-3.5H15c-.5 1.5-2 3-3 3V9h-1.5v5"/></svg>',
};

/* ---------- Helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const money = (n) => "$" + n.toLocaleString("en-US");
const getProduct = (id) => PRODUCTS.find((p) => p.id === Number(id));
const getCategory = (id) => CATEGORIES.find((c) => c.id === id);
const param = (name) => new URLSearchParams(location.search).get(name);
const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const stars = (r) => "★".repeat(Math.round(r)) + "☆".repeat(5 - Math.round(r));
/* if a photo fails to load, show the brand background */
const IMG_FALLBACK = "this.onerror=null;this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 10 10%22><rect width=%2210%22 height=%2210%22 fill=%22%23e8dcc9%22/></svg>'";
const img = (id, w, alt = "") => `<img src="${IMG(id, w)}" alt="${escapeHtml(alt)}" loading="lazy" onerror="${IMG_FALLBACK}">`;

/* ---------- Storage (localStorage) ---------- */
const store = {
  get(key, def) {
    try { return JSON.parse(localStorage.getItem("lumea_" + key)) ?? def; } catch { return def; }
  },
  set(key, val) {
    try { localStorage.setItem("lumea_" + key, JSON.stringify(val)); } catch {}
  },
};

/* ---------- Cart ---------- */
const Cart = {
  items() { return store.get("cart", []).filter((i) => getProduct(i.id)); },
  save(items) { store.set("cart", items); updateBadges(); },
  add(id, qty = 1) {
    const items = this.items();
    const found = items.find((i) => i.id === id);
    if (found) found.qty = Math.min(found.qty + qty, 99);
    else items.push({ id, qty });
    this.save(items);
    const p = getProduct(id);
    toast(`${p.name} added to cart. <a href="cart.html">View</a>`);
  },
  setQty(id, qty) {
    const items = this.items().map((i) => (i.id === id ? { ...i, qty: Math.max(1, Math.min(99, qty)) } : i));
    this.save(items);
  },
  remove(id) { this.save(this.items().filter((i) => i.id !== id)); },
  clear() { this.save([]); },
  count() { return this.items().reduce((s, i) => s + i.qty, 0); },
  subtotal() { return this.items().reduce((s, i) => s + getProduct(i.id).price * i.qty, 0); },
};

/* Store rules */
const FREE_SHIPPING = 50;
const SHIPPING_PRICE = 6;
const PROMOS = { GLOW15: 15, LUMEA10: 10 };

function totals() {
  const subtotal = Cart.subtotal();
  const code = store.get("promo", null);
  const pct = code && PROMOS[code] ? PROMOS[code] : 0;
  const discount = Math.round((subtotal * pct) / 100);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING ? 0 : SHIPPING_PRICE;
  return { subtotal, code: pct ? code : null, pct, discount, shipping, total: subtotal - discount + shipping };
}

/* ---------- Wishlist ---------- */
const Wish = {
  ids() { return store.get("wish", []).filter((id) => getProduct(id)); },
  has(id) { return this.ids().includes(id); },
  toggle(id) {
    let ids = this.ids();
    const on = !ids.includes(id);
    ids = on ? [...ids, id] : ids.filter((x) => x !== id);
    store.set("wish", ids);
    updateBadges();
    toast(on ? 'Saved to wishlist. <a href="wishlist.html">View</a>' : "Removed from wishlist");
    return on;
  },
};

/* ---------- Toasts ---------- */
function toast(html) {
  let box = $(".toasts");
  if (!box) { box = document.createElement("div"); box.className = "toasts"; document.body.append(box); }
  const t = document.createElement("div");
  t.className = "toast";
  t.innerHTML = html;
  box.append(t);
  setTimeout(() => t.remove(), 3200);
}

function updateBadges() {
  $$("[data-badge=cart]").forEach((b) => { const n = Cart.count(); b.textContent = n; b.dataset.n = n; });
  $$("[data-badge=wish]").forEach((b) => { const n = Wish.ids().length; b.textContent = n; b.dataset.n = n; });
}

/* ---------- Product card (used everywhere) ---------- */
function productCard(p) {
  const tagClass = p.tag && p.tag.startsWith("-") ? "card__tag card__tag--sale" : "card__tag";
  return `
  <article class="card reveal">
    <a class="card__img" href="product.html?id=${p.id}">
      ${img(p.imgs[0], 600, p.name)}
      ${p.tag ? `<span class="${tagClass}">${p.tag}</span>` : ""}
    </a>
    <button class="icon-btn card__fav ${Wish.has(p.id) ? "on" : ""}" data-wish="${p.id}" aria-label="Add to wishlist">${ICONS.heart}</button>
    <div class="card__body">
      <a class="card__title" href="product.html?id=${p.id}">${p.name}</a>
      <div class="stars">${stars(p.rating)}<small>${p.rating} (${p.reviews})</small></div>
      <div class="card__desc">${p.short}</div>
      <div class="card__row">
        <span class="price">${money(p.price)}${p.oldPrice ? `<s>${money(p.oldPrice)}</s>` : ""}</span>
        <button class="btn btn--sm" data-add="${p.id}">Add to cart</button>
      </div>
    </div>
  </article>`;
}

/* One click handler for every "Add to cart" and "♥" button on the site */
document.addEventListener("click", (e) => {
  const add = e.target.closest("[data-add]");
  if (add) { e.preventDefault(); Cart.add(Number(add.dataset.add)); return; }
  const fav = e.target.closest("[data-wish]");
  if (fav) {
    e.preventDefault();
    const on = Wish.toggle(Number(fav.dataset.wish));
    $$(`[data-wish="${fav.dataset.wish}"]`).forEach((b) => b.classList.toggle("on", on));
    document.dispatchEvent(new CustomEvent("wish:change"));
  }
});

/* ---------- Header and footer ---------- */
const NAV = [
  ["index.html", "Home"],
  ["shop.html", "Shop"],
  ["about.html", "About"],
  ["blog.html", "Journal"],
  ["faq.html", "FAQ"],
  ["contact.html", "Contact"],
];

function renderLayout() {
  const page = location.pathname.split("/").pop() || "index.html";
  const navLinks = NAV.map(([href, label]) => `<a href="${href}" class="${href === page ? "active" : ""}">${label}</a>`).join("");

  const header = $("#header");
  if (header) header.outerHTML = `
    <div class="topbar">Free shipping over ${money(FREE_SHIPPING)} · Use code <b>GLOW15</b> for 15% off</div>
    <header class="header">
      <div class="wrap header__in">
        <button class="icon-btn burger" aria-label="Menu" data-open-drawer>${ICONS.menu}</button>
        <a href="index.html" class="logo">${ICONS.logo}Lumea</a>
        <nav class="nav">${navLinks}</nav>
        <div class="header__icons">
          <button class="icon-btn" aria-label="Search" data-open-search>${ICONS.search}</button>
          <a class="icon-btn hide-m" href="account.html" aria-label="Account">${ICONS.user}</a>
          <a class="icon-btn" href="wishlist.html" aria-label="Wishlist">${ICONS.heart}<span class="badge" data-badge="wish"></span></a>
          <a class="icon-btn" href="cart.html" aria-label="Cart">${ICONS.bag}<span class="badge" data-badge="cart"></span></a>
        </div>
      </div>
    </header>
    <div class="drawer">
      <div class="drawer__bg" data-close-drawer></div>
      <div class="drawer__panel">
        <button class="icon-btn" style="align-self:flex-end" data-close-drawer aria-label="Close">${ICONS.close}</button>
        ${navLinks}<a href="account.html">Account</a>
      </div>
    </div>
    <div class="search-overlay">
      <button class="icon-btn search-close" data-close-search aria-label="Close">${ICONS.close}</button>
      <form action="shop.html">
        <input name="q" placeholder="Find a product…" autocomplete="off">
        <button class="btn">Search</button>
      </form>
      <div class="search-results"></div>
    </div>`;

  const footer = $("#footer");
  if (footer) footer.outerHTML = `
    <section class="newsletter">
      <div class="wrap newsletter__in">
        <div>
          <h2>Glow every day</h2>
          <p>Subscribe for skincare tips and 10% off your first order.</p>
        </div>
        <form class="subscribe" data-subscribe>
          <input type="email" placeholder="Your email" required>
          <button class="btn">Subscribe</button>
        </form>
      </div>
    </section>
    <footer class="footer">
      <div class="wrap">
        <div class="footer__grid">
          <div>
            <a href="index.html" class="logo">${ICONS.logo}Lumea</a>
            <p class="muted" style="margin-top:12px">Clean skincare that's proven to work. For glowing skin every day.</p>
            <div class="socials">
              <a class="icon-btn" href="#" aria-label="Instagram">${ICONS.ig}</a>
              <a class="icon-btn" href="#" aria-label="Telegram">${ICONS.tg}</a>
            </div>
          </div>
          <div>
            <h4>Shop</h4>
            <ul>${CATEGORIES.slice(0, 6).map((c) => `<li><a href="shop.html?cat=${c.id}">${c.name}</a></li>`).join("")}</ul>
          </div>
          <div>
            <h4>Help</h4>
            <ul>
              <li><a href="faq.html#delivery">Shipping</a></li>
              <li><a href="faq.html#returns">Returns</a></li>
              <li><a href="faq.html">FAQ</a></li>
              <li><a href="account.html">My orders</a></li>
              <li><a href="contact.html">Contact us</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>+1 (555) 010-0123</li>
              <li>hello@lumea.example</li>
              <li>12 Flower St, Portland, OR</li>
              <li>Mon–Sat: 10am–8pm</li>
            </ul>
          </div>
        </div>
        <div class="footer__bottom">
          <span>© 2026 Lumea. Demo project: products and prices are made up.</span>
          <div class="pay"><span>VISA</span><span>Mastercard</span><span>PayPal</span></div>
        </div>
      </div>
    </footer>`;

  /* mobile menu */
  const drawer = $(".drawer");
  $$("[data-open-drawer]").forEach((b) => (b.onclick = () => drawer.classList.add("open")));
  $$("[data-close-drawer]").forEach((b) => (b.onclick = () => drawer.classList.remove("open")));

  /* search with live suggestions */
  const overlay = $(".search-overlay");
  const input = $("input", overlay);
  const results = $(".search-results", overlay);
  $$("[data-open-search]").forEach((b) => (b.onclick = () => { overlay.classList.add("open"); input.focus(); }));
  $$("[data-close-search]").forEach((b) => (b.onclick = () => overlay.classList.remove("open")));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { overlay.classList.remove("open"); drawer.classList.remove("open"); $$(".modal.open").forEach((m) => m.classList.remove("open")); }
  });
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (q.length < 2) { results.innerHTML = ""; return; }
    const found = searchProducts(q).slice(0, 6);
    results.innerHTML = found.length
      ? found.map((p) => `<a class="search-item" href="product.html?id=${p.id}">${img(p.imgs[0], 120)}<div><b>${p.name}</b><div class="muted">${money(p.price)}</div></div></a>`).join("")
      : `<p class="muted center">Nothing found</p>`;
  });

  /* newsletter */
  $$("[data-subscribe]").forEach((f) =>
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      store.set("subscribed", $("input", f).value);
      f.reset();
      toast("Thanks for subscribing! Your code: <b>LUMEA10</b>");
    })
  );

  updateBadges();
}

function searchProducts(q) {
  q = q.toLowerCase();
  return PRODUCTS.filter((p) =>
    [p.name, p.short, p.desc, getCategory(p.cat).name, ...p.ingredients].join(" ").toLowerCase().includes(q)
  );
}

/* ---------- Reveal on scroll ---------- */
function initReveal() {
  const els = $$(".reveal:not(.in)");
  if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.1 });
  els.forEach((el) => io.observe(el));
}

/* cart or wishlist may have changed in another tab */
window.addEventListener("storage", updateBadges);

document.addEventListener("DOMContentLoaded", () => {
  renderLayout();
  if (typeof initPage === "function") initPage(); // each page defines its own
  initReveal();
});
