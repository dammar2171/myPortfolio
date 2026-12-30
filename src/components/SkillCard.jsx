const SkillCard = ({ skill }) => {
  const Icon = skill.icon;

  return (
    <div className="skill-card">
      <span className="skill-card-icon" aria-hidden="true">
        <Icon />
      </span>
      <div className="skill-card-content">
        <span className="skill-card-name">{skill.name}</span>
        {skill.description && (
          <span className="skill-card-desc">{skill.description}</span>
        )}
      </div>
    </div>
  );
};

export default SkillCard;
