import { useEffect, useMemo, useState } from "react";
import Container from "../layout/Container.jsx";
import Button from "../ui/Button.jsx";

import PRODUCTS_I18N from "../../i18n/products.json";

const PRICE_CHIPS = [
  { key: "under20" },
  { key: "20to50" },
  { key: "50plus" },
];

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function formatEUR(n) {
  try {
    return new Intl.NumberFormat("de-DE", {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 0,
    }).format(n);
  } catch {
    return `€${n}`;
  }
}

function Icon({ name, className }) {
  const cls = cn("h-5 w-5", className);
  if (name === "search") {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M21 21l-4.3-4.3m1.3-5.2a7 7 0 11-14 0 7 7 0 0114 0z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (name === "chev") {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M7 10l5 5 5-5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (name === "cart") {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M6 6h15l-1.6 8.5a2 2 0 01-2 1.6H9.1a2 2 0 01-2-1.6L5 3H2"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 21a1.2 1.2 0 100-2.4 1.2 1.2 0 000 2.4zM17.5 21a1.2 1.2 0 100-2.4 1.2 1.2 0 000 2.4z"
          fill="currentColor"
        />
      </svg>
    );
  }
  if (name === "x") {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M6 6l12 12M18 6L6 18"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (name === "minus") {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M6 12h12"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (name === "plus") {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 6v12M6 12h12"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (name === "check") {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M20 6L9 17l-5-5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return null;
}

function PriceChip({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1.5 text-sm font-medium transition",
        "bg-white/70 backdrop-blur hover:bg-white",
        "border-sky-100 text-slate-700 hover:text-slate-900",
        active && "border-sky-300 bg-sky-50 text-sky-800"
      )}
    >
      {children}
    </button>
  );
}

function ProductEmoji({ emoji, label }) {
  return (
    <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-sky-50/60 to-white" />
      <div
        className={cn(
          "relative grid place-items-center rounded-3xl border bg-white/70 backdrop-blur",
          "border-sky-100 shadow-[0_18px_50px_-30px_rgba(2,132,199,0.45)]"
        )}
        style={{ width: "88%", height: "78%" }}
        aria-label={label}
      >
        <div className="text-[44px] leading-none sm:text-[52px]" aria-hidden="true">
          {emoji}
        </div>
        <div className="mt-2 text-xs font-semibold tracking-wide text-slate-600">
          {label}
        </div>
      </div>

      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-sky-300/25 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 -bottom-24 h-64 w-64 rounded-full bg-cyan-200/20 blur-3xl" />
    </div>
  );
}

function ProductCard({
  product,
  expanded,
  onToggleDetails,
  onAddToCart,
  t,
}) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-3xl border bg-white/70 backdrop-blur-sm",
        "border-sky-100 shadow-[0_20px_50px_-30px_rgba(2,132,199,0.35)]",
        "transition hover:-translate-y-0.5 hover:bg-white"
      )}
    >
      <div className="relative">
        <ProductEmoji emoji={product.emoji} label={product.emojiLabel} />

        {product.badge ? (
          <div className="absolute left-4 top-4">
            <span className="inline-flex items-center rounded-full border border-white/60 bg-white/70 px-2.5 py-1 text-xs font-semibold text-sky-800 backdrop-blur">
              {product.badge}
            </span>
          </div>
        ) : null}

        <div className="absolute right-4 top-4">
          <span className="inline-flex items-center rounded-full border border-white/60 bg-white/70 px-2.5 py-1 text-xs font-medium text-slate-700 backdrop-blur">
            {product.categoryLabel}
          </span>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-lg font-semibold text-slate-900">
              {product.name}
            </h3>
            <p className="mt-1 line-clamp-2 text-sm text-slate-600">
              {product.desc}
            </p>
          </div>

          <div className="shrink-0 text-right">
            <div className="text-sm text-slate-500">{t.priceLabel}</div>
            <div className="text-xl font-semibold text-slate-900">
              {formatEUR(product.price)}
            </div>
          </div>
        </div>

        <ul className="mt-4 space-y-2">
          {product.specs.slice(0, 3).map((s, idx) => (
            <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
              <span className="mt-1 inline-flex h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
              <span className="leading-snug">{s}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onToggleDetails}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition",
              "border-sky-200 bg-white text-slate-800 hover:bg-sky-50"
            )}
            aria-expanded={expanded ? "true" : "false"}
          >
            {expanded ? t.hideDetails : t.viewDetails}
            <svg
              className={cn("h-4 w-4 transition", expanded ? "rotate-180" : "rotate-0")}
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M7 10l5 5 5-5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <Button
            variant="primary"
            className="rounded-full px-4 py-2 text-sm"
            onClick={onAddToCart}
          >
            {t.addToCart}
          </Button>
        </div>

        <div
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
            expanded
              ? "mt-4 grid-rows-[1fr] opacity-100"
              : "mt-0 grid-rows-[0fr] opacity-0"
          )}
        >
          <div className="overflow-hidden">
            <div className="rounded-2xl border border-sky-100 bg-gradient-to-b from-sky-50/80 to-white p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm font-semibold text-slate-900">
                  {t.productDetailsTitle}
                </div>
                <div className="text-xs font-medium text-slate-500">
                  {t.shipsDemo}
                </div>
              </div>

              <ul className="mt-3 space-y-2">
                {product.details.map((d, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                    <span className="leading-snug">{d}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-sky-100">
                  {t.tagFreeReturns}
                </span>
                <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-sky-100">
                  {t.tagCoachApproved}
                </span>
                <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-sky-100">
                  {t.tagWaterSafe}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-sky-300/25 blur-3xl"
        aria-hidden="true"
      />
    </div>
  );
}

function CartDrawer({
  open,
  onClose,
  items,
  productsById,
  onDec,
  onInc,
  onRemove,
  subtotal,
  totalItems,
  t,
}) {
  const itemsLabel = t.drawer.itemsLabel
    .replace("{count}", String(totalItems))
    .replace("{plural}", totalItems === 1 ? "" : "s");

  return (
    <div
      className={cn(
        "fixed inset-0 z-50",
        open ? "pointer-events-auto" : "pointer-events-none"
      )}
      aria-hidden={open ? "false" : "true"}
    >
      <div
        className={cn(
          "absolute inset-0 bg-slate-950/30 backdrop-blur-sm transition-opacity",
          open ? "opacity-100" : "opacity-0"
        )}
        onClick={onClose}
      />

      <div
        className={cn(
          "absolute right-0 top-0 h-full w-full max-w-md transform transition duration-300 ease-out",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex h-full flex-col border-l border-white/20 bg-white/80 backdrop-blur-xl shadow-[0_30px_90px_-50px_rgba(2,132,199,0.6)]">
          <div className="flex items-center justify-between gap-3 border-b border-sky-100 px-5 py-4">
            <div>
              <div className="text-sm font-semibold text-sky-700">{t.drawer.yourCart}</div>
              <div className="text-lg font-semibold text-slate-900">{itemsLabel}</div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-full border border-sky-100 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-sky-50"
              aria-label="Close"
            >
              <Icon name="x" className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-auto px-5 py-4">
            {items.length === 0 ? (
              <div className="mt-10 rounded-3xl border border-sky-100 bg-white/70 p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50">
                  <Icon name="cart" className="h-6 w-6 text-sky-700" />
                </div>
                <div className="mt-4 text-lg font-semibold text-slate-900">
                  {t.drawer.emptyTitle}
                </div>
                <div className="mt-1 text-sm text-slate-600">{t.drawer.emptyText}</div>
              </div>
            ) : (
              <div className="space-y-3">
                {items.map(({ id, qty }) => {
                  const p = productsById[id];
                  if (!p) return null;

                  return (
                    <div
                      key={id}
                      className="rounded-3xl border border-sky-100 bg-white/70 p-4 shadow-[0_16px_40px_-34px_rgba(2,132,199,0.55)]"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex min-w-0 items-start gap-3">
                          <div className="grid h-12 w-12 place-items-center rounded-2xl border border-sky-100 bg-white">
                            <div className="text-2xl leading-none" aria-hidden="true">
                              {p.emoji}
                            </div>
                          </div>
                          <div className="min-w-0">
                            <div className="truncate text-sm font-semibold text-slate-900">
                              {p.name}
                            </div>
                            <div className="mt-0.5 text-xs text-slate-600">
                              {p.categoryLabel} • {formatEUR(p.price)}
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemove(id)}
                          className="rounded-full border border-sky-100 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-sky-50"
                        >
                          {t.drawer.remove}
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full border border-sky-100 bg-white p-1">
                          <button
                            type="button"
                            onClick={() => onDec(id)}
                            className="rounded-full px-2 py-1 text-slate-700 hover:bg-sky-50"
                            aria-label={t.drawer.decQty}
                          >
                            <Icon name="minus" className="h-4 w-4" />
                          </button>
                          <div className="min-w-[34px] text-center text-sm font-semibold text-slate-900">
                            {qty}
                          </div>
                          <button
                            type="button"
                            onClick={() => onInc(id)}
                            className="rounded-full px-2 py-1 text-slate-700 hover:bg-sky-50"
                            aria-label={t.drawer.incQty}
                          >
                            <Icon name="plus" className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="text-sm font-semibold text-slate-900">
                          {formatEUR(p.price * qty)}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="border-t border-sky-100 px-5 py-4">
            <div className="flex items-center justify-between text-sm">
              <div className="text-slate-600">{t.drawer.subtotal}</div>
              <div className="font-semibold text-slate-900">{formatEUR(subtotal)}</div>
            </div>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 rounded-full border border-sky-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-sky-50"
              >
                {t.drawer.continueShopping}
              </button>
              <Button
                variant="primary"
                className="flex-1 rounded-full px-4 py-2.5 text-sm"
                onClick={() => {}}
              >
                {t.drawer.checkout}
              </Button>
            </div>
            <div className="mt-2 text-xs text-slate-500">{t.drawer.demoPayment}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Products() {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem("getwet_lang");
    return saved === "DE" ? "DE" : "EN";
  });

  useEffect(() => {
    function onLangChange(e) {
      const next = e?.detail === "DE" ? "DE" : "EN";
      setLang(next);
    }
    window.addEventListener("getwet_lang_change", onLangChange);

    function onStorage(e) {
      if (e.key !== "getwet_lang") return;
      const next = e.newValue === "DE" ? "DE" : "EN";
      setLang(next);
    }
    window.addEventListener("storage", onStorage);

    return () => {
      window.removeEventListener("getwet_lang_change", onLangChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const t = PRODUCTS_I18N[lang] || PRODUCTS_I18N.EN;

  const categoryLabels = t.filters?.categories || {};
  const categories = useMemo(() => {
    // Keep stable keys, show translated labels
    return ["All", "Accessories", "Training", "Safety", "Footwear"];
  }, []);

  const products = useMemo(() => {
    // Keep pricing/emoji stable; translate text via JSON
    const base = [
      { id: "goggles-pro", emoji: "🥽", price: 18 },
      { id: "silicone-cap", emoji: "🧢", price: 12 },
      { id: "kickboard-core", emoji: "🏄‍♂️", price: 22 },
      { id: "pool-noodles", emoji: "🛟", price: 9 },
      { id: "snorkel-set", emoji: "🤿", price: 35 },
      { id: "short-fins", emoji: "🧜‍♂️", price: 48 },
      { id: "float-belt", emoji: "🦺", price: 26 },
      { id: "water-shoes", emoji: "👟", price: 54 }
    ];

    const dict = (t.products || []).reduce((acc, p) => {
      acc[p.id] = p;
      return acc;
    }, {});

    return base.map((b) => {
      const tr = dict[b.id] || {};
      return {
        id: b.id,
        emoji: b.emoji,
        price: b.price,
        name: tr.name || b.id,
        emojiLabel: tr.emojiLabel || "",
        category: tr.category || "Accessories",
        categoryLabel: categoryLabels[tr.category] || tr.category || "",
        badge: tr.badge || "",
        desc: tr.desc || "",
        specs: tr.specs || [],
        details: tr.details || []
      };
    });
  }, [t, categoryLabels]);

  const productsById = useMemo(() => {
    const map = {};
    for (const p of products) map[p.id] = p;
    return map;
  }, [products]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [priceChip, setPriceChip] = useState(null);
  const [expandedId, setExpandedId] = useState(null);

  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState({}); // { [id]: qty }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    return products.filter((p) => {
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.specs.some((s) => s.toLowerCase().includes(q));

      const matchesCategory = category === "All" || p.category === category;

      const matchesPrice =
        !priceChip ||
        (priceChip === "under20" && p.price < 20) ||
        (priceChip === "20to50" && p.price >= 20 && p.price <= 50) ||
        (priceChip === "50plus" && p.price > 50);

      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [products, search, category, priceChip]);

  const hasActiveFilters =
    search.trim().length > 0 || category !== "All" || Boolean(priceChip);

  const cartItems = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => ({ id, qty }));
  }, [cart]);

  const totalItems = useMemo(() => {
    return cartItems.reduce((sum, it) => sum + it.qty, 0);
  }, [cartItems]);

  const subtotal = useMemo(() => {
    return cartItems.reduce((sum, it) => {
      const p = productsById[it.id];
      return sum + (p ? p.price * it.qty : 0);
    }, 0);
  }, [cartItems, productsById]);

  function addToCart(id) {
    setCart((prev) => {
      const next = { ...prev, [id]: (prev[id] || 0) + 1 };
      return next;
    });
    setCartOpen(true);
  }

  function decQty(id) {
    setCart((prev) => {
      const cur = prev[id] || 0;
      const nextQty = Math.max(0, cur - 1);
      const next = { ...prev, [id]: nextQty };
      if (nextQty === 0) delete next[id];
      return next;
    });
  }

  function incQty(id) {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  }

  function removeItem(id) {
    setCart((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }

  const itemsCountText = (t.itemsCount || "{count} items").replace(
    "{count}",
    String(products.length)
  );

  return (
    <section id="products" className="relative py-16 sm:py-20">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-sky-50/50 to-white" />
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-sky-200/30 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan-200/20 blur-3xl" />
      </div>

      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold tracking-wide text-sky-700">
            {t.kicker}
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-4 text-base text-slate-600">{t.subtitle}</p>
        </div>

        <div className="mx-auto mt-10 max-w-5xl">
          <div className="rounded-3xl border border-sky-100 bg-white/70 p-4 backdrop-blur sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <Icon
                  name="search"
                  className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className={cn(
                    "w-full rounded-2xl border bg-white px-10 py-3 text-sm text-slate-900 outline-none transition",
                    "border-sky-100 focus:border-sky-300 focus:ring-4 focus:ring-sky-100/70"
                  )}
                />
              </div>

              <div className="flex gap-3 sm:w-[360px]">
                <div className="relative flex-1">
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className={cn(
                      "w-full appearance-none rounded-2xl border bg-white px-4 py-3 pr-10 text-sm text-slate-900 outline-none transition",
                      "border-sky-100 focus:border-sky-300 focus:ring-4 focus:ring-sky-100/70"
                    )}
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {categoryLabels[c] || c}
                      </option>
                    ))}
                  </select>
                  <Icon
                    name="chev"
                    className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setCartOpen(true)}
                  className={cn(
                    "relative inline-flex items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-sm font-semibold transition",
                    "border-sky-100 bg-white text-slate-800 hover:bg-sky-50"
                  )}
                >
                  <Icon name="cart" className="h-5 w-5 text-sky-700" />
                  {t.cart}
                  {totalItems > 0 ? (
                    <span className="absolute -right-2 -top-2 inline-flex h-6 min-w-[24px] items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white shadow">
                      {totalItems}
                    </span>
                  ) : null}
                </button>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {PRICE_CHIPS.map((chip) => (
                  <PriceChip
                    key={chip.key}
                    active={priceChip === chip.key}
                    onClick={() =>
                      setPriceChip((prev) => (prev === chip.key ? null : chip.key))
                    }
                  >
                    {t.filters.priceChips[chip.key] || chip.key}
                  </PriceChip>
                ))}
              </div>

              {hasActiveFilters ? (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setCategory("All");
                    setPriceChip(null);
                    setExpandedId(null);
                  }}
                  className="text-sm font-semibold text-sky-700 hover:text-sky-800"
                >
                  {t.clear}
                </button>
              ) : (
                <div className="text-sm text-slate-500">{itemsCountText}</div>
              )}
            </div>
          </div>

          <div className="mt-8">
            {filtered.length === 0 ? (
              <div className="rounded-3xl border border-sky-100 bg-white/70 p-8 text-center text-slate-700 backdrop-blur">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50">
                  <Icon name="search" className="h-6 w-6 text-sky-700" />
                </div>
                <div className="mt-4 text-lg font-semibold">{t.noMatchesTitle}</div>
                <div className="mt-1 text-sm text-slate-600">{t.noMatchesText}</div>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    expanded={expandedId === p.id}
                    onToggleDetails={() =>
                      setExpandedId((prev) => (prev === p.id ? null : p.id))
                    }
                    onAddToCart={() => addToCart(p.id)}
                    t={t}
                  />
                ))}
              </div>
            )}
          </div>

          <p className="mt-8 text-center text-sm text-slate-500">{t.demoNote}</p>
        </div>
      </Container>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        productsById={productsById}
        onDec={decQty}
        onInc={incQty}
        onRemove={removeItem}
        subtotal={subtotal}
        totalItems={totalItems}
        t={t}
      />
    </section>
  );
}