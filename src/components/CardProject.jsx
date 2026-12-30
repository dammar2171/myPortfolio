import "../css/CardProject.css";
import project1 from "../assets/project1.png";
import project11 from "../assets/project11.png";
import project2 from "../assets/project2.png";
import project22 from "../assets/proect22.png";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "Service Website",
    description:
      "A modern, responsive service website built with WordPress.",
    images: [
      { src: project1, alt: "Service Website preview 1" },
      { src: project11, alt: "Service Website preview 2" },
    ],
    technology: ["WordPress", "Responsive", "SEO", "Elementor"],
    liveUrl: "https://craftersea.com/",
  },
  {
    title: "Resturant Website",
    description:
      "A modern, responsive resturant website built with WordPress.",
    images: [
      { src: project2, alt: "Resturant Website preview 1" },
      { src: project22, alt: "Resturant Website preview 2" },
    ],
    technology: ["WordPress", "Responsive", "SEO", "Elementor"],
    liveUrl: "https://olamexican.com.au/",
  },
];

const CardProject = () => {
  return (
    <div className="main-card-project">
      <h2 className="featured-title">Featured Work</h2>
      {projects.map((project, index) => (
        <article className="card-project surface-card" key={project.title}>
          <div className="top-image">
            {project.images.map((image) => (
              <img src={image.src} alt={image.alt} key={image.alt} />
            ))}
          </div>
          <div className="project-body">
            <h3 className="project-title">
              <span className="project-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              {project.title}
            </h3>
            <p className="project-desc">{project.description}</p>
            <div className="technology">
              {project.technology.map((tech) => (
                <span className="tag" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
            <div className="btn-group-project">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-btn live-demo"
              >
                <FaExternalLinkAlt />
                Live Demo
              </a>
              <a href="#" className="project-btn github">
                <FaGithub />
                GitHub
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};

export default CardProject;
