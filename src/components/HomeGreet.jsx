import "../css/HomeGreet.css";
import { FaLongArrowAltRight, FaPlay } from "react-icons/fa";
import { FaDownload } from "react-icons/fa6";

const HomeGreet = ({ setActive }) => {
  const downloadResume = () => {
    const link = document.createElement("a");
    link.href = "/Resume.pdf";
    link.download = "Resume.pdf";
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
          <span className="terminal-prompt">&gt;</span> Full Stack Web Developer
        </div>
        <p id="my-intro">
          Hey, I'm <b>Dammar Bhatt</b>, a passionate Full-Stack Web Developer
          from Mahendranagar, Sudurpashchim, Nepal. I specialize in building
          modern, responsive, and user-friendly web applications using React,
          Next.js, TypeScript, Node.js, Express.js, and MongoDB. I enjoy
          transforming creative ideas into practical digital solutions by
          combining clean code, intuitive user interfaces, and reliable backend
          functionality. Beyond coding, I'm passionate about exploring new
          technologies, solving real-world problems, and continuously improving
          my skills. I'm always eager to embrace new challenges, experiment with
          innovative ideas, and build meaningful digital products that make a
          difference.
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

      <style>{`
        @media (max-width: 768px) {
          .home-greet-page .home-btn-group {
            display: flex;
            justify-content: center;
            align-items: center;
          }
        }
      `}</style>
    </section>
  );
};

export default HomeGreet;
