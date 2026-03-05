import { useEffect, useState } from "react";
import Container from "./Container.jsx";
import { Link } from "react-router-dom";
import Logo from "../ui/Logo.jsx";

import FOOTER_I18N from "../../i18n/footer.json";

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function Icon({ name, className }) {
  const cls = cn("h-5 w-5", className);
  if (name === "mail") {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 6h16v12H4V6z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M4 7l8 6 8-6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (name === "phone") {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M7 3h4l2 5-3 2c1.2 2.4 3.1 4.3 5.5 5.5l2-3 5 2v4c0 1.1-.9 2-2 2C10 23 1 14 1 3c0-1.1.9-2 2-2h4z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (name === "pin") {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 22s7-4.4 7-12a7 7 0 10-14 0c0 7.6 7 12 7 12z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M12 10.5a2 2 0 100-4 2 2 0 000 4z"
          fill="currentColor"
        />
      </svg>
    );
  }
  if (name === "clock") {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 22a10 10 0 110-20 10 10 0 010 20z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M12 6v6l4 2"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (name === "ig") {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect
          x="4"
          y="4"
          width="16"
          height="16"
          rx="4"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M12 16a4 4 0 100-8 4 4 0 000 8z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M17.5 6.5h.01"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (name === "li") {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 9h4v11H4V9z" fill="currentColor" opacity="0.9" />
        <path d="M6 4a2 2 0 110 4 2 2 0 010-4z" fill="currentColor" />
        <path
          d="M10 9h4v2c.6-1.2 1.9-2.3 4.1-2.3 3 0 4.9 1.7 4.9 5.4V20h-4v-5.1c0-1.8-.7-2.9-2.2-2.9-1.2 0-2 .7-2.3 1.4-.1.3-.2.7-.2 1.1V20h-4V9z"
          fill="currentColor"
          opacity="0.9"
        />
      </svg>
    );
  }
  if (name === "x") {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M7 17L17 7M7 7l10 10"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return null;
}

function Box({ title, children }) {
  return (
    <div>
      <div className="text-sm font-semibold text-slate-900">{title}</div>
      <div className="mt-3 rounded-2xl border border-sky-100 bg-white/55 px-4 backdrop-blur">
        {children}
      </div>
    </div>
  );
}

function Row({ children }) {
  return <div className="border-b border-sky-100/80 last:border-b-0">{children}</div>;
}

function FooterLink({ to, children }) {
  return (
    <Link
      to={to}
      className="group block py-2 text-sm text-slate-700 transition hover:text-slate-900"
    >
      <span className="relative inline-block">
        {children}
        <span
          className={cn(
            "absolute -bottom-1 left-0 h-px w-full bg-sky-200/70",
            "transition group-hover:bg-sky-400"
          )}
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}

function ExtLink({ href, children }) {
  return (
    <a
      href={href}
      className="group block py-2 text-sm text-slate-700 transition hover:text-slate-900"
    >
      <span className="relative inline-block">
        {children}
        <span
          className={cn(
            "absolute -bottom-1 left-0 h-px w-full bg-sky-200/70",
            "transition group-hover:bg-sky-400"
          )}
          aria-hidden="true"
        />
      </span>
    </a>
  );
}

export default function Footer() {
  const bgUrl = new URL("../../assets/i13.png", import.meta.url).href;
  const year = new Date().getFullYear();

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

  const t = FOOTER_I18N[lang] || FOOTER_I18N.EN;

  const rights = (t.bottom.rights || "© {year} getWet. All rights reserved.").replace(
    "{year}",
    String(year)
  );

  return (
    <footer className="relative overflow-hidden border-t border-sky-100">
      {/* Background image (light) */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${bgUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat"
          }}
        />
        <div className="absolute inset-0 bg-white/72" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/70 to-white/90" />
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-sky-200/25 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-cyan-200/20 blur-3xl" />
      </div>

      <div className="relative z-10">
        <Container>
          <div className="py-12 sm:py-14">
            <div className="grid gap-10 lg:grid-cols-12">
              {/* Brand */}
              <div className="lg:col-span-4">
                <Logo />
                <div className="mt-1 text-xs font-semibold text-slate-600">
                  {t.brandLine}
                </div>

                <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
                  {t.brandText}
                </p>

                <div className="mt-5 flex items-center gap-2">
                  <a
                    href="#"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-sky-100 bg-white/70 text-slate-700 backdrop-blur transition hover:bg-white hover:text-slate-900"
                    aria-label={t.social.ig}
                  >
                    <Icon name="ig" />
                  </a>
                  <a
                    href="#"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-sky-100 bg-white/70 text-slate-700 backdrop-blur transition hover:bg-white hover:text-slate-900"
                    aria-label={t.social.li}
                  >
                    <Icon name="li" />
                  </a>
                  <a
                    href="#"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-sky-100 bg-white/70 text-slate-700 backdrop-blur transition hover:bg-white hover:text-slate-900"
                    aria-label={t.social.x}
                  >
                    <Icon name="x" />
                  </a>
                </div>
              </div>

              {/* Columns */}
              <div className="lg:col-span-8">
                <div className="grid gap-8 sm:grid-cols-3">
                  <Box title={t.quickLinks}>
                    <Row>
                      <FooterLink to="/">{t.links.home}</FooterLink>
                    </Row>
                    <Row>
                      <FooterLink to="/courses">{t.links.courses}</FooterLink>
                    </Row>
                    <Row>
                      <FooterLink to="/contact">{t.links.contact}</FooterLink>
                    </Row>
                  </Box>

                  <Box title={t.programs}>
                    <Row>
                      <ExtLink href="#">{t.programItems.kids}</ExtLink>
                    </Row>
                    <Row>
                      <ExtLink href="#">{t.programItems.adult}</ExtLink>
                    </Row>
                    <Row>
                      <ExtLink href="#">{t.programItems.technique}</ExtLink>
                    </Row>
                    <Row>
                      <ExtLink href="#">{t.programItems.private}</ExtLink>
                    </Row>
                  </Box>

                  <Box title={t.contact}>
                    <div className="py-3">
                      <div className="space-y-3 text-sm text-slate-700">
                        <div className="flex items-start gap-2">
                          <span className="mt-0.5 text-sky-700">
                            <Icon name="mail" />
                          </span>
                          <span>{t.contactItems.email}</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="mt-0.5 text-sky-700">
                            <Icon name="phone" />
                          </span>
                          <span>{t.contactItems.phone}</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="mt-0.5 text-sky-700">
                            <Icon name="pin" />
                          </span>
                          <span>{t.contactItems.location}</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="mt-0.5 text-sky-700">
                            <Icon name="clock" />
                          </span>
                          <span>{t.contactItems.hours}</span>
                        </div>
                      </div>
                    </div>
                  </Box>
                </div>

                {/* Newsletter */}
                <div className="mt-10 rounded-3xl border border-sky-100 bg-white/70 p-5 backdrop-blur">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="text-sm font-semibold text-slate-900">
                        {t.newsletter.title}
                      </div>
                      <div className="mt-1 text-sm text-slate-600">
                        {t.newsletter.subtitle}
                      </div>
                    </div>

                    <form
                      className="flex w-full gap-2 sm:w-auto sm:min-w-[420px]"
                      onSubmit={(e) => e.preventDefault()}
                    >
                      <input
                        className="w-full rounded-2xl border border-sky-100 bg-white/85 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-100/70"
                        placeholder={t.newsletter.placeholder}
                        autoComplete="email"
                      />
                      <button
                        type="submit"
                        className="rounded-2xl bg-sky-700 px-4 py-3 text-sm font-semibold text-white shadow-[0_18px_50px_-35px_rgba(2,132,199,0.55)] transition hover:bg-sky-800"
                      >
                        {t.newsletter.cta}
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom bar */}
            <div className="mt-10 flex flex-col gap-3 border-t border-sky-100/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-sm text-slate-600">{rights}</div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                <Link to="/privacy" className="text-slate-600 hover:text-slate-900">
                  {t.bottom.privacy}
                </Link>
                <Link to="/terms" className="text-slate-600 hover:text-slate-900">
                  {t.bottom.terms}
                </Link>
                <Link to="/imprint" className="text-slate-600 hover:text-slate-900">
                  {t.bottom.imprint}
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}