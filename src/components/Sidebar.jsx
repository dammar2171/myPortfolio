import { FaLinkedin, FaGithub, FaInstagram, FaFacebook } from "react-icons/fa";
import { AiFillHome } from "react-icons/ai";
import { MdOutlineDarkMode, MdOutlineLightMode } from "react-icons/md";
import { FaUserAlt, FaFolderOpen } from "react-icons/fa";
import { IoBagAdd, IoSettings } from "react-icons/io5";
import { MdEmail } from "react-icons/md";
import "../css/Sidebar.css";
import profile from "../assets/profile-img.jpg";
import { useTheme } from "../theme/theme.js";

const Sidebar = ({
  active,
  setActive,
  isSidebarOpen,
  setIsSidebarOpen,
}) => {
  const { theme, toggleTheme } = useTheme();

  const handleActive = (buttonName) => {
    setActive(buttonName);
    setIsSidebarOpen(false);
  };

  const buttons = [
    { name: "home", icon: <AiFillHome />, label: "Home" },
    { name: "about", icon: <FaUserAlt />, label: "About" },
    { name: "project", icon: <FaFolderOpen />, label: "Project" },
    { name: "experience", icon: <IoBagAdd />, label: "Experience" },
    { name: "services", icon: <IoSettings />, label: "Services" },
    { name: "contact", icon: <MdEmail />, label: "Contact" },
  ];

  return (
    <aside
      className={`sidebar ${isSidebarOpen ? "open" : ""}`}
      aria-label="Sidebar"
    >
      <div className="profile">
        <img src={profile} alt="Dammar Bhatt" className="profile-img" />
        <div className="profile-terminal">~/dammar $ whoami</div>
        <h2>Dammar_Bhatt</h2>
        <p>(Web Developer)</p>
        <div className="status-line">
          <span className="status-dot" aria-hidden="true" />
          <span>available for work</span>
        </div>
        <div className="line"></div>
      </div>

      <nav className="menu" aria-label="Main navigation">
        {buttons.map((btn) => (
          <button
            key={btn.name}
            type="button"
            className={`sidebar_btn ${active === btn.name ? "active" : ""}`}
            onClick={() => handleActive(btn.name)}
            aria-current={active === btn.name ? "page" : undefined}
          >
            <span className="sidebar-icon" aria-hidden="true">
              {btn.icon}
            </span>
            <span>{btn.label}</span>
          </button>
        ))}
        <div className="line1"></div>
      </nav>

      <div className="social-icons">
        <a
          href="https://www.linkedin.com/in/dammar-bhatt-0a41aa302/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <FaLinkedin />
        </a>
        <a
          href="https://github.com/dammar2171"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <FaGithub />
        </a>
        <a
          href="https://www.instagram.com/dammar.bhatt/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
        >
          <FaInstagram />
        </a>
        <a
          href="https://www.facebook.com/dammar.bhatt.146"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
        >
          <FaFacebook />
        </a>
      </div>

      <button
        type="button"
        className="sidebar_btn_mode"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      >
        {theme === "dark" ? <MdOutlineLightMode /> : <MdOutlineDarkMode />}
        <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
      </button>
    </aside>
  );
};

export default Sidebar;
