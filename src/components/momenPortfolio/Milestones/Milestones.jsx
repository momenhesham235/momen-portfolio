import { milestonesData } from "@constants/milestones";
import { useMotionSafe } from "@hooks/use-motion-pref";
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiChevronLeft, FiChevronRight, FiMapPin } from "react-icons/fi";
import "./milestones.css";

/**
 * Generates deterministic dot coordinates forming recognizable world continents
 * on a 76 × 34 grid so the map renders cleanly with zero external network assets.
 */
const CONTINENT_BANDS = [
  // North America
  [4, 22, 6, 15],
  [6, 20, 7, 13],
  [9, 17, 10, 15],
  [12, 16, 13, 18],
  [15, 19, 17, 20],
  // Greenland
  [5, 8, 25, 31],
  // South America
  [18, 22, 18, 24],
  [21, 25, 19, 27],
  [24, 28, 20, 26],
  [28, 31, 20, 23],
  // Europe
  [6, 10, 35, 45],
  [10, 12, 36, 47],
  // Africa & Middle East
  [12, 16, 36, 51],
  [15, 20, 35, 49],
  [19, 25, 40, 47],
  [24, 28, 42, 46],
  // Asia
  [6, 11, 46, 68],
  [11, 16, 48, 66],
  [16, 20, 52, 64],
  [19, 22, 58, 63],
  // Australia
  [23, 27, 59, 67],
];

const buildMapDots = () => {
  const dots = [];
  for (let row = 0; row < 34; row++) {
    for (let col = 0; col < 76; col++) {
      const inside = CONTINENT_BANDS.some(
        ([r0, r1, c0, c1]) => row >= r0 && row <= r1 && col >= c0 && col <= c1
      );
      if (inside) {
        dots.push({ id: `${col}-${row}`, x: col * 10 + 5, y: row * 10 + 5 });
      }
    }
  }
  return dots;
};

const MilestoneCard = ({ item, isActive, onSelect, index, scrollProgress, motionSafe }) => {
  // Subtle staggered vertical parallax on desktop as the section moves through view
  const depth = (index % 2 === 0 ? -16 : 16);
  const y = useTransform(scrollProgress, [0, 1], [depth, -depth]);

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(index)}
      className={`map-card${isActive ? " map-card--active" : ""}`}
      style={{
        left: `${item.cardOffset.x}%`,
        top: `${item.cardOffset.y}%`,
        "--card-tilt": `${isActive ? 0 : item.tilt}deg`,
        ...(motionSafe ? { y } : {}),
      }}
      aria-pressed={isActive}
    >
      <div className="map-card__head">
        <span className="map-card__badge">{item.badge}</span>
        <span className="map-card__code">{item.code}</span>
      </div>
      <h3 className="map-card__title">{item.title}</h3>
      <p className="map-card__summary">{item.summary}</p>
      <div className="map-card__foot">
        <span className="map-card__metric">{item.metric}</span>
        <span className="map-card__loc">
          <FiMapPin aria-hidden="true" />
          {item.location}
        </span>
      </div>
    </motion.button>
  );
};

