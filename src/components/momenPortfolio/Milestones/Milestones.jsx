import { milestonesData } from "@constants/milestones";
import { useMotionSafe } from "@hooks/use-motion-pref";
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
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

const Milestones = () => {
  const { t } = useTranslation("portfolio");
  const motionSafe = useMotionSafe();
  const [activeIndex, setActiveIndex] = useState(0);

  const dots = useMemo(() => buildMapDots(), []);
  const activeItem = milestonesData[activeIndex] || milestonesData[0];

  const handleStep = (delta) => {
    setActiveIndex(
      (prev) => (prev + delta + milestonesData.length) % milestonesData.length
    );
  };

  return (
    <section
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

        {/* ── Dotted Map Backdrop + Centered Active Spotlight Card ── */}
        <div className="map-stage">
          <div className="map-stage__backdrop" aria-hidden="true">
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
                      r={isSelected ? 14 : 7}
                      className={`map-svg__pulse${isSelected ? " map-svg__pulse--active" : ""}`}
                    />
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? 5 : 3.2}
                      className={`map-svg__pin${isSelected ? " map-svg__pin--active" : ""}`}
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Centered Featured Milestone Spotlight Card (mirrors video center focal card) */}
          <div className="map-spotlight-wrap">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeItem.id}
                className="map-spotlight-card"
                initial={motionSafe ? { opacity: 0, y: 12, scale: 0.98 } : false}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={motionSafe ? { opacity: 0, y: -10, scale: 0.98 } : undefined}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="map-card__head">
                  <span className="map-card__badge">{activeItem.badge}</span>
                  <span className="map-card__code">
                    {activeItem.code} · {activeItem.period}
                  </span>
                </div>
                <h3 className="map-spotlight-card__title">{activeItem.title}</h3>
                <p className="map-spotlight-card__summary">{activeItem.summary}</p>
                <div className="map-spotlight-card__foot">
                  <span className="map-card__metric">{activeItem.metric}</span>
                  <span className="map-card__loc">
                    <FiMapPin aria-hidden="true" />
                    {activeItem.location}
                  </span>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>

        {/* ── Ordered 01 → 05 Milestone Selector Cards (Zero Overlap) ── */}
        <ol className="map-ordered-grid">
          {milestonesData.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`map-order-card${isSelected ? " map-order-card--active" : ""}`}
                  style={{ "--order-tilt": `${idx % 2 === 0 ? -1.2 : 1.2}deg` }}
                  aria-pressed={isSelected}
                >
                  <div className="map-card__head">
                    <span className="map-order-card__num">{item.code}</span>
                    <span className="map-card__badge">{item.badge}</span>
                  </div>
                  <h3 className="map-order-card__title">{item.title}</h3>
                  <p className="map-order-card__metric">{item.metric}</p>
                  <span className="map-card__loc">
                    <FiMapPin aria-hidden="true" />
                    {item.location}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* ── Mobile Step Controls ── */}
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

        <p className="map-honest-note">{t("milestones.note")}</p>
      </div>
    </section>
  );
};

export default Milestones;
