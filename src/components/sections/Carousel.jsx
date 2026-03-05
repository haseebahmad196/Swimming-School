import { useEffect, useMemo, useState } from "react";
import Container from "../layout/Container.jsx";

import i1 from "../../assets/i1.webp";
import i2 from "../../assets/i2.avif";
import i3 from "../../assets/i3.webp";

import CAROUSEL_I18N from "../../i18n/carousel.json";

function Slide({ src, title, caption, tag, index, setPaused, learnMoreLabel }) {
  return (
    <article className="relative w-[300px] sm:w-[360px] shrink-0">
      {/* cleaner “floating” card – NO borders */}
      <div
        className="relative overflow-hidden rounded-[28px] bg-white/70 shadow-[0_18px_58px_rgba(2,132,199,0.16)] backdrop-blur-md
                   transition-transform duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_24px_78px_rgba(2,132,199,0.20)]"
        style={{
          animation: `getwetBob 5.2s ease-in-out ${index * 0.16}s infinite`,
        }}
      >
        {/* image */}
        <div className="relative aspect-[16/10]">
          <img
            src={src}
            alt={title}
            draggable="false"
            className="h-full w-full select-none object-cover"
          />

          {/* subtle tint (cleaner than before) */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-sky-200/18 via-white/0 to-white/10" />
        </div>

        {/* text */}
        <div className="px-6 pb-6 pt-5">
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center rounded-full bg-sky-50/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-sky-700">
              {tag}
            </span>

            {/* tiny bubbles (small + clean) */}
            <span className="flex items-center gap-1" aria-hidden="true">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-500/70" />
              <span className="h-1 w-1 rounded-full bg-sky-400/55" />
              <span className="h-1.5 w-1.5 rounded-full bg-sky-300/45" />
            </span>
          </div>

          <h3 className="mt-4 text-[16px] font-semibold tracking-tight text-slate-900">
            {title}
          </h3>

          <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">
            {caption}
          </p>

          {/* Only THIS hover pauses the marquee */}
          <button
            type="button"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="mt-5 inline-flex items-center gap-2 text-[12.5px] font-semibold text-sky-700 hover:text-sky-800"
          >
            {learnMoreLabel}
            <svg
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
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

        {/* subtle bottom glow */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-10 opacity-70">
          <div className="h-full w-full bg-[radial-gradient(900px_60px_at_50%_0%,rgba(14,165,233,0.16),transparent_70%)]" />
        </div>
      </div>
    </article>
  );
}

export default function Carousel() {
  const [paused, setPaused] = useState(false);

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

  const t = CAROUSEL_I18N[lang] || CAROUSEL_I18N.EN;

  const items = useMemo(() => {
    // keep your existing image order, but use translated text
    const imgs = [i1, i2, i3, i1, i2, i3];
    const base = (t.items || []).slice(0, 6);

    return base.map((it, idx) => ({
      src: imgs[idx],
      title: it.title,
      caption: it.caption,
      tag: it.tag,
    }));
  }, [t]);

  const loopItems = useMemo(() => [...items, ...items], [items]);

  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20">
      {/* background accents */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-72 w-[1050px] -translate-x-1/2 rounded-full bg-sky-100/40 blur-3xl" />
        <div className="absolute bottom-[-170px] right-[-170px] h-96 w-96 rounded-full bg-cyan-100/30 blur-3xl" />
      </div>

      {/* Heading aligned to grid */}
      <Container>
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
      </Container>

      {/* Full-bleed track */}
      <div className="relative mt-10">
        {/* water motion behind slides (clean + subtle) */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.55]">
          <div className="getwet-water absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/10 to-white/20" />
        </div>

        {/* edge fades */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-white to-white/0" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-white to-white/0" />

        {/* marquee */}
        <div className="relative">
          <div
            className="getwet-marquee flex gap-6 py-2 pl-6 pr-6"
            style={{ animationPlayState: paused ? "paused" : "running" }}
          >
            {loopItems.map((it, idx) => (
              <Slide
                key={`${it.title}-${idx}`}
                {...it}
                index={idx % items.length}
                setPaused={setPaused}
                learnMoreLabel={t.learnMore}
              />
            ))}
          </div>
        </div>

        {/* Local CSS: no global hover pause */}
        <style>{`
          .getwet-marquee {
            width: max-content;
            animation: getwetScroll 22s linear infinite;
            will-change: transform;
          }

          @keyframes getwetScroll {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }

          @media (prefers-reduced-motion: reduce) {
            .getwet-marquee { animation: none; }
          }

          @keyframes getwetBob {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-5px); }
          }

          .getwet-water {
            background-image:
              url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1400' height='260' viewBox='0 0 1400 260'%3E%3Cpath d='M0 140 C 140 105, 270 175, 430 140 C 590 105, 720 175, 880 140 C 1040 105, 1160 175, 1400 140 L1400 260 L0 260 Z' fill='rgba(14,165,233,0.14)'/%3E%3Cpath d='M0 175 C 180 140, 320 220, 500 175 C 680 140, 820 220, 1000 175 C 1180 140, 1320 220, 1400 185 L1400 260 L0 260 Z' fill='rgba(56,189,248,0.11)'/%3E%3C/svg%3E");
            background-repeat: repeat-x;
            background-size: 980px 260px;
            background-position: 0% 100%;
            animation: getwetWaves 9s linear infinite;
          }

          @keyframes getwetWaves {
            from { background-position: 0% 100%; }
            to { background-position: 100% 100%; }
          }
        `}</style>
      </div>
    </section>
  );
}