import "../css/ServicePage.css";
import { MdMiscellaneousServices } from "react-icons/md";
import { FaCheck, FaLongArrowAltRight } from "react-icons/fa";
import ProcessCard from "./ProcessCard";

const services = [
  {
    title: "Website Development",
    description:
      "Full-stack website development using HTML, CSS, JavaScript, PHP, and React.",
    features: [
      "Frontend & Backend",
      "Cross-browser Compatibility",
      "Clean Code",
      "Fully Functional",
    ],
  },
  {
    title: "Responsive Design",
    description:
      "Mobile-first, responsive web design that looks great on all screen sizes.",
    features: [
      "Media Queries",
      "Bootstrap/Flexbox",
      "Pixel Perfect UI",
      "Fast Loading",
    ],
  },
  {
    title: "Custom Web Apps",
    description:
      "Develop custom apps like file upload systems, notes apps, or admin panels.",
    features: [
      "User Dashboard",
      "Authentication",
      "PDF/Image Uploads",
      "Role-Based Access",
    ],
  },
  {
    title: "E-commerce Setup",
    description:
      "Online stores with cart, checkout, seller dashboard & payment flow.",
    features: [
      "Product Listing",
      "Cart & Checkout",
      "Order Management",
      "Admin Panel",
    ],
  },
  {
    title: "Bug Fixing & Optimization",
    description:
      "Improve site speed, fix layout or backend errors, and boost SEO.",
    features: [
      "Performance Boost",
      "SEO Friendly",
      "Code Refactoring",
      "Responsive Fixes",
    ],
  },
  {
    title: "Maintenance & Updates",
    description:
      "Ongoing support for your site, including edits, new features, or backups.",
    features: [
      "Content Updates",
      "Security Checks",
      "Backup Management",
      "New Feature Add-ons",
    ],
  },
];

const ServicePage = ({ setActive }) => {
  return (
    <div className="service-page">
      <header className="page-header">
        <div className="section-label">
          <MdMiscellaneousServices aria-hidden="true" />
          Services
        </div>
        <h1 className="section-heading">What Can I Do For You</h1>
        <p className="section-intro">
          From concept to deployment, I offer comprehensive web development
          services to bring your ideas to life.
        </p>
      </header>

      <section className="services-section">
        <div className="services-grid">
          {services.map((service, index) => (
            <article className="service-card surface-card" key={index}>
              <h2>{service.title}</h2>
              <p className="service-desc">{service.description}</p>
              <ul className="features-list">
                {service.features.map((feature, idx) => (
                  <li key={idx}>
                    <FaCheck aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="get-started-btn ui-btn ui-btn-primary"
                onClick={() => setActive("contact")}
              >
                Get Started
                <FaLongArrowAltRight />
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section">
        <h2 className="subsection-heading">My Process</h2>
        <ProcessCard />
      </section>

      <div className="service-contact-container surface-card">
        <h2 id="service-contact-heading">Ready to start your project?</h2>
        <p id="service-contact-para">
          Let's discuss your requirement and create something amazing together.
          I'm here to help bring your vision to life.
        </p>
        <button
          type="button"
          id="service-contact-btn"
          className="ui-btn ui-btn-primary"
          onClick={() => setActive("contact")}
        >
          Start a Conversation
          <FaLongArrowAltRight />
        </button>
      </div>
    </div>
  );
};

export default ServicePage;
