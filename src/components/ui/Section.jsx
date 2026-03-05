import Container from "../layout/Container.jsx";

export default function Section({ eyebrow, title, desc, children, className = "" }) {
  return (
    <section className={"py-12 md:py-16 " + className}>
      <Container>
        {(eyebrow || title || desc) && (
          <div className="mb-8 max-w-2xl">
            {eyebrow && <div className="text-sm font-semibold text-cyan-700">{eyebrow}</div>}
            {title && <h2 className="mt-2 text-3xl font-extrabold tracking-tight">{title}</h2>}
            {desc && <p className="mt-3 text-slate-600">{desc}</p>}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}