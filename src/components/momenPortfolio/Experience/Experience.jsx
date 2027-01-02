import { AVATAR_URL } from "@app/config/constants";
import { experienceData } from "@constants/experience";
import { useMotionSafe } from "@hooks/use-motion-pref";
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import "./experience.css";

const Experience = () => {
  const { t } = useTranslation("portfolio");
  const motionSafe = useMotionSafe();
  const localeItems = t("experience.items", { returnObjects: true }) || [];

  // Match locale items cleanly by `id`
  const entries = experienceData.map((meta) => {
    const localized = localeItems.find((item) => item.id === meta.id) || {};
    return { ...meta, ...localized };
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const current = entries[activeIndex] || entries[0];

  return (
    <section
      id="experience"
      className="exp-section"
      aria-labelledby="experience-heading"
    >
      <div className="editorial-wrap exp-inner">
        <header className="exp-header">
          <span className="eyebrow">{t("experience.eyebrow")}</span>
          <h2 id="experience-heading" className="exp-heading">
            {t("experience.heading")}
          </h2>
          <p className="exp-subtitle">{t("experience.subtitle")}</p>
        </header>

        {/* ── Role Stepper Pills (Desktop & Mobile) ── */}
        <div
          className="exp-tabs"
          role="tablist"
          aria-label={t("experience.eyebrow")}
        >
          {entries.map((entry, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={entry.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(index)}
                className={`exp-tab${isActive ? " exp-tab--active" : ""}`}
              >
                <span className="exp-tab__mono" aria-hidden="true">
                  {entry.logo ? (
                    <img
                      src={entry.logo}
                      srcSet={entry.logoSrcSet}
                      sizes="28px"
                      alt=""
                      className="exp-tab__logo"
                      width="28"
                      height="28"
                    />
                  ) : (
                    entry.monogram
                  )}
                </span>
                <span className="exp-tab__name">{entry.shortName}</span>
                <span className="exp-tab__period">{entry.startDate}</span>
              </button>
            );
          })}
        </div>

        {/* ── Mobile Dotted Connector ── */}
        <div className="exp-mobile-connector" aria-hidden="true">
          <span className="exp-mobile-connector__line" />
        </div>

        {/* ── 3-Column Connected Node Diagram ── */}
        <div className="exp-diagram">
          {/* Left Card: Role / Org / Period + Real Deliverables */}
          <div className="exp-card-col">
            <AnimatePresence mode="wait">
              <motion.article
                key={current.id}
                className="exp-detail-card"
                initial={motionSafe ? { opacity: 0, y: 12 } : false}
                animate={{ opacity: 1, y: 0 }}
                exit={motionSafe ? { opacity: 0, y: -10 } : undefined}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <dl className="exp-detail-rows">
                  <div className="exp-detail-row">
                    <dt>{t("experience.roleLabel")}</dt>
                    <dd className="exp-detail-row__strong">{current.title}</dd>
                  </div>
                  <div className="exp-detail-row">
                    <dt>{t("experience.orgLabel")}</dt>
                    <dd>{current.company}</dd>
                  </div>
                  <div className="exp-detail-row">
                    <dt>{t("experience.periodLabel")}</dt>
                    <dd>
                      {current.startDate} – {current.endDate}
                      {current.location ? ` · ${current.location}` : ""}
                    </dd>
                  </div>
                </dl>

                {current.summary && (
                  <p className="exp-detail-summary">{current.summary}</p>
                )}

                {current.description?.length > 0 && (
                  <ul className="exp-detail-bullets">
                    {current.description.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}

                {current.tech?.length > 0 && (
                  <ul className="exp-detail-tech" aria-label="Technologies used">
                    {current.tech.map((tech) => (
                      <li key={tech} className="exp-tech-chip">
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}
              </motion.article>
            </AnimatePresence>
          </div>

          {/* Center Column: Portrait Node + Curved SVG Connector Lines */}
          <div className="exp-node-col" aria-hidden="true">
            <svg
              className="exp-connectors"
              viewBox="0 0 220 220"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <title>Experience connection paths</title>
              {/* Three curved paths fanning from center portrait leftwards */}
              <path
                d="M 110 110 C 60 110, 52 44, 0 44"
                className="exp-connectors__path"
              />
              <path
                d="M 110 110 L 0 110"
                className="exp-connectors__path"
              />
              <path
                d="M 110 110 C 60 110, 52 176, 0 176"
                className="exp-connectors__path"
              />
              {/* Rightwards path to organization mark card */}
              <path
                d="M 110 110 L 220 110"
                className="exp-connectors__path"
              />
            </svg>

            <div className="exp-avatar-node">
              <img
                src={AVATAR_URL}
                alt=""
                className="exp-avatar-node__img"
                width="76"
                height="76"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Column: Active Organization Brand & Metric Card */}
          <div className="exp-brand-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={`brand-${current.id}`}
                className={`exp-brand-card exp-brand-card--${current.accentTone}`}
                initial={motionSafe ? { opacity: 0, scale: 0.96 } : false}
                animate={{ opacity: 1, scale: 1 }}
                exit={motionSafe ? { opacity: 0, scale: 0.96 } : undefined}
                transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="exp-brand-card__badge">
                  {current.current
                    ? t("experience.currentLabel")
                    : t("experience.completedLabel")}
                </span>

                <div className="exp-brand-card__monogram" aria-hidden="true">
                  {current.logo ? (
                    <img
                      src={current.logo}
                      srcSet={current.logoSrcSet}
                      sizes="96px"
                      alt=""
                      className="exp-brand-card__logo"
                      width="96"
                      height="96"
                    />
                  ) : (
                    current.monogram
                  )}
                </div>

                <div className="exp-brand-card__info">
                  <strong className="exp-brand-card__name">
                    {current.company}
                  </strong>
                  <span className="exp-brand-card__metric">
                    {current.deliverableMetric}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
