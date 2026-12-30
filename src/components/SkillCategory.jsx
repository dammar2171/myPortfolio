import SkillCard from "./SkillCard";

const SkillCategory = ({ category, index }) => {
  const CategoryIcon = category.icon;
  const headingId = `skill-category-${category.id}`;

  return (
    <article
      className="skill-category surface-card"
      aria-labelledby={headingId}
    >
      <header className="skill-category-header">
        <div className="skill-category-title-row">
          <span className="category-icon" aria-hidden="true">
            <CategoryIcon />
          </span>
          <span className="category-index" aria-hidden="true">
            {String(index + 1).padStart(2, "0")} //
          </span>
          <h3 id={headingId} className="skill-category-title">
            {category.title}
          </h3>
          <span
            className="category-count"
            aria-label={`${category.skills.length} technologies`}
          >
            [{String(category.skills.length).padStart(2, "0")}]
          </span>
        </div>
        <p className="skill-category-subtitle">{category.subtitle}</p>
      </header>
      <div className="skill-grid">
        {category.skills.map((skill) => (
          <SkillCard key={skill.name} skill={skill} />
        ))}
      </div>
    </article>
  );
};

export default SkillCategory;
