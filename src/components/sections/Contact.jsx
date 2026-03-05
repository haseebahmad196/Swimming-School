import { useEffect, useMemo, useState } from "react";
import Container from "../layout/Container.jsx";
import Button from "../ui/Button.jsx";
import Logo from "../ui/Logo.jsx";

import CONTACT_I18N from "../../i18n/contact.json";

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function Icon({ name, className }) {
  const cls = cn("h-5 w-5", className);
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
  return null;
}

function LineField({ id, label, hint, error, withDivider = true, children }) {
  return (
    <div className={cn("py-4", withDivider ? "border-b border-sky-100" : "")}>
      <div className="flex items-end justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold text-slate-900">
          {label}
        </label>
        {hint ? <span className="text-xs text-slate-500">{hint}</span> : null}
      </div>
      <div className="mt-2">{children}</div>
      {error ? (
        <div className="mt-2 text-xs font-medium text-rose-600">{error}</div>
      ) : null}
    </div>
  );
}

export default function Contact() {
  // ✅ Vite-safe asset URL (no import needed)
  const bgUrl = new URL("../../assets/i10.png", import.meta.url).href;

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

  const t = CONTACT_I18N[lang] || CONTACT_I18N.EN;

  const [status, setStatus] = useState("idle"); // idle | success
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    topic: (t.topics && t.topics[0]) || "Trial lesson",
    message: "",
    consent: true,
  });
  const [touched, setTouched] = useState({});

  // keep default topic aligned on language switch (only if user didn't change it)
  useEffect(() => {
    setForm((p) => {
      const first = (t.topics && t.topics[0]) || p.topic;
      // If current topic equals any previous known first option, reset to current language first option.
      // Otherwise, keep user's selection.
      const enFirst = (CONTACT_I18N.EN.topics && CONTACT_I18N.EN.topics[0]) || "Trial lesson";
      const deFirst = (CONTACT_I18N.DE.topics && CONTACT_I18N.DE.topics[0]) || "Probestunde";
      const shouldReset = p.topic === enFirst || p.topic === deFirst;
      return shouldReset ? { ...p, topic: first } : p;
    });
  }, [lang, t]);

  const errors = useMemo(() => {
    const e = {};
    if (!form.name.trim()) e.name = t.errors.name;
    if (!form.email.trim()) e.email = t.errors.emailRequired;
    else if (!/^\S+@\S+\.\S+$/.test(form.email.trim()))
      e.email = t.errors.emailInvalid;
    if (!form.message.trim()) e.message = t.errors.message;
    if (!form.consent) e.consent = t.errors.consent;
    return e;
  }, [form, t]);

  const canSubmit = Object.keys(errors).length === 0;

  function update(key, value) {
    setForm((p) => ({ ...p, [key]: value }));
  }

  function markTouched(key) {
    setTouched((p) => ({ ...p, [key]: true }));
  }

  function onSubmit(e) {
    e.preventDefault();
    setTouched({
      name: true,
      email: true,
      phone: true,
      topic: true,
      message: true,
      consent: true,
    });
    if (!canSubmit) return;

    setStatus("success");
    setForm({
      name: "",
      email: "",
      phone: "",
      topic: (t.topics && t.topics[0]) || "Trial lesson",
      message: "",
      consent: true,
    });

    setTimeout(() => setStatus("idle"), 4500);
  }

  const lineInput =
    "w-full bg-transparent px-0 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400";
  const ring =
    "rounded-xl focus:ring-4 focus:ring-sky-100/70 focus:ring-offset-0";
  const errorRing = "focus:ring-rose-100/70";

  return (
    <section className="relative overflow-hidden py-16 sm:py-20">
      {/* ✅ Background layer (NO negative z-index) */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${bgUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />
        {/* light overlay so image stays visible */}
        <div className="absolute inset-0 bg-slate-900/10" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/0 to-white/20" />
      </div>

      {/* ✅ Content above background */}
      <div className="relative z-10">
        <Container>
          <div className="mx-auto max-w-2xl">
            <div className="rounded-[30px] border border-white/50 bg-white/85 shadow-[0_30px_100px_-60px_rgba(2,132,199,0.7)] backdrop-blur-xl">
              <div className="px-6 pt-6 sm:px-8 sm:pt-8">
                {/* Brand row (Logo + getWet line) */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="pt-0.5">
                      <Logo />
                      <div className="mt-1 text-xs font-semibold text-slate-600">
                        {t.brandLine}
                      </div>
                    </div>
                  </div>

                  {status === "success" ? (
                    <div className="inline-flex items-center gap-2 self-start rounded-2xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-800">
                      <Icon name="check" className="h-5 w-5" />
                      {t.sent}
                    </div>
                  ) : null}
                </div>

                {/* Header text */}
                <div className="mt-5">
                  <div className="text-sm font-semibold text-sky-700">
                    {t.kicker}
                  </div>
                  <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                    {t.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">{t.subtitle}</p>
                </div>
              </div>

              <form onSubmit={onSubmit} className="px-6 pb-6 sm:px-8 sm:pb-8">
                <div className="mt-5 rounded-3xl border border-sky-100 bg-white/80 px-5">
                  <LineField
                    id="contact-name"
                    label={t.fields.name.label}
                    hint={t.fields.name.hint}
                    error={touched.name ? errors.name : ""}
                  >
                    <input
                      id="contact-name"
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      onBlur={() => markTouched("name")}
                      className={cn(
                        lineInput,
                        ring,
                        touched.name && errors.name ? errorRing : ""
                      )}
                      placeholder={t.fields.name.placeholder}
                      autoComplete="name"
                    />
                  </LineField>

                  <LineField
                    id="contact-email"
                    label={t.fields.email.label}
                    hint={t.fields.email.hint}
                    error={touched.email ? errors.email : ""}
                  >
                    <input
                      id="contact-email"
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      onBlur={() => markTouched("email")}
                      className={cn(
                        lineInput,
                        ring,
                        touched.email && errors.email ? errorRing : ""
                      )}
                      placeholder={t.fields.email.placeholder}
                      autoComplete="email"
                    />
                  </LineField>

                  <div className="grid gap-0 sm:grid-cols-2">
                    <div className="sm:border-r sm:border-sky-100">
                      <div className="py-4 pr-0 sm:pr-4">
                        <div className="flex items-end justify-between gap-3">
                          <label
                            htmlFor="contact-phone"
                            className="text-sm font-semibold text-slate-900"
                          >
                            {t.fields.phone.label}
                          </label>
                          <span className="text-xs text-slate-500">
                            {t.fields.phone.hint}
                          </span>
                        </div>
                        <div className="mt-2">
                          <input
                            id="contact-phone"
                            value={form.phone}
                            onChange={(e) => update("phone", e.target.value)}
                            onBlur={() => markTouched("phone")}
                            className={cn(lineInput, ring)}
                            placeholder={t.fields.phone.placeholder}
                            autoComplete="tel"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="py-4 pl-0 sm:pl-4">
                        <div className="flex items-end justify-between gap-3">
                          <label
                            htmlFor="contact-topic"
                            className="text-sm font-semibold text-slate-900"
                          >
                            {t.fields.topic.label}
                          </label>
                          <span className="text-xs text-slate-500">
                            {t.fields.topic.hint}
                          </span>
                        </div>
                        <div className="mt-2">
                          <select
                            id="contact-topic"
                            value={form.topic}
                            onChange={(e) => update("topic", e.target.value)}
                            onBlur={() => markTouched("topic")}
                            className={cn(
                              "w-full appearance-none bg-transparent px-0 py-2 text-sm text-slate-900 outline-none",
                              ring
                            )}
                          >
                            {(t.topics || []).map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  <LineField
                    id="contact-message"
                    label={t.fields.message.label}
                    hint={t.fields.message.hint}
                    error={touched.message ? errors.message : ""}
                    withDivider={false}
                  >
                    <textarea
                      id="contact-message"
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      onBlur={() => markTouched("message")}
                      rows={5}
                      className={cn(
                        "w-full resize-none bg-transparent px-0 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400",
                        ring,
                        touched.message && errors.message ? errorRing : ""
                      )}
                      placeholder={t.fields.message.placeholder}
                    />
                  </LineField>
                </div>

                <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => update("consent", e.target.checked)}
                      onBlur={() => markTouched("consent")}
                      className="mt-1 h-4 w-4 rounded border-white/60 bg-white text-sky-600 focus:ring-sky-200"
                    />
                    <span className="text-sm text-slate-700">
                      {t.consent.text}
                      <span className="block text-xs text-slate-500">
                        {t.consent.note}
                      </span>
                      {touched.consent && errors.consent ? (
                        <span className="mt-1 block text-xs font-medium text-rose-600">
                          {errors.consent}
                        </span>
                      ) : null}
                    </span>
                  </label>

                  <Button
                    variant="primary"
                    type="submit"
                    className={cn(
                      "rounded-full px-8 py-3 text-sm",
                      !canSubmit ? "opacity-80" : ""
                    )}
                  >
                    {t.cta}
                  </Button>
                </div>

                <div className="mt-5 grid gap-3 rounded-2xl border border-white/40 bg-white/70 p-4 backdrop-blur sm:grid-cols-2">
                  <div className="flex items-center gap-2 text-sm text-slate-800">
                    <Icon name="mail" className="h-5 w-5 text-sky-700" />
                    <span>{t.contact.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-800 sm:justify-end">
                    <Icon name="phone" className="h-5 w-5 text-sky-700" />
                    <span>{t.contact.phone}</span>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}