import Section from "../ui/Section.jsx";
import Card from "../ui/Card.jsx";

const items = [
  { title: "Structured Levels", desc: "A clear path from basics to confident swimming." },
  { title: "Calm Coaching", desc: "Friendly guidance that reduces stress and builds trust." },
  { title: "Flexible Scheduling", desc: "After-school and weekend options for busy routines." },
];

export default function Features() {
  return (
    <Section
      eyebrow="Why SwimBright"
      title="Simple, friendly, and progress-focused."
      desc="Clean hierarchy and strong UX flow — perfect for a low-fi submission."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((x) => (
          <Card key={x.title}>
            <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600" />
            <h3 className="mt-4 text-lg font-bold">{x.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{x.desc}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}