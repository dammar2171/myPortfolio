import "../css/TechnicalSkills.css";
import SkillCategory from "./SkillCategory";
import { skillCategories } from "../data/skills.js";

const totalSkills = skillCategories.reduce(
  (total, category) => total + category.skills.length,
  0
);

const TechnicalSkills = () => {
  return (
    <section className="page-section technical-skills" id="technical-skills">
      <header className="technical-skills-header">
        <div className="section-label technical-section-label">
          02 // TECHNICAL EXPERTISE
        </div>
        <h2 className="section-heading">My Technical Arsenal</h2>
        <p className="section-intro">
          Technologies, tools, and frameworks I use to transform ideas into
          functional digital experiences.
        </p>
        <div className="skills-terminal-bar">
          <div className="terminal-command">
            <span className="terminal-prompt">$</span>
            <span>cat /developer/skills.json</span>
            <span className="terminal-cursor" aria-hidden="true" />
          </div>
          <div className="skills-meta">
            <span className="status-dot" aria-hidden="true" />
            <span>
              {skillCategories.length} categories · {totalSkills} technologies
            </span>
          </div>
        </div>
      </header>

      <div className="skill-categories">
        {skillCategories.map((category, index) => (
          <SkillCategory
            key={category.id}
            category={category}
            index={index}
          />
        ))}
      </div>
    </section>
  );
};

export default TechnicalSkills;
