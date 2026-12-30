import { FaFolderOpen } from "react-icons/fa";
import CardProject from "./CardProject";
import { HiChatBubbleBottomCenterText } from "react-icons/hi2";
import "../css/ProjectPage.css";

const ProjectPage = ({ setActive }) => {
  return (
    <div className="project-page">
      <header className="page-header">
        <div className="section-label">
          <FaFolderOpen aria-hidden="true" />
          My Work
        </div>
        <h1 className="section-heading">Featured Projects</h1>
        <p className="section-intro">
          A selection of projects showcasing my skill in web development , design
          and my problem solving skill.
        </p>
      </header>

      <CardProject />

      <div className="contact-card-project surface-card">
        <p id="card-p-project">
          Like what you see? Let's work together in next project.
        </p>
        <button
          type="button"
          id="getintouch-btn"
          className="ui-btn ui-btn-primary"
          onClick={() => setActive("contact")}
        >
          Get in Touch
          <HiChatBubbleBottomCenterText />
        </button>
      </div>
    </div>
  );
};

export default ProjectPage;
