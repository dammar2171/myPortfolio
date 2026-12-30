import "../css/HomeGreet.css";
import { FaLongArrowAltRight, FaPlay } from "react-icons/fa";
import { FaDownload } from "react-icons/fa6";

const HomeGreet = ({ setActive }) => {
  const downloadResume = () => {
    const link = document.createElement("a");
    link.href = "/myCV.pdf";
    link.download = "myCV.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="home-greet-page">
      <div className="section-label">Welcome to my portfolio</div>

      <div className="hero">
        <p className="hero-eyebrow">Hii, I'm</p>
        <h1 className="home-intro">
          <span id="name">Dammar Bhatt</span>
        </h1>
        <div id="web-developer">
          <span className="terminal-prompt">&gt;</span> Web Developer
        </div>
        <p id="my-intro">
          Hello! I’m Dammar Bhatt, a passionate and creative Web Developer lived
          in Sudurpashchim, Nepal. I specialize in building modern, responsive,
          and user-friendly websites,web application using technologies like
          HTML, CSS, JavaScript, PHP, and React.I love turning ideas into
          functional digital experiences. Whether it's developing interactive
          front-end designs or crafting back-end systems, I strive for clean code
          and efficient performance.
        </p>
      </div>

      <div className="home-btn-group">
        <button
          type="button"
          id="view-work-btn"
          className="ui-btn ui-btn-primary"
          onClick={() => setActive("project")}
        >
          View my work
          <FaLongArrowAltRight />
        </button>
        <button
          type="button"
          id="download-resume-btn"
          className="ui-btn ui-btn-outline"
          onClick={downloadResume}
        >
          <FaDownload />
          Download my resume
        </button>
        <button
          type="button"
          id="lets-talk-btn"
          className="ui-btn ui-btn-ghost"
          onClick={() => setActive("contact")}
        >
          <FaPlay />
          Let's Talk
        </button>
      </div>

      <h5 id="home-quote">
        "Creativity is intelligence having fun." — Albert Einstein
      </h5>
    </section>
  );
};

export default HomeGreet;
