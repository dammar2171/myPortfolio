import { IoBagAdd } from "react-icons/io5";
import "../css/ExperiencePage.css";
import ExperienceCard from "./ExperienceCard";
import QualificationCard from "./QualificationCard";

const ExperiencePage = () => {
  return (
    <div className="experience-page">
      <header className="page-header">
        <div className="section-label">
          <IoBagAdd aria-hidden="true" />
          Experience
        </div>
        <h1 className="section-heading">My Journey</h1>
        <p className="section-intro">
          A timeline of my professional experience,education and my growth as
          developer.
        </p>
      </header>

      <ExperienceCard />
      <QualificationCard />
    </div>
  );
};

export default ExperiencePage;
