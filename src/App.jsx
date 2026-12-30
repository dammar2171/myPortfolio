import { useState, useEffect } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import HomeGreet from "./components/HomeGreet";
import AboutPage from "./components/AboutPage";
import ProjectPage from "./components/ProjectPage";
import ExperiencePage from "./components/ExperiencePage";
import ContactPage from "./components/ContactPage";
import ServicePage from "./components/ServicePage";

function App() {
  const [active, setActive] = useState("home");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setIsSidebarOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const renderPage = () => {
    switch (active) {
      case "home":
        return <HomeGreet setActive={setActive} />;
      case "about":
        return <AboutPage active={active} />;
      case "project":
        return <ProjectPage setActive={setActive} />;
      case "experience":
        return <ExperiencePage />;
      case "services":
        return <ServicePage setActive={setActive} />;
      case "contact":
        return <ContactPage />;
      default:
        return null;
    }
  };

  return (
    <div className="app-shell">
      <button
        type="button"
        className="menu-toggle"
        onClick={() => setIsSidebarOpen((open) => !open)}
        aria-label={isSidebarOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isSidebarOpen}
      >
        ☰
      </button>

      {isSidebarOpen && (
        <div
          className="overlay"
          onClick={() => setIsSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <Sidebar
        active={active}
        setActive={setActive}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />

      <main
        className={`custom-main-content ${
          isSidebarOpen ? "hide-content" : ""
        }`}
      >
        <div className="content-inner">{renderPage()}</div>
      </main>
    </div>
  );
}

export default App;
