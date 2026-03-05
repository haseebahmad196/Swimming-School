import Section from "../ui/Section.jsx";
import Card from "../ui/Card.jsx";
import Button from "../ui/Button.jsx";

const courses = [
	{
		name: "Starter Splash",
		level: "Beginner",
		detail: "Water comfort, floating basics, and safe breathing habits.",
	},
	{
		name: "Confident Swimmer",
		level: "Intermediate",
		detail: "Stroke refinement, endurance building, and turn techniques.",
	},
	{
		name: "Aqua Advance",
		level: "Advanced",
		detail: "Speed, efficiency, and race-focused training sessions.",
	},
];

export default function CoursePreview() {
	return (
		<Section
			eyebrow="Courses"
			title="Choose the right level for your swim journey."
			desc="Small groups, clear progression, and supportive coaching in every class."
		>
			<div className="grid gap-4 md:grid-cols-3">
				{courses.map((course) => (
					<Card key={course.name}>
						<p className="text-xs font-semibold uppercase tracking-wide text-cyan-700">
							{course.level}
						</p>
						<h3 className="mt-2 text-lg font-bold">{course.name}</h3>
						<p className="mt-2 text-sm text-slate-600">{course.detail}</p>
						<div className="mt-4">
							<Button className="w-full">View Details</Button>
						</div>
					</Card>
				))}
			</div>
		</Section>
	);
}
