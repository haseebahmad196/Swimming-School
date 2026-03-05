import { useEffect, useMemo, useState } from "react";
import Container from "../layout/Container.jsx";
import Button from "../ui/Button.jsx";
import ScrollBackground from "../ui/ScrollBackground.jsx";

import i1 from "../../assets/i1.webp";
import i2 from "../../assets/i2.avif";
import i3 from "../../assets/i3.webp";

import HERO_I18N from "../../i18n/hero.json";

export default function Hero() {
  const images = useMemo(() => [i1, i2, i3], []);

  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem("getwet_lang");
    return saved === "DE" ? "DE" : "EN";
  });

  useEffect(() => {
    function onLangChange(e) {
      const next = e?.detail === "DE" ? "DE" : "EN";
      setLang(next);
    }

    // Same tab updates (our custom event)
    window.addEventListener("getwet_lang_change", onLangChange);

    // Cross-tab updates (native storage event)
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

  const t = HERO_I18N[lang] || HERO_I18N.EN;

  return (
    <section className="relative overflow-hidden">
      <ScrollBackground images={images} intervalMs={2000} />

      <div className="relative z-10">
        <Container>
          <div className="flex min-h-[84vh] items-center py-14 sm:py-20">
            <div className="max-w-2xl rounded-3xl bg-white/10 p-6 backdrop-blur-md sm:p-8">
              <p className="text-xs font-semibold tracking-[0.26em] text-sky-100/90">
                {t.kicker}
              </p>

              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                {t.title}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
                {t.subtitle}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button
                  variant="primary"
                  className="bg-cyan-500 hover:bg-cyan-600 focus:ring-cyan-200"
                >
                  {t.ctaPrimary}
                </Button>

                <Button
                  variant="secondary"
                  className="border-white/20 bg-white/10 text-white hover:bg-white/15"
                >
                  {t.ctaSecondary}
                </Button>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                  <div className="text-sm font-semibold text-white">
                    {t.cards[0].title}
                  </div>
                  <div className="mt-1 text-sm text-white/80">
                    {t.cards[0].text}
                  </div>
                </div>

                <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                  <div className="text-sm font-semibold text-white">
                    {t.cards[1].title}
                  </div>
                  <div className="mt-1 text-sm text-white/80">
                    {t.cards[1].text}
                  </div>
                </div>

                <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                  <div className="text-sm font-semibold text-white">
                    {t.cards[2].title}
                  </div>
                  <div className="mt-1 text-sm text-white/80">
                    {t.cards[2].text}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}