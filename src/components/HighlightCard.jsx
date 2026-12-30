const HighlightCard = ({ highlight }) => {
  const Icon = highlight.icon;

  return (
    <article className="highlight-card surface-card" data-accent={highlight.accent}>
      <span className="highlight-icon" aria-hidden="true">
        <Icon />
      </span>
      <div className="highlight-content">
        <h3 className="highlight-title">{highlight.title}</h3>
        <p className="highlight-subtitle">{highlight.subtitle}</p>
        <p className="highlight-description">{highlight.description}</p>
      </div>
    </article>
  );
};

export default HighlightCard;
