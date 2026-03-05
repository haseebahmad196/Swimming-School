import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Container from "../layout/Container.jsx";
import Button from "../ui/Button.jsx";

import i9bg from "../../assets/i9.png";
import SERVICES_I18N from "../../i18n/services.json";

function Icon({ name }) {
  const cls = "h-5 w-5 text-sky-700";
  if (name === "levels") {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M7 7h10M7 12h10M7 17h10"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M4.5 7h.01M4.5 12h.01M4.5 17h.01"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (name === "safety") {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V7l8-4z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 12.2l1.7 1.7 3.6-4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (name === "coach") {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4z"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M4.5 20c1.5-3.5 4.5-5.5 7.5-5.5S18 16.5 19.5 20"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M8 3v3M16 3v3"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M4.5 8.5h15"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M6.5 5.5h11a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M12 12v3l2 1"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Bullet({ children }) {
  return (
    <li className="flex items-start gap-2">
      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500/70" />
      <span>{children}</span>
    </li>
  );
}

function PriceChip({ text }) {
  return (
    <span className="inline-flex items-center rounded-full bg-white/45 px-3 py-1 text-[11px] font-semibold text-slate-900 shadow-sm">
      {text}
    </span>
  );
}

function calcEffectiveHour({ priceMonthly, lessonsPerMonth, minutesPerLesson }) {
  const totalMinutes = lessonsPerMonth * minutesPerLesson;
  const hours = totalMinutes / 60;
  const perHour = hours > 0 ? priceMonthly / hours : 0;
  return Math.round(perHour);
}

function useTilt() {
  const nodeRef = useRef(null);

  const setNode = (node) => {
    nodeRef.current = node;
  };

  const onMove = (e) => {
    const el = nodeRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotY = (px - 0.5) * 10;
    const rotX = (0.5 - py) * 8;

    el.style.setProperty("--rx", `${rotX}deg`);
    el.style.setProperty("--ry", `${rotY}deg`);
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
  };

  const onEnter = () => {
    const el = nodeRef.current;
    if (!el) return;
    el.style.setProperty("--s", "1.015");
  };

  const onLeave = () => {
    const el = nodeRef.current;
    if (!el) return;
    el.style.setProperty("--rx", `0deg`);
    el.style.setProperty("--ry", `0deg`);
    el.style.setProperty("--s", "1");
  };

  return { setNode, onMove, onEnter, onLeave };
}

function ServiceCard({
  icon,
  title,
  desc,
  points,
  morePoints,
  pricing,
  isOpen,
  onToggle,
  t,
}) {
  const rid = useId();
  const panelId = `service-panel-${rid}`;
  const tilt = useTilt();
  const cardRef = useRef(null);

  const topChip = pricing?.[0]
    ? `${t.chipFrom} €${pricing[0].priceMonthly}${t.chipPerMonth}`
    : "Pricing";

  const handleToggle = () => {
    const opening = !isOpen;
    onToggle();

    if (opening) {
      setTimeout(() => {
        cardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    }
  };

  return (
    <div className="relative [perspective:900px]" ref={cardRef}>
      <div
        ref={tilt.setNode}
        onMouseMove={tilt.onMove}
        onMouseEnter={tilt.onEnter}
        onMouseLeave={tilt.onLeave}
        className={[
          "group relative overflow-hidden rounded-[32px]",
          "bg-white/14 backdrop-blur-xl",
          "shadow-[0_24px_80px_rgba(2,132,199,0.16)]",
          "transition-[transform,box-shadow] duration-200 ease-out",
          "will-change-transform",
        ].join(" ")}
        style={{
          transform:
            "translateZ(0) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) scale(var(--s,1))",
        }}
      >
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.28),rgba(255,255,255,0.10),rgba(14,165,233,0.10))]" />
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-sky-300/22 blur-3xl" />
        <div className="pointer-events-none absolute -right-28 -bottom-28 h-80 w-80 rounded-full bg-cyan-300/16 blur-3xl" />

        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(420px 220px at var(--mx,50%) var(--my,20%), rgba(255,255,255,0.52), transparent 60%)",
          }}
        />

        <div className="relative p-7">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white/45 shadow-sm">
                <Icon name={icon} />
              </div>

              <div className="min-w-0">
                <h3 className="text-[16px] font-semibold tracking-tight text-slate-900">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700/90">
                  {desc}
                </p>
              </div>
            </div>

            <div className="shrink-0">
              <PriceChip text={topChip} />
            </div>
          </div>

          <ul className="mt-5 space-y-2 text-sm text-slate-700/85">
            {points.map((p) => (
              <Bullet key={p}>{p}</Bullet>
            ))}
          </ul>

          <div className="mt-6 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleToggle}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="inline-flex items-center gap-2 text-sm font-semibold text-sky-800 hover:text-sky-900"
            >
              {isOpen ? t.detailsClose : t.detailsOpen}
              <svg
                className={[
                  "h-4 w-4 transition-transform duration-200",
                  isOpen ? "rotate-90" : "rotate-0",
                ].join(" ")}
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M9 18l6-6-6-6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          <div
            id={panelId}
            className={[
              "mt-5 overflow-hidden transition-all duration-300 ease-out",
              isOpen
                ? "max-h-[1100px] opacity-100 translate-y-0"
                : "max-h-0 opacity-0 -translate-y-1",
            ].join(" ")}
          >
            <div className="rounded-2xl bg-white/35 p-5 text-sm text-slate-800/90">
              <p className="font-semibold text-slate-900">{t.moreDetailsTitle}</p>
              <ul className="mt-3 space-y-2 text-slate-700/85">
                {morePoints.map((p) => (
                  <Bullet key={p}>{p}</Bullet>
                ))}
              </ul>
            </div>

            <div className="mt-4 rounded-2xl bg-white/35 p-5">
              <p className="text-sm font-semibold text-slate-900">{t.pricingTitle}</p>
              <p className="mt-1 text-xs text-slate-600">{t.pricingSubtitle}</p>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {pricing.map((p) => {
                  const eff = calcEffectiveHour(p);
                  return (
                    <div key={p.name} className="rounded-2xl bg-white/55 p-4 shadow-sm">
                      <div className="flex items-center justify-between gap-3">
                        <div className="text-sm font-semibold text-slate-900">{p.name}</div>
                        <div className="text-sm font-semibold text-sky-900">
                          €{p.priceMonthly}
                          <span className="text-xs font-medium text-slate-600">
                            {t.chipPerMonth}
                          </span>
                        </div>
                      </div>

                      <div className="mt-2 text-xs text-slate-600">
                        {p.lessonsPerMonth} {t.pricingLessonLine} {p.minutesPerLesson}{" "}
                        {t.pricingMinutes}
                      </div>

                      <div className="mt-3 text-xs font-semibold text-slate-900">
                        ~€{eff}/hour{" "}
                        <span className="text-xs font-medium text-slate-600">
                          {t.pricingEffective}
                        </span>
                      </div>

                      <div className="mt-3 space-y-1 text-xs text-slate-600">
                        <div>
                          {t.pricingAge}: {p.age}
                        </div>
                        <div>
                          {t.pricingGroupSize}: {p.groupSize}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 text-xs text-slate-600">{t.pricingNote}</div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 rounded-[32px] ring-1 ring-white/25" />
      </div>
    </div>
  );
}

export default function Services() {
  const navigate = useNavigate();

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

  const t = SERVICES_I18N[lang] || SERVICES_I18N.EN;

  const services = useMemo(() => t.services || [], [t]);

  const [openIdx, setOpenIdx] = useState(-1);
  const toggle = (idx) => setOpenIdx((prev) => (prev === idx ? -1 : idx));

  const goToCourses = () => {
    try {
      navigate("/courses");
    } catch {
      const el = document.getElementById("courses");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative overflow-hidden py-18 sm:py-20">
      {/* i9 background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url("${i9bg}")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      />
      {/* overlays for readability */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/85 via-white/65 to-white/85" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_520px_at_20%_25%,rgba(14,165,233,0.18),transparent_62%),radial-gradient(900px_520px_at_85%_70%,rgba(56,189,248,0.12),transparent_65%)]" />

      <Container>
        <div className="relative">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <span className="h-7 w-[3px] rounded-full bg-sky-500/80" />
                <p className="text-xs font-semibold tracking-[0.24em] text-sky-700/90">
                  {t.kicker}
                </p>
              </div>

              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                {t.title}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {t.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button variant="primary" onClick={goToCourses}>
                {t.ctaPrimary}
              </Button>
              <Button variant="secondary">{t.ctaSecondary}</Button>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {services.map((s, idx) => (
              <ServiceCard
                key={`${s.title}-${idx}`}
                {...s}
                isOpen={openIdx === idx}
                onToggle={() => toggle(idx)}
                t={t}
              />
            ))}
          </div>

          <div className="mt-10 grid gap-4 rounded-3xl bg-white/55 p-6 text-sm text-slate-700 backdrop-blur sm:grid-cols-3">
            <div>
              <div className="font-semibold text-slate-900">{t.summary.aTitle}</div>
              <div className="mt-1 text-slate-600">{t.summary.aText}</div>
            </div>
            <div>
              <div className="font-semibold text-slate-900">{t.summary.bTitle}</div>
              <div className="mt-1 text-slate-600">{t.summary.bText}</div>
            </div>
            <div>
              <div className="font-semibold text-slate-900">{t.summary.cTitle}</div>
              <div className="mt-1 text-slate-600">{t.summary.cText}</div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}