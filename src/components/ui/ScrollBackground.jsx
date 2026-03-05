import { useEffect, useMemo, useState } from "react";

/**
 * Background slideshow (timer-based)
 * - Crossfades between images every `intervalMs`
 * - Full-bleed cover background
 * - Premium overlay (less washed out)
 */
export default function ScrollBackground({
  images = [],
  intervalMs = 2000,
  className = "",
}) {
  const safeImages = useMemo(() => images.filter(Boolean), [images]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (safeImages.length <= 1) return;

    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % safeImages.length);
    }, intervalMs);

    return () => clearInterval(id);
  }, [safeImages, intervalMs]);

  if (!safeImages.length) return null;

  return (
    <div className={"absolute inset-0 " + className}>
      {safeImages.map((src, i) => (
        <div
          key={src + i}
          className={[
            "absolute inset-0 transition-opacity duration-700 ease-out",
            i === active ? "opacity-100" : "opacity-0",
          ].join(" ")}
          style={{
            backgroundImage: `url("${src}")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        />
      ))}

      {/* Depth overlay: richer, not washed out */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/35 via-slate-950/15 to-slate-950/35" />

      {/* Light-blue theme glow (subtle) */}
      <div className="absolute inset-0 bg-[radial-gradient(900px_520px_at_20%_25%,rgba(14,165,233,0.28),transparent_62%),radial-gradient(900px_520px_at_85%_70%,rgba(56,189,248,0.18),transparent_65%)]" />

      {/* Subtle vignette */}
      <div className="absolute inset-0 shadow-[inset_0_0_220px_rgba(0,0,0,0.22)]" />
    </div>
  );
}