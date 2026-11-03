import { useContext, useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faArrowRight, faArrowUp, faBars, faGlobe, faXmark } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";
import { BriefcaseIcon as Briefcase } from "@phosphor-icons/react/dist/csr/Briefcase";
import { DownloadSimpleIcon as DownloadSimple } from "@phosphor-icons/react/dist/csr/DownloadSimple";
import { EnvelopeIcon as Envelope } from "@phosphor-icons/react/dist/csr/Envelope";
import { HouseIcon as House } from "@phosphor-icons/react/dist/csr/House";
import { UserIcon as User } from "@phosphor-icons/react/dist/csr/User";
import { useNavigate } from "react-router-dom";
import { DataContext } from "../context/DataContext.jsx";
import Resume from "../images/Shariq Ali - Resume.pdf";

const Home = () => {
  const homeSection = useRef();
  const aboutSection = useRef();
  const projectsSection = useRef();
  const contactSection = useRef();
  const navLinks = useRef();
  const mobileMenuLinks = useRef();
  const scrollTimeout = useRef(null);

  const navigate = useNavigate();

  const [showAllProjects, setShowAllProjects] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const [skills, projects, loadingProjects] = useContext(DataContext);

  const featuredProjects = projects?.filter((project) => project.featured);

  function activeLinkOnScroll() {
    clearTimeout(scrollTimeout.current);

    scrollTimeout.current = setTimeout(() => {
      if (
        window.scrollY >= 0 &&
        window.scrollY < aboutSection.current.offsetTop - 120
      ) {
        navLinks.current.childNodes.forEach((link) => {
          link.classList.remove("active");
        });
        mobileMenuLinks.current.childNodes.forEach((link) => {
          link.classList.remove("active");
        });
        navLinks.current.childNodes[0].classList.add("active");
        mobileMenuLinks.current.childNodes[0].classList.add("active");
      } else if (
        window.scrollY >= aboutSection.current.offsetTop - 120 &&
        window.scrollY < projectsSection.current.offsetTop - 120
      ) {
        navLinks.current.childNodes.forEach((link) => {
          link.classList.remove("active");
        });
        mobileMenuLinks.current.childNodes.forEach((link) => {
          link.classList.remove("active");
        });
        navLinks.current.childNodes[1].classList.add("active");
        mobileMenuLinks.current.childNodes[1].classList.add("active");
      } else if (
        window.scrollY >= projectsSection.current.offsetTop - 120 &&
        window.scrollY < contactSection.current.offsetTop - 600
      ) {
        navLinks.current.childNodes.forEach((link) => {
          link.classList.remove("active");
        });
        mobileMenuLinks.current.childNodes.forEach((link) => {
          link.classList.remove("active");
        });
        navLinks.current.childNodes[2].classList.add("active");
        mobileMenuLinks.current.childNodes[2].classList.add("active");
      } else if (window.scrollY > contactSection.current.offsetTop - 600) {
        navLinks.current.childNodes.forEach((link) => {
          link.classList.remove("active");
        });
        mobileMenuLinks.current.childNodes.forEach((link) => {
          link.classList.remove("active");
        });
        navLinks.current.childNodes[3].classList.add("active");
        mobileMenuLinks.current.childNodes[3].classList.add("active");
      }
    }, 600);
  }

  const activeLink = (clickedLink) => {
    navLinks.current.childNodes.forEach((link) => {
      link.classList.remove("active");
    });
    mobileMenuLinks.current.childNodes.forEach((link) => {
      link.classList.remove("active");
    });
    clickedLink.classList.add("active");
  };

  const goTop = () => {
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    activeLinkOnScroll();

    window.addEventListener("scroll", activeLinkOnScroll);

    return () => window.removeEventListener("scroll", activeLinkOnScroll);
  }, []);

  return (
    <>
      <div className="container">
        <nav className="navbar">
          <h1 className="logo" onDoubleClick={() => navigate("/admin")}>
            SA<span>.</span>
          </h1>
          <div className="nav-links" ref={navLinks}>
            <a
              onClick={(e) => activeLink(e.target)}
              href="#home"
              className="link active"
            >
              Home <span></span>
            </a>
            <a
              onClick={(e) => activeLink(e.target)}
              href="#about"
              className="link"
            >
              About <span></span>
            </a>
            <a
              onClick={(e) => activeLink(e.target)}
              href="#projects"
              className="link"
            >
              Projects <span></span>
            </a>
            <a
              onClick={(e) => activeLink(e.target)}
              href="#contact"
              className="link"
            >
              Contact <span></span>
            </a>
          </div>
          <div
            className={`mobile-menu-container ${showMobileMenu ? "active" : ""}`}
          >
            <div className="mobile-menu">
              <FontAwesomeIcon
                icon={faXmark}
                className="fa-xmark"
                onClick={() => setShowMobileMenu(false)}
              />
              <div className="mobile-menu-links" ref={mobileMenuLinks}>
                <a
                  onClick={(e) => activeLink(e.target)}
                  href="#home"
                  className="link active"
                >
                  <House weight="bold" className="ph-house" /> Home
                </a>
                <a
                  onClick={(e) => activeLink(e.target)}
                  href="#about"
                  className="link"
                >
                  <User weight="bold" className="ph-user" /> About
                </a>
                <a
                  onClick={(e) => activeLink(e.target)}
                  href="#projects"
                  className="link"
                >
                  <Briefcase weight="bold" className="ph-briefcase" /> Projects
                </a>
                <a
                  onClick={(e) => activeLink(e.target)}
                  href="#contact"
                  className="link"
                >
                  <Envelope weight="bold" className="ph-envelope" /> Contact
                </a>
                <div className="hr"></div>
                <div className="social-links">
                  <a href="https://github.com/shariq-ali-30" target="_blank">
                    <FontAwesomeIcon icon={faGithub} className="fa-github" />
                  </a>
                  <a href="http://linkedin.com/in/shariqali30" target="_blank">
                    <FontAwesomeIcon icon={faLinkedinIn} className="fa-linkedin-in" />
                  </a>
                  <a
                    href="mailto:shariq3072007@gmail.com"
                    aria-label="Send Email"
                    target="_blank"
                  >
                    <FontAwesomeIcon icon={faEnvelope} className="fa-envelope" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="btns">
            <button
              className="menu-icon"
              onClick={() => setShowMobileMenu(true)}
            >
              <FontAwesomeIcon icon={faBars} className="fa-bars" />
            </button>
          </div>
        </nav>

        <section ref={homeSection} className="hero-section" id="home">
          <p className="role">
            <span></span>Frontend Developer
          </p>

          <h1 className="intro">
            Hi, I'm <span>Shariq Ali</span>
          </h1>

          <p className="description">
            I build modern, responsive and user-friendly web experiences with
            clean code and great design.
          </p>

          <div className="btns">
            <a
              href="#projects"
              className="view-project-btn"
              id="view-projects-cta"
            >
              View Projects <FontAwesomeIcon icon={faArrowRight} className="fa-arrow-right" />
            </a>
            <a href="#contact" id="contact-me-cta">
              Contact me <FontAwesomeIcon icon={faEnvelope} className="fa-envelope" />
            </a>
          </div>

          <div className="social-links">
            <a href="https://github.com/shariq-ali-30" target="_blank">
              <FontAwesomeIcon icon={faGithub} className="fa-github" />
            </a>
            <a href="http://linkedin.com/in/shariqali30" target="_blank">
              <FontAwesomeIcon icon={faLinkedinIn} className="fa-linkedin-in" />
            </a>
            <a href="mailto:shariq3072007@gmail.com" target="_blank">
              <FontAwesomeIcon icon={faEnvelope} className="fa-envelope" />
            </a>
          </div>
        </section>

        <section ref={aboutSection} className="about-section" id="about">
          <p className="title">
            <span></span> About me
          </p>
          <div>
            <div className="about">
              <h1 className="heading">About Me</h1>
              <p className="description">
                I'm Shariq Ali, a passionate Frontend Developer who loves
                building clean, modern and responsive websites. I enjoy turning
                ideas into real-world products.
              </p>
              <a href={Resume} download className="resume-btn">
                Download My Resume <DownloadSimple className="ph-download-simple" />
              </a>
            </div>

            <div className="skills">
              <h1 className="heading">Skills</h1>
              <div id="skillsContainer">
                {skills?.map((skill, idx) => (
                  <span key={idx}>
                    <img src={skill.image} />
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          ref={projectsSection}
          className="projects-section"
          id="projects"
        >
          <div className="projects-section-header">
            <div className="left">
              <p className="title">
                <span></span>Featured Projects
              </p>
              <h1 className="heading">My Projects</h1>
            </div>
            <div className="right">
              <button
                onClick={() => {
                  setShowAllProjects(true);
                  document.body.style.overflow = "hidden";
                }}
                className="all-projects-btn"
              >
                View All Projects <FontAwesomeIcon icon={faArrowRight} className="fa-arrow-right" />
              </button>
            </div>
          </div>
          <div className="project-cards" id="featured-projects-parent">
            {loadingProjects
              ? Array.from({ length: 6 }).map((_, idx) => (
                  <div className="project-card" key={idx}>
                    {/* Image skeleton */}
                    <div className="project-card-image project-skeleton-image">
                      <div className="project-skeleton-shimmer project-skeleton-image-placeholder"></div>
                    </div>

                    <div className="project-card-info">
                      {/* Project title skeleton */}
                      <div
                        className="project-skeleton-shimmer project-skeleton-title"
                        style={{
                          width: ["68%", "82%", "74%"][idx],
                        }}
                      ></div>

                      {/* Project description skeleton */}
                      <div className="project-description project-skeleton-description">
                        <span style={{ width: "100%" }}></span>
                        <span
                          style={{ width: ["88%", "94%", "78%"][idx] }}
                        ></span>
                        <span
                          style={{ width: ["62%", "70%", "55%"][idx] }}
                        ></span>
                      </div>

                      {/* Technology badges skeleton */}
                      <div className="tech-badges">
                        {[58, 72, 49].map((width, badgeIdx) => (
                          <span
                            className="project-skeleton-badge"
                            key={badgeIdx}
                            style={{
                              width: `${width + idx * 5}px`,
                            }}
                          >
                            <i className="project-skeleton-shimmer"></i>
                          </span>
                        ))}
                      </div>

                      {/* Footer skeleton */}
                      <div className="project-card-footer">
                        <div className="hr-x"></div>

                        <div className="links">
                          <a
                            className="project-skeleton-link"
                            aria-hidden="true"
                          >
                            <i className="project-skeleton-shimmer project-skeleton-link-icon"></i>
                            <span className="project-skeleton-shimmer project-skeleton-link-text"></span>
                          </a>

                          <div className="hr-y"></div>

                          <a
                            className="project-skeleton-link"
                            aria-hidden="true"
                          >
                            <i className="project-skeleton-shimmer project-skeleton-link-icon"></i>
                            <span className="project-skeleton-shimmer project-skeleton-link-text project-skeleton-demo-text"></span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              : featuredProjects?.map((project, idx) => (
                  <div key={idx} className="project-card">
                    <div className="project-card-image">
                      <img src={project.image} alt={project.name} />
                    </div>

                    <div className="project-card-info">
                      <h2 className="project-title">{project.name}</h2>

                      <p className="project-description">
                        {project.description}
                      </p>

                      <div className="tech-badges">
                        {project.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className={tech.toLowerCase().replace(" ", "-")}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="project-card-footer">
                        <div className="hr-x"></div>

                        <div className="links">
                          <a
                            target="_blank"
                            rel="noreferrer"
                            href={project.githubLink}
                          >
                            <FontAwesomeIcon icon={faGithub} className="fa-github" /> GitHub
                          </a>

                          <div className="hr-y"></div>

                          <a
                            target="_blank"
                            rel="noreferrer"
                            href={project.liveLink}
                          >
                            <FontAwesomeIcon icon={faGlobe} className="fa-globe" /> Live Demo
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
          </div>
        </section>

        <div
          className={`all-projects-container ${showAllProjects ? "active" : ""}`}
        >
          <div className="container">
            <nav className="navbar">
              <div>
                <FontAwesomeIcon
                  icon={faArrowLeft}
                  className="fa-arrow-left"
                  onClick={() => {
                    setShowAllProjects(false);
                    document.body.style.overflow = "auto";
                  }}
                />
                <h2>All Projects</h2>
              </div>
            </nav>

            <section className="all-projects-section">
              <div className="project-cards" id="all-projects-parent">
                {loadingProjects
                  ? Array.from({ length: 6 }).map((_, idx) => (
                      <div className="project-card" key={idx}>
                        {/* Image skeleton */}
                        <div className="project-card-image project-skeleton-image">
                          <div className="project-skeleton-shimmer project-skeleton-image-placeholder"></div>
                        </div>

                        <div className="project-card-info">
                          {/* Project title skeleton */}
                          <div
                            className="project-skeleton-shimmer project-skeleton-title"
                            style={{
                              width: ["68%", "82%", "74%"][idx],
                            }}
                          ></div>

                          {/* Project description skeleton */}
                          <div className="project-description project-skeleton-description">
                            <span style={{ width: "100%" }}></span>
                            <span
                              style={{ width: ["88%", "94%", "78%"][idx] }}
                            ></span>
                            <span
                              style={{ width: ["62%", "70%", "55%"][idx] }}
                            ></span>
                          </div>

                          {/* Technology badges skeleton */}
                          <div className="tech-badges">
                            {[58, 72, 49].map((width, badgeIdx) => (
                              <span
                                className="project-skeleton-badge"
                                key={badgeIdx}
                                style={{
                                  width: `${width + idx * 5}px`,
                                }}
                              >
                                <i className="project-skeleton-shimmer"></i>
                              </span>
                            ))}
                          </div>

                          {/* Footer skeleton */}
                          <div className="project-card-footer">
                            <div className="hr-x"></div>

                            <div className="links">
                              <a
                                className="project-skeleton-link"
                                aria-hidden="true"
                              >
                                <i className="project-skeleton-shimmer project-skeleton-link-icon"></i>
                                <span className="project-skeleton-shimmer project-skeleton-link-text"></span>
                              </a>

                              <div className="hr-y"></div>

                              <a
                                className="project-skeleton-link"
                                aria-hidden="true"
                              >
                                <i className="project-skeleton-shimmer project-skeleton-link-icon"></i>
                                <span className="project-skeleton-shimmer project-skeleton-link-text project-skeleton-demo-text"></span>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  : projects?.map((project, idx) => (
                      <div key={idx} className="project-card">
                        <div className="project-card-image">
                          <img src={project.image} alt={project.name} />
                        </div>

                        <div className="project-card-info">
                          <h2 className="project-title">{project.name}</h2>

                          <p className="project-description">
                            {project.description}
                          </p>

                          <div className="tech-badges">
                            {project.technologies.map((tech, idx) => (
                              <span
                                key={idx}
                                className={tech.toLowerCase().replace(" ", "-")}
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          <div className="project-card-footer">
                            <div className="hr-x"></div>

                            <div className="links">
                              <a
                                target="_blank"
                                rel="noreferrer"
                                href={project.githubLink}
                              >
                                <FontAwesomeIcon icon={faGithub} className="fa-github" /> GitHub
                              </a>

                              <div className="hr-y"></div>

                              <a
                                target="_blank"
                                rel="noreferrer"
                                href={project.liveLink}
                              >
                                <FontAwesomeIcon icon={faGlobe} className="fa-globe" /> Live Demo
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
              </div>
            </section>
          </div>
        </div>

        <section ref={contactSection} className="contact-section" id="contact">
          <div className="left">
            <div className="title">
              <span></span> Get in touch
            </div>
            <h2 className="heading">Contact Me</h2>
            <p>
              Feel free to reach out to me for a collaborations or just a
              friendly hello.
            </p>
          </div>
          <div className="right">
            <div>
              <FontAwesomeIcon icon={faEnvelope} className="fa-envelope" />
              <h3>Email</h3>
              <a href="mailto:shariq3072007@gmail.com" target="_blank">
                shariq3072007@gmail.com
              </a>
            </div>
            <div>
              <FontAwesomeIcon icon={faLinkedinIn} className="fa-linkedin-in" />
              <h3>LinkedIn</h3>
              <a href="http://linkedin.com/in/shariqali30" target="_blank">
                linkedin.com/in/shariqali30
              </a>
            </div>
            <div>
              <FontAwesomeIcon icon={faGithub} className="fa-github" />
              <h3>GitHub</h3>
              <a href="https://github.com/shariq-ali-30" target="_blank">
                github.com/shariq-ali-30
              </a>
            </div>
          </div>
        </section>
      </div>
      <footer className="footer">
        <h1 className="logo">
          SA<span>.</span>
        </h1>
        <p className="copyright-text">2026 Shariq Ali. All rights reserved.</p>
        <div><FontAwesomeIcon icon={faArrowUp} className="scrollTop fa-arrow-up" onClick={goTop} /></div>
      </footer>
    </>
  );
};

export default Home;
