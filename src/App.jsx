import { useEffect, useState } from "react";
import {
  BriefcaseBusiness,
  Building2,
  Code2,
  DatabaseZap,
  Download,
  FileUp,
  GraduationCap,
  LayoutDashboard,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  RefreshCcw,
  Send,
  ShieldCheck,
  Sun,
  UsersRound,
  X,
} from "lucide-react";
import cvFile from "../New CV juni 2026.pdf?url";
import citibankLogo from "../img/citibank.png";
import danamonLogo from "../img/danamon.png";
import glintsLogo from "../img/company/glints.png";
import heroBg from "../img/hero-bg.png";
import lyridLogo from "../img/company/lyrid.svg";
import profilePhoto from "../img/img-2.jpg";
import sjmLogo from "../img/sjm.png";
import telkomsigmaLogo from "../img/company/telkomsigma.png";

const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT || "";

const navItems = [
  { href: "#home", label: "Home" },
  { href: "#profile", label: "Profile" },
  { href: "#services", label: "Services" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

const emailHref =
  "mailto:gerryajie@gmail.com?subject=Portfolio%20Inquiry%20-%20Gerry%20Ajie%20Pratama";
const emailPageHref = "#email";

const highlights = [
  {
    icon: GraduationCap,
    title: "Technical Education",
    text: "S1 Information Technology from STIMIK Tulus Cendikia, strengthened by Glints Academy backend training.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Fullstack Delivery",
    text: "Delivering React, Vue, Node.js, Express, REST API, microservices, Oracle, PostgreSQL, MongoDB, and Elasticsearch solutions.",
  },
  {
    icon: UsersRound,
    title: "Tech Leadership",
    text: "Leading architecture decisions, sprint coordination, code reviews, and mentoring for enterprise application teams.",
  },
  {
    icon: Building2,
    title: "Enterprise Systems",
    text: "Experienced across Telkom Group platforms, supply chain tools, partner management, procurement, and digital review workflows.",
  },
];

const experiences = [
  {
    role: "Tech Lead - SCMT Application",
    company: "Telkomsigma",
    period: "Jan 2025 - Present",
    image: telkomsigmaLogo,
    logoTone: "dark",
    detail:
      "Leading SCMT technical development across React, Node.js, Python, Apache Airflow, Oracle, and PostgreSQL.",
  },
  {
    role: "Software Engineer - PRM & Digital Platforms",
    company: "Telkomsigma",
    period: "Oct 2022 - Dec 2024",
    image: telkomsigmaLogo,
    logoTone: "dark",
    detail:
      "Built PRM, MyTensPartner, Supplier Management, DigiReview, user management services, REST APIs, and microservice integrations.",
  },
  {
    role: "Backend Developer",
    company: "Lyrid",
    period: "Mar 2022 - Sep 2022",
    image: lyridLogo,
    logoTone: "dark",
    detail:
      "Developed backend REST APIs with TypeScript, Express.js, and Sequelize, while supporting Vue.js web implementation.",
  },
  {
    role: "Backend Developer Trainee",
    company: "Glints Academy Batch 15",
    period: "Oct 2021 - Feb 2022",
    image: glintsLogo,
    detail:
      "Built ChefBox using Node.js, Express.js, and Sequelize, and served as Scrum Master for a 9-person team.",
  },
  {
    role: "Operational Manager",
    company: "PT. Sulung Jaya Mandiri",
    period: "Jun 2016 - Jun 2021",
    image: sjmLogo,
    detail:
      "Oversaw sales, collection, and administrative operations while reporting directly to CEO and Board of Directors.",
  },
  {
    role: "Credit Officer",
    company: "PT. Bank Danamon Indonesia",
    period: "Jun 2014 - May 2016",
    image: danamonLogo,
    detail:
      "Handled micro lending surveys up to IDR 2 billion, analysis reports, discount approvals, and rescheduling.",
  },
  {
    role: "Credit Management Officer",
    company: "Citibank",
    period: "Jun 2009 - May 2014",
    image: citibankLogo,
    detail:
      "Managed delinquent accounts, regional performance reporting, and cross-group collection coordination.",
  },
];

const projects = [
  {
    name: "SCMT - Supply Chain Management Tool",
    category: "Enterprise App",
    stack: ["React", "Node.js", "Python", "Airflow", "Oracle", "PostgreSQL"],
    problem: "Telkom Group needed a supply chain platform with reliable data movement across operational systems.",
    build: "Led architecture, full-stack delivery, ETL pipelines, and database performance work.",
    impact: "Created a stronger technical foundation for supply chain workflows and cross-team delivery.",
  },
  {
    name: "PRM MyTensPartner & MyTens Partnership",
    category: "Partner Portal",
    stack: ["React", "Node.js", "Express", "MongoDB", "Redis", "Elasticsearch"],
    problem: "Partner onboarding, contract lifecycle, and performance tracking needed a centralized portal.",
    build: "Built REST APIs, microservice integrations, document storage, and full-text search support.",
    impact: "Helped streamline partner operations for Telkom's enterprise B2B ecosystem.",
  },
  {
    name: "Supplier Management System",
    category: "Workflow System",
    stack: ["Java", "Oracle", "Approval Flow", "OKD"],
    problem: "Vendor and procurement requests were spread across business units and approval paths.",
    build: "Developed centralized vendor data handling and procurement approval workflow integration.",
    impact: "Improved visibility for supplier information and operational approval flow.",
  },
  {
    name: "DigiReview",
    category: "Digital Approval",
    stack: ["Node.js", "Express", "Document Flow", "Internal API"],
    problem: "Internal teams needed a faster way to review and approve business documents.",
    build: "Created digital document review workflows and integrations for internal business units.",
    impact: "Reduced manual coordination by moving document reviews into a structured digital flow.",
  },
];

const services = [
  {
    icon: Code2,
    title: "API & Microservices",
    text: "Design and build REST APIs, service integrations, auth flows, and backend modules that are maintainable after handoff.",
  },
  {
    icon: LayoutDashboard,
    title: "Dashboard & Internal Tools",
    text: "Create admin panels, reporting dashboards, partner portals, and operational tools for teams that need clearer workflows.",
  },
  {
    icon: DatabaseZap,
    title: "ETL & Data Migration",
    text: "Build data sync jobs, Oracle-to-PostgreSQL pipelines, scheduled tasks, and database performance improvements.",
  },
  {
    icon: RefreshCcw,
    title: "Refactor & Stabilization",
    text: "Clean up legacy code, improve API structure, organize data models, and make existing systems easier to extend.",
  },
];

const freelanceOffers = [
  "API & microservice development",
  "Dashboard and internal tools",
  "ETL and database migration",
  "Legacy system refactor",
];

const skills = [
  "JavaScript",
  "TypeScript",
  "Python",
  "SQL",
  "React.js",
  "Vue.js",
  "Node.js",
  "Express.js",
  "Microservices",
  "REST API",
  "PostgreSQL",
  "Oracle",
  "MongoDB",
  "Elasticsearch",
  "Apache Airflow",
  "Docker",
  "GitLab CI/CD",
  "Cloud Services",
  "Sequelize",
  "Mongoose",
  "Agile / Scrum",
  "Code Review",
];

const contacts = [
  { icon: Phone, label: "WhatsApp", value: "+62 895 1997 5297", href: "https://wa.me/6289519975297" },
  { icon: Mail, label: "Email", value: "gerryajie@gmail.com", href: "mailto:gerryajie@gmail.com" },
  { icon: MapPin, label: "Location", value: "Tangerang, Banten, Indonesia" },
];

const socials = [
  { label: "LinkedIn", href: "https://linkedin.com/in/gerryajie" },
  { label: "GitLab", href: "https://gitlab.com/gerryajie" },
  { label: "Certificates", href: "https://bit.ly/3JIf6oP" },
  { label: "HackerRank", href: "https://bit.ly/3sRxk1n" },
];

const heroStats = [
  { value: "4+", label: "Years engineering" },
  { value: "5+", label: "Telkom platforms" },
  { value: "10+", label: "Feature enhancements" },
];

const heroProofs = [
  { icon: ShieldCheck, text: "Enterprise systems" },
  { icon: DatabaseZap, text: "Data-heavy workflows" },
  { icon: UsersRound, text: "Team leadership" },
];

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      GA
    </span>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [emailForm, setEmailForm] = useState({
    name: "",
    email: "",
    projectType: "API & microservice development",
    timeline: "",
    message: "",
    attachments: [],
  });
  const [emailStatus, setEmailStatus] = useState({
    type: "idle",
    message: "",
  });

  useEffect(() => {
    const handleScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

      setScrolled(window.scrollY > 80);
      setScrollProgress(Math.min(100, Math.max(0, progress)));
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
  }, [darkMode]);

  useEffect(() => {
    const revealItems = document.querySelectorAll(
      [
        ".section-heading",
        ".profile-grid",
        ".service-card",
        ".experience-card",
        ".projects-header-row",
        ".project-card",
        ".freelance-strip",
        ".highlight-card",
        ".skill-list span",
        ".contact-cta",
        ".contact-card",
        ".email-panel",
        ".proof-pill",
      ].join(",")
    );

    document.body.classList.add("motion-ready");

    if (!("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return () => document.body.classList.remove("motion-ready");
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 }
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => {
      observer.disconnect();
      document.body.classList.remove("motion-ready");
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const updateEmailForm = (field, value) => {
    setEmailForm((current) => ({ ...current, [field]: value }));
    if (emailStatus.type !== "idle") {
      setEmailStatus({ type: "idle", message: "" });
    }
  };
  const updateAttachments = (files) => {
    setEmailForm((current) => ({ ...current, attachments: Array.from(files) }));
    if (emailStatus.type !== "idle") {
      setEmailStatus({ type: "idle", message: "" });
    }
  };

  const handleEmailSubmit = async (event) => {
    event.preventDefault();
    const formElement = event.currentTarget;

    if (!formspreeEndpoint || formspreeEndpoint.includes("YOUR_FORM_ID")) {
      setEmailStatus({
        type: "error",
        message: "Formspree endpoint belum dikonfigurasi. Isi VITE_FORMSPREE_ENDPOINT di .env.local.",
      });
      return;
    }

    const buildTextPayload = (includeAttachmentNote = false) => {
      const payload = new URLSearchParams();
      payload.append("name", emailForm.name);
      payload.append("email", emailForm.email);
      payload.append("_replyto", emailForm.email);
      payload.append("_subject", `Portfolio Inquiry - ${emailForm.projectType}`);
      payload.append("projectType", emailForm.projectType);
      payload.append("timeline", emailForm.timeline || "Not specified");
      payload.append("message", emailForm.message);

      if (includeAttachmentNote && emailForm.attachments.length) {
        payload.append(
          "attachmentNote",
          `Files selected but not uploaded by Formspree plan: ${emailForm.attachments
            .map((file) => file.name)
            .join(", ")}`
        );
      }

      return payload;
    };

    const formData = new FormData();
    formData.append("name", emailForm.name);
    formData.append("email", emailForm.email);
    formData.append("_replyto", emailForm.email);
    formData.append("_subject", `Portfolio Inquiry - ${emailForm.projectType}`);
    formData.append("projectType", emailForm.projectType);
    formData.append("timeline", emailForm.timeline || "Not specified");
    formData.append("message", emailForm.message);
    emailForm.attachments.forEach((file) => {
      formData.append("attachments", file);
    });

    setEmailStatus({ type: "submitting", message: "Sending your inquiry..." });

    try {
      const submitToFormspree = async (payload) => {
        const response = await fetch(formspreeEndpoint, {
        method: "POST",
        body: payload,
        headers: {
          Accept: "application/json",
        },
        });
        let data = null;

        try {
          data = await response.json();
        } catch (jsonError) {
          data = null;
        }

        return { response, data };
      };

      let { response, data } = emailForm.attachments.length
        ? await submitToFormspree(formData)
        : await submitToFormspree(buildTextPayload());

      if (!response.ok && emailForm.attachments.length) {
        ({ response, data } = await submitToFormspree(buildTextPayload(true)));
      }

      if (!response.ok) {
        const formspreeMessage =
          data?.errors?.map((error) => error.message).filter(Boolean).join(" ") ||
          data?.error ||
          "Formspree rejected the submission.";
        throw new Error(formspreeMessage);
      }

      setEmailForm({
        name: "",
        email: "",
        projectType: "API & microservice development",
        timeline: "",
        message: "",
        attachments: [],
      });
      formElement.reset();
      setEmailStatus({
        type: "success",
        message: emailForm.attachments.length
          ? "Inquiry sent. File names were included; I will reply if I need the attachments."
          : "Inquiry sent. I will reply to your email with the next step.",
      });
    } catch (error) {
      setEmailStatus({
        type: "error",
        message: `Submission failed. ${error.message || "Please try again or use the direct email link."}`,
      });
    }
  };

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <a className="brand" href="#home" onClick={closeMenu}>
          <BrandMark />
          <span className="brand-text">Gerry Ajie Pratama</span>
        </a>

        <nav className={menuOpen ? "is-open" : ""} aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <a className="email-nav" href={emailPageHref} onClick={closeMenu}>
            <Mail size={16} />
            Email Me
          </a>
        </nav>

        <div className="header-actions">
          <button
            className="icon-button"
            type="button"
            aria-label={darkMode ? "Use light mode" : "Use dark mode"}
            title={darkMode ? "Light mode" : "Dark mode"}
            onClick={() => setDarkMode((value) => !value)}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            className="icon-button menu-button"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            title={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        <span
          className="scroll-progress"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
          aria-hidden="true"
        />
      </header>

      <main>
        <section id="home" className="hero-section" style={{ "--hero-image": `url(${heroBg})` }}>
          <div className="hero-backdrop" />
          <div className="hero-orbit hero-orbit-one" />
          <div className="hero-orbit hero-orbit-two" />
          <div className="hero-content">
            <p className="eyebrow">Freelance Fullstack Engineer | Tech Lead</p>
            <h1>I build APIs, dashboards, and internal tools that teams can trust.</h1>
            <p className="hero-copy">
              I help teams turn messy workflows into reliable web systems using
              React, Node.js, Python, PostgreSQL, Oracle, and automation pipelines.
            </p>
            <div className="hero-proof" aria-label="Professional focus areas">
              {heroProofs.map(({ icon: Icon, text }) => (
                <span className="proof-pill" key={text}>
                  <Icon size={16} />
                  {text}
                </span>
              ))}
            </div>
            <div className="hero-actions">
              <a className="primary-button" href={emailPageHref}>
                <Mail size={19} />
                Hire Me
              </a>
              <a className="secondary-button" href="#services">
                View Services
              </a>
              <a className="ghost-button" href={cvFile} download>
                <Download size={19} />
                Download CV
              </a>
            </div>
            <div className="hero-stats" aria-label="Portfolio highlights">
              {heroStats.map((stat) => (
                <div className="hero-stat" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="profile" className="section profile-section">
          <div className="section-heading">
            <p className="eyebrow">Profile</p>
            <h2>Technical leadership for enterprise platforms that need to move cleanly.</h2>
          </div>
          <div className="profile-grid">
            <div className="portrait">
              <img src={profilePhoto} alt="Gerry Ajie Pratama" />
              <div className="portrait-badge">
                <span>Available</span>
                Enterprise fullstack roles
              </div>
            </div>
            <div className="profile-copy">
              <h3>About Me</h3>
              <p>
                I currently lead technical development for the SCMT application at
                Telkomsigma, covering architecture, cross-functional coordination,
                full-stack delivery, ETL pipelines, and database performance work.
              </p>
              <p>
                I have delivered multiple Telkom Group platforms including PRM
                MyTensPartner, MyTens Partnership, Supplier Management, and
                DigiReview, with experience across REST APIs, microservices,
                document search, procurement workflows, and partner portals.
              </p>
              <div className="quote">
                Bahasa Indonesia: Native / Fluent. English: Professional Working Proficiency.
              </div>
              <a className="profile-email" href={emailPageHref}>
                <Mail size={18} />
                Email Me
              </a>
            </div>
          </div>
        </section>

        <section id="services" className="section services-section">
          <div className="section-heading">
            <p className="eyebrow">Freelance Services</p>
            <h2>Focused technical help for teams that need delivery, not noise.</h2>
          </div>
          <div className="service-grid">
            {services.map(({ icon: Icon, title, text }) => (
              <article className="service-card" key={title}>
                <div className="service-icon">
                  <Icon size={26} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section experience-section">
          <div className="section-heading compact">
            <p className="eyebrow">Experience</p>
            <h2>Career Journey</h2>
          </div>
          <div className="experience-list">
            {experiences.map((item) => (
              <article className="experience-card" key={`${item.company}-${item.role}`}>
                <div className={`company-mark ${item.logoTone === "dark" ? "logo-dark" : ""}`}>
                  {item.image ? (
                    <img src={item.image} alt={`${item.company} logo`} />
                  ) : (
                    <Building2 size={42} aria-hidden="true" />
                  )}
                </div>
                <div>
                  <p className="period">{item.period}</p>
                  <h3>{item.role}</h3>
                  <p>{item.company}</p>
                  <p className="experience-detail">{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section projects-section">
          <div className="projects-header-row">
            <div className="section-heading compact-left">
              <p className="eyebrow">Selected Work</p>
              <h2>Enterprise experience, freelance-ready delivery.</h2>
            </div>
            <a className="mini-cta" href={emailPageHref}>
              <Mail size={18} />
              Discuss a Project
            </a>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.name}>
                <div>
                  <span className="project-category">{project.category}</span>
                  <h3>{project.name}</h3>
                </div>
                <div className="case-study">
                  <p><span>Problem</span>{project.problem}</p>
                  <p><span>Build</span>{project.build}</p>
                  <p><span>Impact</span>{project.impact}</p>
                </div>
                <div className="project-stack" aria-label={`${project.name} stack`}>
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="freelance-strip">
            <p>Available for focused freelance work</p>
            <div>
              {freelanceOffers.map((offer) => (
                <span key={offer}>{offer}</span>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="section skills-section">
          <div className="section-heading">
            <p className="eyebrow">Capabilities</p>
            <h2>Technical foundation with team and business context.</h2>
          </div>
          <div className="highlight-grid">
            {highlights.map(({ icon: Icon, title, text }) => (
              <article className="highlight-card" key={title}>
                <Icon size={28} />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="skill-list" aria-label="Skills">
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </section>

        <section id="email" className="section email-section">
          <div className="section-heading">
            <p className="eyebrow">Email Me</p>
            <h2>Tell me what you want to build, and I will respond with the cleanest next step.</h2>
          </div>
          <div className="email-panel">
            <div className="email-intro">
              <h3>Project Inquiry</h3>
              <p>
                Share the workflow, current stack, users, and target timeline. This form
                prepares an email so the conversation starts with useful context.
              </p>
              <div className="email-direct">
                <span>Direct email</span>
                <a href="mailto:gerryajie@gmail.com">gerryajie@gmail.com</a>
              </div>
            </div>
            <form className="email-form" onSubmit={handleEmailSubmit}>
              <label>
                Name
                <input
                  type="text"
                  value={emailForm.name}
                  onChange={(event) => updateEmailForm("name", event.target.value)}
                  placeholder="Your name"
                  required
                />
              </label>
              <label>
                Reply Email
                <input
                  type="email"
                  value={emailForm.email}
                  onChange={(event) => updateEmailForm("email", event.target.value)}
                  placeholder="you@company.com"
                  required
                />
              </label>
              <label>
                Project Type
                <select
                  value={emailForm.projectType}
                  onChange={(event) => updateEmailForm("projectType", event.target.value)}
                >
                  {freelanceOffers.map((offer) => (
                    <option key={offer} value={offer}>
                      {offer}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Timeline
                <input
                  type="text"
                  value={emailForm.timeline}
                  onChange={(event) => updateEmailForm("timeline", event.target.value)}
                  placeholder="Example: 2-4 weeks"
                />
              </label>
              <label className="message-field">
                Brief
                <textarea
                  value={emailForm.message}
                  onChange={(event) => updateEmailForm("message", event.target.value)}
                  placeholder="Describe the problem, users, current tools, and expected output."
                  rows="7"
                  required
                />
              </label>
              <label className="attachment-field">
                Attachment or Photo
                <span className="file-upload">
                  <FileUp size={18} />
                  <span>
                    {emailForm.attachments.length
                      ? `${emailForm.attachments.length} file selected`
                      : "Choose files or photos"}
                  </span>
                  <input
                    type="file"
                    multiple
                    accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.csv,.txt"
                    onChange={(event) => updateAttachments(event.target.files)}
                  />
                </span>
                {emailForm.attachments.length > 0 ? (
                  <span className="file-list">
                    {emailForm.attachments.map((file) => (
                      <span key={`${file.name}-${file.size}`}>{file.name}</span>
                    ))}
                  </span>
                ) : null}
                <span className="field-note">
                  Upload works on supported Formspree plans. If upload is unavailable, the inquiry still sends with file names included.
                </span>
              </label>
              {emailStatus.message ? (
                <p className={`form-status ${emailStatus.type}`} role="status">
                  {emailStatus.message}
                </p>
              ) : null}
              <button
                className="primary-button email-submit"
                type="submit"
                disabled={emailStatus.type === "submitting"}
              >
                <Send size={18} />
                {emailStatus.type === "submitting" ? "Sending..." : "Send Inquiry"}
              </button>
            </form>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="contact-cta">
            <p className="eyebrow">Start a Project</p>
            <h2>Have an API, dashboard, or internal system to build?</h2>
            <p>
              Send a short brief about the workflow, users, timeline, and current
              technical stack. I will respond with the cleanest next step.
            </p>
            <div className="contact-actions">
              <a className="primary-button" href={emailPageHref}>
                <Mail size={20} />
                Email Me
              </a>
              <a className="secondary-contact-button" href="https://linkedin.com/in/gerryajie" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>
          </div>
          <div className="contact-grid">
            {contacts.map(({ icon: Icon, label, value, href }) => (
              <article className="contact-card" key={`${label}-${value}`}>
                <Icon size={23} />
                <div>
                  <p>{label}</p>
                  {href ? <a href={href}>{value}</a> : <strong>{value}</strong>}
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <div>
          <a className="brand" href="#home">
            <BrandMark />
            <span className="brand-text">Gerry Ajie Pratama</span>
          </a>
          <p>Portfolio</p>
        </div>
        <div className="social-links">
          {socials.map((item) => (
            <a key={item.href} href={item.href} target="_blank" rel="noreferrer">
              {item.label}
            </a>
          ))}
        </div>
        <p className="copyright">Copyright 2026 Gerry. All rights reserved.</p>
      </footer>
    </>
  );
}
