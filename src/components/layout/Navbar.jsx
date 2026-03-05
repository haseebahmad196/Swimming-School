import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Container from "./Container.jsx";
import NavItem from "../ui/NavItem.jsx";
import Logo from "../ui/Logo.jsx";
import NAV_I18N from "../../i18n/navbar.json";

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem("getwet_lang");
    return saved === "DE" ? "DE" : "EN";
  });

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    localStorage.setItem("getwet_lang", lang);
    window.dispatchEvent(new CustomEvent("getwet_lang_change", { detail: lang }));
  }, [lang]);

  const t = useMemo(() => NAV_I18N[lang] || NAV_I18N.EN, [lang]);

  const langMeta = useMemo(() => {
    if (lang === "DE") return { flag: "🇩🇪", label: t.langGerman || "Deutsch (DE)" };
    return { flag: "🇺🇸", label: t.langEnglish || "English (US)" };
  }, [lang, t]);

  function closeMenu() {
    setOpen(false);
  }

  function scrollToProducts() {
    const el = document.getElementById("products");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function onShopClick(e) {
    e.preventDefault();
    closeMenu();

    if (location.pathname === "/") {
      scrollToProducts();
      return;
    }

    navigate("/");
    setTimeout(() => scrollToProducts(), 80);
  }

  function toggleLang() {
    setLang((p) => (p === "EN" ? "DE" : "EN"));
  }

  return (
    <header className="sb-header">
      <Container className="sb-header__inner">
        <Logo />

        {/* Desktop nav */}
        <nav className="sb-nav">
          <NavItem to="/" end>
            {t.home}
          </NavItem>
          <NavItem to="/courses">{t.courses}</NavItem>
          <NavItem to="/contact">{t.contact}</NavItem>

          {/* Offers pill */}
          <span
            className="inline-flex items-center gap-2 rounded-full border border-sky-100 bg-white/70 px-3 py-1 text-sm font-semibold text-sky-700"
            title="UI only — translations JSON"
          >
            <span aria-hidden="true">✨</span>
            {t.offers}
          </span>

          {/* Language toggle (premium flag pill) */}
          <button
            type="button"
            onClick={toggleLang}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border border-sky-100 bg-white/70 px-3 py-1",
              "text-sm font-semibold text-slate-800 transition hover:bg-white",
              "shadow-sm backdrop-blur focus:outline-none focus:ring-2 focus:ring-sky-200"
            )}
            aria-label={t.langLabel}
            title={t.langLabel}
          >
            <span
              className={cn(
                "inline-flex h-6 w-6 items-center justify-center rounded-full",
                "border border-sky-100 bg-white/80 shadow-sm"
              )}
              aria-hidden="true"
            >
              {langMeta.flag}
            </span>
            <span className="hidden md:inline">{langMeta.label}</span>
            <span className="md:hidden">{lang}</span>
          </button>

          {/* Shop */}
          <a href="#products" onClick={onShopClick} className="sb-join">
            {t.shop}
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          className="sb-burger"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span />
          <span />
          <span />
        </button>
      </Container>

      {/* Mobile dropdown (clean + aligned) */}
      <div className={open ? "sb-mobile" : "sb-mobile sb-mobile--hidden"}>
        <Container>
          <div
            className={cn(
              "mt-3 rounded-3xl border border-sky-100 bg-white/80 p-3 shadow-sm backdrop-blur",
              "sm:p-4"
            )}
          >
            <div className="grid gap-1">
              <Link to="/" onClick={closeMenu} className="sb-mobile__link">
                {t.home}
              </Link>
              <Link to="/courses" onClick={closeMenu} className="sb-mobile__link">
                {t.courses}
              </Link>
              <Link to="/contact" onClick={closeMenu} className="sb-mobile__link">
                {t.contact}
              </Link>
            </div>

            <div className="my-3 h-px w-full bg-sky-100" />

            <div className="flex flex-wrap items-center gap-2">
              {/* Offers pill (mobile) */}
              <span
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border border-sky-100",
                  "bg-white/70 px-3 py-2 text-sm font-semibold text-sky-700"
                )}
                aria-label={t.offers}
              >
                <span aria-hidden="true">✨</span>
                {t.offers}
              </span>

              {/* Language toggle (mobile) */}
              <button
                type="button"
                onClick={toggleLang}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border border-sky-100",
                  "bg-white/70 px-3 py-2 text-sm font-semibold text-slate-800",
                  "transition hover:bg-white shadow-sm backdrop-blur",
                  "focus:outline-none focus:ring-2 focus:ring-sky-200"
                )}
                aria-label={t.langLabel}
                title={t.langLabel}
              >
                <span
                  className={cn(
                    "inline-flex h-6 w-6 items-center justify-center rounded-full",
                    "border border-sky-100 bg-white/80 shadow-sm"
                  )}
                  aria-hidden="true"
                >
                  {langMeta.flag}
                </span>
                <span>{langMeta.label}</span>
              </button>
            </div>

            <div className="mt-4">
              <a
                href="#products"
                className={cn(
                  "sb-join sb-join--mobile",
                  "block w-full text-center"
                )}
                onClick={onShopClick}
              >
                {t.shop}
              </a>
            </div>
          </div>
        </Container>
      </div>
    </header>
  );
}