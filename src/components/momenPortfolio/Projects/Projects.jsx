import { projectsData } from "@constants/myProject";
import { useMotionSafe } from "@hooks/use-motion-pref";
// eslint-disable-next-line no-unused-vars
import { motion, useScroll, useTransform } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FaGithub } from "react-icons/fa";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import "./projects.css";

const ShowcaseCard = ({
  project,
  index,
  isActive,
  onBecomeVisible,
  registerRef,
  t,
}) => {
  const cardRef = useRef(null);
  const motionSafe = useMotionSafe();

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "center center"],
  });

  // Gentle counter-tilt & vertical glide matching the reference video's stacked cards
  const baseTilt = index % 2 === 0 ? -1.4 : 1.4;
  const rotate = useTransform(scrollYProgress, [0, 1], [baseTilt, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [20, 0]);

  useEffect(() => {
    registerRef(project.id, cardRef.current);
  }, [project.id, registerRef]);

  return (
    <motion.article
      ref={cardRef}
      data-project-id={project.id}
      className={`work-card${isActive ? " work-card--active" : ""}`}
      style={motionSafe ? { rotate, y } : undefined}
      onViewportEnter={() => onBecomeVisible(project.id)}
      viewport={{ amount: 0.5 }}
    >
      <div className="work-card__top">
        <div className="work-card__meta">
          <span className="work-card__index">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="work-card__badge">{project.categoryLabel}</span>
          <span className="work-card__year">{project.year}</span>
        </div>

        <div className="work-card__icon-links">
          {project.liveLink && project.liveLink !== project.githubLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="work-card__icon-btn"
              aria-label={`${t("projects.liveDemo")} — ${project.title}`}
              title={t("projects.liveDemo")}
            >
              <FiArrowUpRight aria-hidden="true" />
            </a>
          )}
          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="work-card__icon-btn"
            aria-label={`${t("projects.github")} — ${project.title}`}
            title={t("projects.github")}
          >
            <FaGithub aria-hidden="true" />
          </a>
        </div>
      </div>

      <Link
        to={`/details/${project.id}`}
        className="work-card__media-link"
        aria-label={`${project.title} — ${t("projects.caseStudyLink")}`}
      >
        <motion.div
          className="work-card__media"
          layoutId={`project-media-${project.id}`}
        >
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading={index < 2 ? "eager" : "lazy"}
            className="work-card__img"
          />
        </motion.div>
      </Link>

      <div className="work-card__body">
        <div className="work-card__title-row">
          <h3 className="work-card__title">{project.title}</h3>
          <Link to={`/details/${project.id}`} className="work-card__detail-link">
            <span>{t("projects.caseStudyLink")}</span>
            <FiArrowRight aria-hidden="true" />
          </Link>
        </div>

        <p className="work-card__tagline">{project.tagline}</p>

        {/* Compact Problem/Outcome summary shown on mobile where sticky rail is hidden */}
        <div className="work-card__mobile-case">
          <p>
            <strong>{t("projects.labels.problem")}:</strong>{" "}
            {project.caseStudy.problem}
          </p>
          <p>
            <strong>{t("projects.labels.outcome")}:</strong>{" "}
            {project.caseStudy.outcome}
          </p>
        </div>

        <ul className="work-card__tech" aria-label={t("projectDetails.techStack")}>
          {project.tech.slice(0, 3).map((tech) => (
            <li key={tech} className="work-card__chip">
              {tech}
            </li>
          ))}
          {project.tech.length > 3 && (
            <li className="work-card__chip work-card__chip--more">
              +{project.tech.length - 3}
            </li>
          )}
        </ul>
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

  const jumpToProject = (id) => {
    setActiveId(id);
    const el = cardRefs.current.get(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const activeProject =
    projectsData.find((p) => p.id === activeId) || projectsData[0];

  return (
    <section
      id="projects"
      className="work-section"
      aria-labelledby="projects-heading"
    >
      <div className="editorial-wrap work-layout">
        {/* ── Mobile Section Header ── */}
        <header className="work-mobile-header">
          <span className="eyebrow">{t("projects.eyebrow")}</span>
          <h2 id="projects-heading-mobile" className="work-heading">
            {t("projects.heading")}
          </h2>
          <p className="work-subtitle">{t("projects.subtitle")}</p>
        </header>

        {/* ── Left Column: Compact Dark Showcase Cards ── */}
        <div className="work-cards">
          {projectsData.map((project, index) => (
            <ShowcaseCard
              key={project.id}
              project={project}
              index={index}
              isActive={project.id === activeId}
              onBecomeVisible={setActiveId}
              registerRef={registerRef}
              t={t}
            />
          ))}
        </div>

        {/* ── Right Sticky Column: Interactive Project Switcher + Case Study Readout ── */}
        <aside className="work-rail" aria-label={t("projects.eyebrow")}>
          <div className="work-rail__sticky">
            <span className="eyebrow">{t("projects.eyebrow")}</span>
            <h2 id="projects-heading" className="work-heading">
              {t("projects.heading")}
            </h2>
            <p className="work-subtitle">{t("projects.subtitle")}</p>

            {/* Interactive vertical switcher matching reference video */}
            <ul className="work-switcher">
              {projectsData.map((project, index) => {
                const isSelected = project.id === activeId;
                return (
                  <li key={project.id}>
                    <button
                      type="button"
                      onClick={() => jumpToProject(project.id)}
                      className={`work-switcher__btn${isSelected ? " work-switcher__btn--active" : ""}`}
                      aria-current={isSelected ? "true" : undefined}
                    >
                      <img
                        src={project.image}
                        alt=""
                        aria-hidden="true"
                        className="work-switcher__thumb"
                        loading="lazy"
                      />
                      <span className="work-switcher__meta">
                        <span className="work-switcher__title">
                          {project.title}
                        </span>
                        <span className="work-switcher__cat">
                          {String(index + 1).padStart(2, "0")} · {project.categoryLabel}
                        </span>
                      </span>
                      <FiArrowRight
                        className="work-switcher__arrow"
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Active project concise case study */}
            {activeProject && (
              <div className="work-casestudy">
                <div className="work-casestudy__row">
                  <span className="work-casestudy__label">
                    {t("projects.labels.problem")}
                  </span>
                  <p className="work-casestudy__text">
                    {activeProject.caseStudy.problem}
                  </p>
                </div>
                <div className="work-casestudy__row">
                  <span className="work-casestudy__label">
                    {t("projects.labels.approach")}
                  </span>
                  <p className="work-casestudy__text">
                    {activeProject.caseStudy.approach}
                  </p>
                </div>
                <div className="work-casestudy__row">
                  <span className="work-casestudy__label">
                    {t("projects.labels.outcome")}
                  </span>
                  <p className="work-casestudy__text">
                    {activeProject.caseStudy.outcome}
                  </p>
                </div>

                <div className="work-casestudy__links">
                  <Link
                    to={`/details/${activeProject.id}`}
                    className="work-casestudy__pill"
                  >
                    <span>{t("projects.caseStudyLink")}</span>
                    <FiArrowRight aria-hidden="true" />
                  </Link>
                  {activeProject.liveLink &&
                    activeProject.liveLink !== activeProject.githubLink && (
                      <a
                        href={activeProject.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-casestudy__link"
                      >
                        <span>{t("projects.liveDemo")}</span>
                        <FiArrowUpRight aria-hidden="true" />
                      </a>
                    )}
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
