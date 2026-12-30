import "../css/AboutPage.css";
import { FaUser } from "react-icons/fa";
import LoveCard from "./LoveCard";
import PersonalHighlights from "./PersonalHighlights";
import TechnicalSkills from "./TechnicalSkills";
import { useState, useEffect } from "react";

const targets = {
  projects: 10,
  years: 1,
  clients: 10,
  satisfaction: 100,
};

const AboutPage = ({ active }) => {
  const [projectsCount, setProjectsCount] = useState(0);
  const [yearsCount, setYearsCount] = useState(0);
  const [clientsCount, setClientsCount] = useState(0);
  const [satisfactionCount, setSatisfactionCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    const animateCount = (target, setter) => {
      let start = 0;
      const duration = 3000;
      const intervalTime = 100;
      const increment = Math.ceil(target / (duration / intervalTime));

      const interval = setInterval(() => {
        start += increment;
        if (start >= target) {
          setter(target);
          clearInterval(interval);
        } else {
          setter(start);
        }
      }, intervalTime);

      return () => clearInterval(interval);
    };

    const cleanups = [
      animateCount(targets.projects, setProjectsCount),
      animateCount(targets.years, setYearsCount),
      animateCount(targets.clients, setClientsCount),
      animateCount(targets.satisfaction, setSatisfactionCount),
    ];

    return () => cleanups.forEach((cleanup) => cleanup());
  }, [active]);

  return (
    <div className="about-page">
      <header className="page-header">
        <div className="section-label">
          <FaUser aria-hidden="true" />
          About me
        </div>
        <h1 className="section-heading">Know Me Better</h1>
        <p className="section-intro">
          I'm a passionate developer dedicated to crafting innovatice and
          seamless web experience.
        </p>
      </header>

      <div className="about-grid">
        <div className="about-journey surface-card">
          <div className="top-section">
            <FaUser aria-hidden="true" />
            My Story
          </div>
          <hr className="section-divider" />
          <p id="story">
            Hi, I'm <b>Dammar Bhatt</b>, a passionate web developer from
            Mahendranagar, Nepal, driven by a curiosity for technology and a
            passion for building meaningful digital experiences. My journey
            started with HTML, CSS, and JavaScript and has grown into exploring
            modern frontend and backend technologies, including React, Next.js,
            Node.js, Express.js, and MongoDB. I'm currently pursuing my studies
            at Janajyoti Multiple Campus and serving as the{" "}
            <b>Secretary of IICC (Innovative Idea with Code Club)</b>, where I
            continue developing my leadership, teamwork, and technical skills.
            <br />
            <br />
            I enjoy turning ideas into practical digital solutions through
            creative problem-solving and thoughtful design. One of my notable
            projects is <b>Notepy</b>, a notes-sharing platform designed to make
            educational resources more accessible to students. Beyond coding,
            I'm passionate about learning new technologies, collaborating with
            others, and continuously improving my skills. My goal is to grow as
            a full-stack developer and build impactful digital products that
            make a difference.
          </p>
        </div>
        <div className="quick-fact surface-card">
          <div className="top-section">Quick Facts</div>
          <hr className="section-divider" />
          <div className="fact">
            <div className="fact-fact">
              {projectsCount} + <span className="fact-fact-name">Projects</span>
            </div>
            <div className="fact-fact">
              {yearsCount} + <br />
              <span className="fact-fact-name">Years</span>
            </div>
            <div className="fact-fact">
              {clientsCount} + <span className="fact-fact-name">Clients</span>
            </div>
            <div className="fact-fact">
              {satisfactionCount} %{" "}
              <span className="fact-fact-name">Satisfaction</span>
            </div>
          </div>
        </div>
      </div>

      <PersonalHighlights />

      <TechnicalSkills />

      <section className="page-section">
        <h2 className="subsection-heading">What I Love</h2>
        <LoveCard />
      </section>
    </div>
  );
};

export default AboutPage;
