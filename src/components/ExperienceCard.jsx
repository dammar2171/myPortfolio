import "../css/ExperiencePage.css";
import { FaLocationDot } from "react-icons/fa6";
import { MdDateRange } from "react-icons/md";
import { GrOrganization } from "react-icons/gr";
import { FaUser } from "react-icons/fa";
import { GiLaptop } from "react-icons/gi";

const timelineData = [
  {
    heading: "Intern | Full Stack Developer (MERN)",
    year: "2026",
    organization: "Code IT",
    location: "Dharan, Sunsari",
    description:
      "Worked as a MERN Stack intern from August to November 2026. Gained practical experience building frontends with React and Next.js, backends with Node.js and Express, and managing data with MongoDB, along with full stack integration, debugging and deployment.",
    secondHeading: "Key Achievement",
    keys: {
      first: "Built Full Stack Development Skills",
      second: "Practiced Frontend and Backend Integration",
      third: "Improved Debugging and Teamwork",
    },
    thirdHeading: "Tools And Methods",
    tags: {
      first: "React & Next.js",
      second: "Node.js & Express",
      third: "MongoDB",
      fourth: "Git & GitHub",
      fifth: "Vercel / Netlify / Render",
    },
  },
  {
    heading: "Intern | IT Department",
    year: "2026",
    organization: "Bedkot Municipality",
    location: "Sisaiya, Kanchanpur",
    description:
      "Worked as an IT intern from June to September 2026. Managed the biometric e-attendance system, supported the municipal website and e-governance portals, and helped office staff solve hardware, software and network issues.",
    secondHeading: "Key Achievement",
    keys: {
      first: "Managed the E-Attendance System",
      second: "Supported E-Governance Services",
      third: "Resolved Day-to-Day IT Issues",
    },
    thirdHeading: "Tools And Methods",
    tags: {
      first: "Biometric Attendance",
      second: "Website Management",
      third: "E-Governance Portals",
      fourth: "Technical Support",
      fifth: "Documentation",
    },
  },
  {
    heading: "Educator | Teaching Programming ",
    year: "2025",
    organization: "Araniko Secondary School",
    location: "Bedkot-03, Kanchanpur",
    description:
      "Taught computer fundamentals, QBASIC programming, HTML, and networking to secondary students. Focused on practical learning, regular assessments, and exam preparation to build digital skills and logical thinking.",
    secondHeading: "Key Achievement",
    keys: {
      first: "Developed Practical Programming Skills",
      second: "Improved Exam Performance",
      third: "Organized Tech Activities",
    },
    thirdHeading: "Tools And Methods",
    tags: {
      first: "Lesson Planning",
      second: "Classroom Activities",
      third: "Student Assignment",
      fourth: "BlackBoard Teaching",
      fifth: "Workshops",
    },
  },
  {
    heading: "Developer | Website Developer ",
    year: "2025",
    organization: "CraftSea",
    location: "Kalwapur, Kanchanpur",
    description:
      "I began exploring WordPress out of curiosity, starting with simple blog customization. Over time, I learned to create full websites using themes and plugins. I gradually moved on to customizing layouts with Elementor and writing basic PHP for more control. WordPress helped me understand content management, responsive design, and website deployment. It was my first step into web development and laid the foundation for my interest in building dynamic websites.",
    secondHeading: "Key Achievement",
    keys: {
      first: "Built Fully Functional Websites",
      second: "Learned Theme & Plugin Customization",
      third: "Improved Web Development Skills",
    },
    thirdHeading: "Tools And Methods",
    tags: {
      first: "Elementor",
      second: "WordPress Dashboard",
      third: "Theme Customization",
      fourth: "Plugin Integration",
      fifth: "Responsive Design",
    },
  },
];

const ExperienceCard = () => {
  return (
    <div className="main-card-experience">
      {timelineData.map((item, index) => (
        <article className="card-experience surface-card" key={index}>
          <h3 className="experience-title">{item.heading}</h3>
          <div className="addresses">
            <span>
              <MdDateRange aria-hidden="true" />
              {item.year}
            </span>
            <span>
              <GrOrganization aria-hidden="true" />
              {item.organization}
            </span>
            <span>
              <FaLocationDot aria-hidden="true" />
              {item.location}
            </span>
          </div>
          <div className="line-experience"></div>
          <p className="experience-desc">{item.description}</p>
          <h4 className="experience-key">
            <FaUser aria-hidden="true" />
            {item.secondHeading}
          </h4>
          <ul className="experience-ul">
            <li>{item.keys.first}</li>
            <li>{item.keys.second}</li>
            <li>{item.keys.third}</li>
          </ul>
          <h4 className="experience-key">
            <GiLaptop aria-hidden="true" />
            {item.thirdHeading}
          </h4>
          <div className="technology-experience">
            <span className="tag">{item.tags.first}</span>
            <span className="tag">{item.tags.second}</span>
            <span className="tag">{item.tags.third}</span>
            <span className="tag">{item.tags.fourth}</span>
            <span className="tag">{item.tags.fifth}</span>
          </div>
        </article>
      ))}
    </div>
  );
};

export default ExperienceCard;
