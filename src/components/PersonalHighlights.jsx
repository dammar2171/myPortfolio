import { LuCode, LuUsers, LuRocket } from "react-icons/lu";
import "../css/PersonalHighlights.css";
import HighlightCard from "./HighlightCard";

const highlights = [
  {
    id: "developer",
    icon: LuCode,
    title: "Developer",
    subtitle: "Full-Stack Web Development",
    description:
      "Building modern, responsive, and user-friendly web applications using modern frontend and backend technologies.",
    accent: "primary",
  },
  {
    id: "community",
    icon: LuUsers,
    title: "Community",
    subtitle: "Secretary at IICC",
    description:
      "Contributing to the developer community through collaboration, leadership, knowledge sharing, and innovative ideas.",
    accent: "secondary",
  },
  {
    id: "builder",
    icon: LuRocket,
    title: "Builder",
    subtitle: "Projects & Innovation",
    description:
      "Turning ideas into practical digital solutions through creative problem-solving and continuous experimentation.",
    accent: "primary",
  },
];

const PersonalHighlights = () => {
  return (
    <section className="personal-highlights" aria-label="Personal highlights">
      <div className="highlight-grid">
        {highlights.map((highlight) => (
          <HighlightCard key={highlight.id} highlight={highlight} />
        ))}
      </div>
    </section>
  );
};

export default PersonalHighlights;
