import "../css/ProgressiveBar.css";

const skills = [
  { name: "C", level: 85 },
  { name: "Java", level: 80 },
  { name: "HTML,CSS", level: 80 },
  { name: "WordPress", level: 85 },
  { name: "JavaScript", level: 90 },
  { name: "PHP", level: 70 },
  { name: "React JS", level: 95 },
  { name: "Bootstrap", level: 90 },
];

const ProgressiveBar = () => {
  return (
    <div className="prograssivebar-container">
      {skills.map((skill) => (
        <div className="progressive-label" key={skill.name}>
          <div className="label-label">
            <h5>{skill.name}</h5>
            <span>{skill.level}%</span>
          </div>
          <div className="skill-track">
            <div
              className="progressive-bar"
              style={{ width: `${skill.level}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProgressiveBar;
