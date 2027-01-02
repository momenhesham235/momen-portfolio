import { projectsData } from "@constants/myProject";
import { useMotionSafe } from "@hooks/use-motion-pref";
// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FaGithub } from "react-icons/fa";
import { FiArrowLeft, FiArrowUpRight, FiFileText } from "react-icons/fi";
import { Link } from "react-router-dom";
import "./projects.css";

const FolderCard = ({ project, index, isActive, registerRef, t }) => {
  const cardRef = useRef(null);
  const motionSafe = useMotionSafe();

  const baseTilt = index % 2 === 0 ? -2.2 : 2.1;

  useEffect(() => {
    registerRef(project.id, cardRef.current);
    return () => registerRef(project.id, null);
  }, [project.id, registerRef]);

  return (
    <motion.article
      ref={cardRef}
      data-project-id={project.id}
      className={`work-folder${isActive ? " work-folder--active" : ""}`}
      animate={
        motionSafe
          ? {
              scale: isActive ? 1.04 : 0.91,
              rotate: isActive ? 0 : baseTilt,
              opacity: isActive ? 1 : 0.62,
            }
          : undefined
      }
      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* ── Top Row: Protruding Folder Tab (Left) + Demo & Code Pills (Right) ── */}
      <div className="work-folder__top">
        <div className="work-folder__tab">
          <span className="work-folder__tab-dot" aria-hidden="true" />
          <span>{project.categoryLabel}</span>
        </div>

        <div className="work-folder__quick-links">
          {project.liveLink && project.liveLink !== project.githubLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="work-folder__quick-link work-folder__quick-link--demo"
              aria-label={`${t("projects.liveDemo")} — ${project.title}`}
            >
              <span>{t("projects.liveDemo")}</span>
              <FiArrowUpRight aria-hidden="true" />
            </a>
          )}
          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="work-folder__quick-link"
            aria-label={`${t("projects.github")} — ${project.title}`}
          >
            <FaGithub aria-hidden="true" />
            <span>{t("projects.github")}</span>
          </a>
        </div>
      </div>

      {/* ── Folder Body ── */}
      <div className="work-folder__body">
        <Link
          to={`/details/${project.id}`}
          className="work-folder__media-link"
          aria-label={`${project.title} — ${t("projects.caseStudyLink")}`}
        >
          <motion.div
            className="work-folder__media"
            layoutId={`project-media-${project.id}`}
          >
            <img
              src={project.image}
              srcSet={project.imageSrcSet}
              sizes="(max-width: 900px) 100vw, 55vw"
              alt={`${project.title} preview`}
              loading={index < 2 ? "eager" : "lazy"}
              className="work-folder__img"
              width={project.imageWidth}
              height={project.imageHeight}
            />
          </motion.div>
        </Link>

        <div className="work-folder__footer">
          <div className="work-folder__info">
            <span className="work-folder__meta">
              {project.tech.slice(0, 3).join(" · ")} · {project.year}
            </span>
            <h3 className="work-folder__title">{project.title}</h3>
            <p className="work-folder__desc">{project.tagline}</p>
          </div>

          <Link to={`/details/${project.id}`} className="work-folder__cta">
            {t("projects.caseStudyLink")}
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

const Projects = () => {
  const { t } = useTranslation("portfolio");
  const [activeId, setActiveId] = useState(projectsData[0]?.id ?? 6);
  const cardRefs = useRef(new Map());

  const registerRef = useCallback((id, el) => {
    if (el) {
      cardRefs.current.set(id, el);
    } else {
      cardRefs.current.delete(id);
    }
  }, []);

  // Track whichever card crosses the center band of the viewport
  useEffect(() => {
    const elements = Array.from(cardRefs.current.values());
    if (!elements.length || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = Number(entry.target.getAttribute("data-project-id"));
            if (!Number.isNaN(id)) setActiveId(id);
          }
        }
      },
      { rootMargin: "-38% 0px -38% 0px", threshold: 0.05 }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const jumpToProject = (id) => {
    setActiveId(id);
    const el = cardRefs.current.get(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const activeIndex = Math.max(
    0,
    projectsData.findIndex((p) => p.id === activeId)
  );
  const activeProject = projectsData[activeIndex] || projectsData[0];

  return (
    <section
      id="projects"
      className="work-section"
      aria-labelledby="projects-heading"
    >
      <div className="editorial-wrap work-layout">
        {/* ── Mobile Section Header ── */}
        <header className="work-mobile-header">
          <h2 id="projects-heading-mobile" className="work-heading">
            {t("projects.heading")}
          </h2>
          <p className="work-subtitle">{t("projects.subtitle")}</p>
        </header>

        {/* ── Left Column: Stacked Dark Folder Cards ── */}
        <div className="work-cards-col">
          <div className="work-cards">
            {projectsData.map((project, index) => (
              <FolderCard
                key={project.id}
                project={project}
                index={index}
                isActive={project.id === activeId}
                registerRef={registerRef}
                t={t}
              />
            ))}
          </div>

          <div className="work-counter" aria-hidden="true">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(projectsData.length).padStart(2, "0")}
          </div>
        </div>

        {/* ── Right Sticky Column: Right-Aligned Header + Minimal List + Floating Active Pill ── */}
        <aside className="work-rail" aria-label={t("projects.eyebrow")}>
          <div className="work-rail__sticky">
            <h2 id="projects-heading" className="work-heading">
              {t("projects.heading")}
            </h2>
            <p className="work-subtitle">{t("projects.subtitle")}</p>
            <span className="work-scroll-hint">{t("projects.scrollHint")}</span>

            <ul className="work-switcher">
              {projectsData.map((project) => {
                const isSelected = project.id === activeId;
                return (
                  <li key={project.id} className="work-switcher__item">
                    {isSelected ? (
                      <div className="work-switcher__active-pill">
                        <button
                          type="button"
                          onClick={() => jumpToProject(project.id)}
                          className="work-switcher__active-btn"
                        >
                          <FiArrowLeft
                            className="work-switcher__arrow"
                            aria-hidden="true"
                          />
                          <span className="work-switcher__active-title">
                            {project.title}
                          </span>
                        </button>
                        <Link
                          to={`/details/${project.id}`}
                          className="work-switcher__read-pill"
                        >
                          {t("projects.readCaseShort")}
                        </Link>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => jumpToProject(project.id)}
                        className="work-switcher__plain-btn"
                      >
                        <FiFileText
                          className="work-switcher__plain-icon"
                          aria-hidden="true"
                        />
                        <span>{project.title}</span>
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>

            {/* Concise verified case-study readout & external links for active project */}
            {activeProject && (
              <div className="work-rail__summary">
                <p className="work-rail__summary-line">
                  <strong>{t("projects.labels.problem")}:</strong>{" "}
                  {activeProject.caseStudy.problem}
                </p>
                <p className="work-rail__summary-line">
                  <strong>{t("projects.labels.outcome")}:</strong>{" "}
                  {activeProject.caseStudy.outcome}
                </p>
                <div className="work-rail__ext-links">
                  {activeProject.liveLink &&
                    activeProject.liveLink !== activeProject.githubLink && (
                      <a
                        href={activeProject.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-rail__ext-link"
                      >
                        <span>{t("projects.liveDemo")}</span>
                        <FiArrowUpRight aria-hidden="true" />
                      </a>
                    )}
                  <a
                    href={activeProject.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="work-rail__ext-link"
                  >
                    <FaGithub aria-hidden="true" />
                    <span>{t("projects.github")}</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Projects;
