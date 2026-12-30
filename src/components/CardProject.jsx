import "../css/CardProject.css";
import project1 from "../assets/project1.png";
import project11 from "../assets/project11.png";
import project2 from "../assets/project2.png";
import project22 from "../assets/project22.png";
import project3 from "../assets/project3.png";
import project33 from "../assets/project33.png";
import project4 from "../assets/project4.png";
import project44 from "../assets/project44.png";
import project5 from "../assets/project5.png";
import project55 from "../assets/project55.png";

import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "HawakTech Website",
    description:
      "A modern, responsive digital agency website built with Next.js.",
    images: [
      { src: project1, alt: "HawakTech Website preview 1" },
      { src: project11, alt: "HawakTech Website preview 2" },
    ],
    technology: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    liveUrl: "https://hawk-tech-web-od4p.vercel.app/",
    githubUrl: "https://github.com/dammar2171/hawk_tech",
  },
  {
    title: "Hotel Booking Management System",
    description:
      "A full-stack hotel booking platform featuring room search, real-time availability, secure authentication, booking management, and an admin dashboard with analytics.",
    images: [
      { src: project2, alt: "Hotel Booking System preview 1" },
      { src: project22, alt: "Hotel Booking System preview 2" },
    ],
    technology: [
      "React",
      "TypeScript",
      "Bootstrap 5",
      "Node.js",
      "REST API",
      "JWT",
      "Chart.js",
      "CSS",
    ],
    liveUrl: "https://hotel-booking-frontend-peach.vercel.app/",
    githubUrl: "https://github.com/dammar2171/hotel-booking-frontend",
  },
  {
    title: "ShopZone Website",
    description:
      "A multi-vendor e-commerce website built with the MERN stack, where vendors sell products and users buy them.",
    images: [
      { src: project3, alt: "ShopZone Website preview 1" },
      { src: project33, alt: "ShopZone Website preview 2" },
    ],
    technology: ["MongoDB", "Express.js", "React.js", "Node.js", "Zustand"],
    liveUrl: "",
    githubUrl: "https://github.com/sudam-shrestha/team-c-shopzone",
  },
  {
    title: "Resturant Website",
    description: "A modern, responsive resturant website built with WordPress.",
    images: [
      { src: project4, alt: "Resturant Website preview 1" },
      { src: project44, alt: "Resturant Website preview 2" },
    ],
    technology: ["WordPress", "Responsive", "SEO", "Elementor"],
    liveUrl: "https://olamexican.com.au/",
    githubUrl: "",
  },
  {
    title: "Service Website",
    description: "A modern, responsive service website built with WordPress.",
    images: [
      { src: project5, alt: "Service Website preview 1" },
      { src: project55, alt: "Service Website preview 2" },
    ],
    technology: ["WordPress", "Responsive", "SEO", "Elementor"],
    liveUrl: "https://craftersea.com/",
    githubUrl: "",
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
                href={project.liveUrl || undefined}
                target="_blank"
                rel="noopener noreferrer"
                className="project-btn live-demo"
                aria-disabled={!project.liveUrl}
                tabIndex={project.liveUrl ? 0 : -1}
                onClick={project.liveUrl ? undefined : (event) => event.preventDefault()}
                style={!project.liveUrl ? { cursor: "not-allowed" } : undefined}
              >
                <FaExternalLinkAlt />
                Live Demo
              </a>
              <a
                href={project.githubUrl || undefined}
                target="_blank"
                rel="noopener noreferrer"
                className="project-btn github"
                aria-disabled={!project.githubUrl}
                tabIndex={project.githubUrl ? 0 : -1}
                onClick={project.githubUrl ? undefined : (event) => event.preventDefault()}
                style={!project.githubUrl ? { cursor: "not-allowed" } : undefined}
              >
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