const Milestones = () => {
  const { t } = useTranslation("portfolio");
  const motionSafe = useMotionSafe();
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const dots = useMemo(() => buildMapDots(), []);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const activeItem = milestonesData[activeIndex] || milestonesData[0];

  const handleStep = (delta) => {
    setActiveIndex(
      (prev) => (prev + delta + milestonesData.length) % milestonesData.length
    );
  };

  return (
    <section
      ref={sectionRef}
      id="milestones"
      className="map-section"
      aria-labelledby="milestones-heading"
    >
      <div className="editorial-wrap map-inner">
        <header className="map-header">
          <span className="eyebrow">{t("milestones.eyebrow")}</span>
          <h2 id="milestones-heading" className="map-heading">
            {t("milestones.heading")}
          </h2>
          <p className="map-subtitle">{t("milestones.subtitle")}</p>
        </header>

        {/* ── Desktop Dotted Map Canvas with Floating Tilted Cards ── */}
        <div className="map-canvas">
          <svg
            className="map-svg"
            viewBox="0 0 760 340"
            role="img"
            aria-label="Dot-matrix world map showing verified milestone pins"
          >
            {dots.map((d) => (
              <circle
                key={d.id}
                cx={d.x}
                cy={d.y}
                r="2.1"
                className="map-svg__dot"
              />
            ))}

            {milestonesData.map((item, idx) => {
              const cx = (item.pin.x / 100) * 760;
              const cy = (item.pin.y / 100) * 340;
              const isSelected = idx === activeIndex;
              return (
                <g key={item.id}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isSelected ? 12 : 7}
                    className={`map-svg__pulse${isSelected ? " map-svg__pulse--active" : ""}`}
                  />
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isSelected ? 4.5 : 3.2}
                    className={`map-svg__pin${isSelected ? " map-svg__pin--active" : ""}`}
                  />
                </g>
              );
            })}
          </svg>

          {/* Layered tilted cards over the dotted map */}
          <div className="map-cards-layer">
            {milestonesData.map((item, idx) => (
              <MilestoneCard
                key={item.id}
                item={item}
                index={idx}
                isActive={idx === activeIndex}
                onSelect={setActiveIndex}
                scrollProgress={scrollYProgress}
                motionSafe={motionSafe}
              />
            ))}
          </div>
        </div>

        {/* ── Mobile Recomposition: Dotted Mini-Map + Interactive Focused Card ── */}
        <div className="map-mobile">
          <div className="map-mobile__backdrop" aria-hidden="true">
            <svg className="map-svg" viewBox="0 0 760 340" aria-hidden="true">
              <title>Dot-matrix world map</title>
              {dots.map((d) => (
                <circle key={d.id} cx={d.x} cy={d.y} r="2.2" className="map-svg__dot" />
              ))}
              {milestonesData.map((item, idx) => {
                const cx = (item.pin.x / 100) * 760;
                const cy = (item.pin.y / 100) * 340;
                const isSelected = idx === activeIndex;
                return (
                  <circle
                    key={item.id}
                    cx={cx}
                    cy={cy}
                    r={isSelected ? 6 : 3.5}
                    className={`map-svg__pin${isSelected ? " map-svg__pin--active" : ""}`}
                  />
                );
              })}
            </svg>
          </div>

          <AnimatePresence mode="wait">
            <motion.article
              key={activeItem.id}
              className="map-mobile__card"
              initial={motionSafe ? { opacity: 0, y: 10 } : false}
              animate={{ opacity: 1, y: 0 }}
              exit={motionSafe ? { opacity: 0, y: -8 } : undefined}
              transition={{ duration: 0.22 }}
            >
              <div className="map-card__head">
                <span className="map-card__badge">{activeItem.badge}</span>
                <span className="map-card__code">{activeItem.period}</span>
              </div>
              <h3 className="map-card__title">{activeItem.title}</h3>
              <p className="map-card__summary">{activeItem.summary}</p>
              <div className="map-card__foot">
                <span className="map-card__metric">{activeItem.metric}</span>
                <span className="map-card__loc">
                  <FiMapPin aria-hidden="true" />
                  {activeItem.location}
                </span>
              </div>
            </motion.article>
          </AnimatePresence>

          <div className="map-mobile__controls">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              className="map-mobile__nav"
              aria-label="Previous milestone"
            >
              <FiChevronLeft aria-hidden="true" />
            </button>

            <div className="map-mobile__dots">
              {milestonesData.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`map-mobile__dot${idx === activeIndex ? " map-mobile__dot--active" : ""}`}
                  aria-label={`View ${item.title}`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => handleStep(1)}
              className="map-mobile__nav"
              aria-label="Next milestone"
            >
              <FiChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>

        <p className="map-honest-note">{t("milestones.note")}</p>
      </div>
    </section>
  );
};

export default Milestones;
