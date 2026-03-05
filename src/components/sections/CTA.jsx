import Section from "../ui/Section.jsx";
import Card from "../ui/Card.jsx";
import Button from "../ui/Button.jsx";

export default function CTA() {
  return (
    <Section className="pb-20">
      <Card className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-50 to-blue-50" />
        <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="text-sm font-semibold text-cyan-700">Ready to start?</div>
            <h3 className="mt-2 text-2xl font-extrabold tracking-tight">
              Book a trial lesson and get a level recommendation.
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              One message — we suggest the best course based on your goal.
            </p>
          </div>
          <Button>Contact & Booking</Button>
        </div>
      </Card>
    </Section>
  );
}