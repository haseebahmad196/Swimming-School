import { useEffect, useMemo, useRef, useState } from "react";
import Container from "../layout/Container.jsx";
import Button from "../ui/Button.jsx";

import i8bg from "../../assets/i8.png";
import TESTIMONIALS_I18N from "../../i18n/testimonials.json";

function Stars({ value = 5, ariaLabel }) {
  const stars = Array.from({ length: 5 }, (_, i) => i < value);
  return (
    <div className="flex items-center gap-1" aria-label={ariaLabel}>
      {stars.map((on, idx) => (
        <svg
          key={idx}
          className={`h-4 w-4 ${on ? "text-sky-600" : "text-slate-200"}`}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 17.3l-5.3 3 1-6.1-4.4-4.3 6.1-.9L12 3.5l2.6 5.5 6.1.9-4.4 4.3 1 6.1z" />
        </svg>
      ))}
    </div>
  );
}

function QuoteCard({ item, active, starsAria }) {
  return (
    <div
      className={[
        "relative h-full overflow-hidden rounded-3xl bg-white/72 p-7 backdrop-blur-xl",
        "shadow-[0_18px_60px_rgba(2,132,199,0.14)]",
        "transition-[transform,opacity] duration-500 ease-out",
        active ? "opacity-100 scale-[1.00]" : "opacity-70 scale-[0.97]",
      ].join(" ")}
    >
      {/* soft internal glow */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-sky-200/35 blur-3xl" />
      <div className="pointer-events-none absolute -left-28 -bottom-28 h-72 w-72 rounded-full bg-cyan-200/20 blur-3xl" />

      <div className="flex items-start justify-between gap-4">
        <div>
          <Stars value={item.stars} ariaLabel={starsAria} />
          <p className="mt-3 text-[15px] leading-relaxed text-slate-800">
            “{item.quote}”
          </p>
        </div>

        <div className="shrink-0">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/65 text-sky-900 shadow-sm">
            <span className="text-sm font-bold">{item.initials}</span>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-slate-900">{item.name}</p>
          <p className="text-xs text-slate-600">
            {item.type} • {item.location}
          </p>
        </div>

        <span className="inline-flex items-center rounded-full bg-white/60 px-3 py-1 text-[11px] font-semibold text-slate-700">
          {item.tag}
        </span>
      </div>

      {/* subtle bottom wave */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-10 opacity-70">
        <div className="h-full w-full bg-[radial-gradient(900px_60px_at_50%_0%,rgba(14,165,233,0.16),transparent_70%)]" />
      </div>
    </div>
  );
}

export default function Testimonials() {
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

  const t = TESTIMONIALS_I18N[lang] || TESTIMONIALS_I18N.EN;

  const items = useMemo(() => t.items || [], [t]);

  const [index, setIndex] = useState(0);
  const holdRef = useRef(false);
  const dragRef = useRef({ down: false, startX: 0, dx: 0 });

  const count = items.length;

  // keep index valid after lang switch
  useEffect(() => {
    setIndex((prev) => (count ? prev % count : 0));
  }, [count]);

  useEffect(() => {
    if (!count) return;
    const id = setInterval(() => {
      if (holdRef.current) return;
      setIndex((prev) => (prev + 1) % count);
    }, 5200);
    return () => clearInterval(id);
  }, [count]);

  const go = (i) => {
    if (!count) return;
    setIndex((i + count) % count);
  };

  const onPointerDown = (e) => {
    dragRef.current.down = true;
    dragRef.current.startX = e.clientX ?? 0;
    dragRef.current.dx = 0;
  };

  const onPointerMove = (e) => {
    if (!dragRef.current.down) return;
    const x = e.clientX ?? 0;
    dragRef.current.dx = x - dragRef.current.startX;
  };

  const onPointerUp = () => {
    if (!dragRef.current.down) return;
    dragRef.current.down = false;

    const dx = dragRef.current.dx;
    if (Math.abs(dx) > 50) {
      if (dx < 0) go(index + 1);
      else go(index - 1);
    }
    dragRef.current.dx = 0;
  };

  return (
    <section className="relative overflow-hidden py-16 sm:py-20">
      {/* i8.png background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url("${i8bg}")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      />

      {/* overlays for readability + theme */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/85 via-white/65 to-white/85" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_520px_at_20%_25%,rgba(14,165,233,0.18),transparent_62%),radial-gradient(900px_520px_at_85%_70%,rgba(56,189,248,0.12),transparent_65%)]" />

      <Container>
        <div className="relative">
          {/* heading */}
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
              <Button
                variant="secondary"
                onMouseEnter={() => (holdRef.current = true)}
                onMouseLeave={() => (holdRef.current = false)}
              >
                {t.ctaReadMore}
              </Button>
              <Button
                variant="primary"
                onMouseEnter={() => (holdRef.current = true)}
                onMouseLeave={() => (holdRef.current = false)}
              >
                {t.ctaBookTrial}
              </Button>
            </div>
          </div>

          {/* carousel */}
          <div className="mt-10">
            <div
              className="relative"
              onMouseEnter={() => (holdRef.current = true)}
              onMouseLeave={() => (holdRef.current = false)}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              style={{ touchAction: "pan-y" }}
            >
              <div className="overflow-hidden">
                <div
                  className="flex transition-transform duration-500 ease-out"
                  style={{ transform: `translateX(-${index * 100}%)` }}
                >
                  {items.map((item, i) => {
                    const starsAria = (t.starsAria || "{value} out of 5 stars").replace(
                      "{value}",
                      String(item.stars)
                    );
                    return (
                      <div
                        key={item.name + item.tag}
                        className="w-full shrink-0 px-0 sm:px-2 md:px-6"
                      >
                        <QuoteCard item={item} active={i === index} starsAria={starsAria} />
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* minimal dots */}
              <div className="mt-5 flex items-center justify-center gap-2">
                {items.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={(t.dotAria || "Go to review {n}").replace(
                      "{n}",
                      String(i + 1)
                    )}
                    onClick={() => go(i)}
                    className={[
                      "h-2 rounded-full transition-all",
                      i === index
                        ? "w-8 bg-sky-600/70"
                        : "w-2 bg-white/70 hover:bg-white",
                    ].join(" ")}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* trust stats row */}
          <div className="mt-10 grid gap-4 rounded-3xl bg-white/55 p-6 text-sm text-slate-700 backdrop-blur sm:grid-cols-3">
            <div>
              <div className="font-semibold text-slate-900">{t.trust.aTitle}</div>
              <div className="mt-1 text-slate-600">{t.trust.aText}</div>
            </div>
            <div>
              <div className="font-semibold text-slate-900">{t.trust.bTitle}</div>
              <div className="mt-1 text-slate-600">{t.trust.bText}</div>
            </div>
            <div>
              <div className="font-semibold text-slate-900">{t.trust.cTitle}</div>
              <div className="mt-1 text-slate-600">{t.trust.cText}</div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}