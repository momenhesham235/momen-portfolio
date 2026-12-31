import { flatToolkit } from "@constants/skills";
import { useMotionSafe } from "@hooks/use-motion-pref";
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import "./skills.css";

const TICK_COUNT = 32;

const DIAL_TICKS = Array.from({ length: TICK_COUNT }, (_, i) => {
  const angle = (i / TICK_COUNT) * Math.PI * 2 - Math.PI / 2;
  const rOuter = 112;
  const rInner = i % 4 === 0 ? 94 : 100;
  return {
    id: `tick-${i}`,
    index: i,
    x1: 120 + Math.cos(angle) * rInner,
    y1: 120 + Math.sin(angle) * rInner,
    x2: 120 + Math.cos(angle) * rOuter,
    y2: 120 + Math.sin(angle) * rOuter,
  };
});

const ToolkitDial = ({ total, activeIndex, activeTool, caption, motionSafe }) => {
  // Highlight a contiguous arc of ticks mapped to the selected tool index
  const progressRatio = (activeIndex + 1) / total;
  const activeTickLimit = Math.round(progressRatio * TICK_COUNT);

  return (
    <div className="toolkit-dial" aria-hidden="true">
      <svg className="toolkit-dial__svg" viewBox="0 0 240 240" aria-hidden="true">
        <title>Toolkit radial dial</title>
        {DIAL_TICKS.map((tick) => {
          const isLit = tick.index < activeTickLimit;
          return (
            <line
              key={tick.id}
              x1={tick.x1}
              y1={tick.y1}
              x2={tick.x2}
              y2={tick.y2}
              className={`toolkit-dial__tick${isLit ? " toolkit-dial__tick--lit" : ""}`}
            />
          );
        })}
      </svg>

      <div className="toolkit-dial__core">
        <span className="toolkit-dial__count">{total}</span>
        <span className="toolkit-dial__caption">{caption}</span>
        <AnimatePresence mode="wait">
          {activeTool && (
            <motion.span
              key={activeTool.name}
              className="toolkit-dial__active-name"
              initial={motionSafe ? { opacity: 0, y: 4 } : false}
              animate={{ opacity: 1, y: 0 }}
              exit={motionSafe ? { opacity: 0, y: -4 } : undefined}
              transition={{ duration: 0.18 }}
            >
              {activeTool.name}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const ToolTile = ({ tool, index, isActive, onSelect }) => (
  <button
    type="button"
    onMouseEnter={() => onSelect(index)}
    onFocus={() => onSelect(index)}
    onClick={() => onSelect(index)}
    className={`toolkit-tile${isActive ? " toolkit-tile--active" : ""}`}
    aria-pressed={isActive}
    aria-label={`${tool.name} — ${tool.tier}`}
    title={tool.name}
  >
    <img
      src={tool.img}
      alt={tool.name}
      loading="lazy"
      width="32"
      height="32"
      className="toolkit-tile__img"
    />
  </button>
);

const Skills = () => {
  const { t } = useTranslation("portfolio");
  const motionSafe = useMotionSafe();

  const [activeIndex, setActiveIndex] = useState(0);
  const activeTool = flatToolkit[activeIndex] || flatToolkit[0];

  const leftCluster = flatToolkit.slice(0, 10);
  const rightCluster = flatToolkit.slice(10);

  return (
    <section
      id="skills"
      className="toolkit-section"
      aria-labelledby="skills-heading"
    >
      <div className="editorial-wrap toolkit-inner">
        <header className="toolkit-header">
          <span className="eyebrow">{t("skills.eyebrow")}</span>
          <h2 id="skills-heading" className="toolkit-heading">
            {t("skills.heading")}
          </h2>
          <p className="toolkit-subtitle">{t("skills.subtitle")}</p>
        </header>

        {/* ── Desktop Radial Stage: Left Cluster | 32-Tick Dial | Right Cluster ── */}
        <div className="toolkit-stage">
          <div className="toolkit-cluster toolkit-cluster--left">
            {leftCluster.map((tool, i) => (
              <ToolTile
                key={tool.name}
                tool={tool}
                index={i}
                isActive={i === activeIndex}
                onSelect={setActiveIndex}
              />
            ))}
          </div>

          <ToolkitDial
            total={flatToolkit.length}
            activeIndex={activeIndex}
            activeTool={activeTool}
            caption={t("skills.dialCaption")}
            motionSafe={motionSafe}
          />

          <div className="toolkit-cluster toolkit-cluster--right">
            {rightCluster.map((tool, i) => {
              const globalIdx = i + 10;
              return (
                <ToolTile
                  key={tool.name}
                  tool={tool}
                  index={globalIdx}
                  isActive={globalIdx === activeIndex}
                  onSelect={setActiveIndex}
                />
              );
            })}
          </div>
        </div>

        {/* ── Mobile Compact Icon Grid ── */}
        <div className="toolkit-mobile-grid">
          {flatToolkit.map((tool, i) => (
            <ToolTile
              key={`mob-${tool.name}`}
              tool={tool}
              index={i}
              isActive={i === activeIndex}
              onSelect={setActiveIndex}
            />
          ))}
        </div>

        {/* ── Active Technology Usage Card (Honest, non-inflated context) ── */}
        <div className="toolkit-inspector" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTool.name}
              className="toolkit-inspector__card"
              initial={motionSafe ? { opacity: 0, y: 8 } : false}
              animate={{ opacity: 1, y: 0 }}
              exit={motionSafe ? { opacity: 0, y: -6 } : undefined}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="toolkit-inspector__icon">
                <img
                  src={activeTool.img}
                  alt=""
                  aria-hidden="true"
                  width="28"
                  height="28"
                />
              </div>
              <div className="toolkit-inspector__body">
                <div className="toolkit-inspector__top">
                  <strong className="toolkit-inspector__name">
                    {activeTool.name}
                  </strong>
                  <span className="toolkit-inspector__tier">
                    {activeTool.tier}
                  </span>
                </div>
                <p className="toolkit-inspector__note">{activeTool.note}</p>
              </div>
            </motion.div>
          </AnimatePresence>
          <span className="toolkit-inspector__hint">{t("skills.hoverHint")}</span>
        </div>
      </div>
    </section>
  );
};

export default Skills;
