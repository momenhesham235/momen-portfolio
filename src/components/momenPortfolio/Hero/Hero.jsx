import { AVATAR_SRC_SET, AVATAR_URL, RESUME_URL } from "@app/config/constants";
import { useMotionSafe } from "@hooks/use-motion-pref";
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import "./hero.css";

const WORD_SWAP_MS = 3400;

/**
 * Splits a display headline into individual letter slots that roll vertically
 * in sequence — recreating the "Letter roll" hero transition from the reference.
 */
const RollingHeadline = ({ words, motionSafe }) => {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (!motionSafe || words.length < 2) return undefined;
    const timer = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, WORD_SWAP_MS);
    return () => window.clearInterval(timer);
  }, [motionSafe, words.length]);

  const activeWord = words[wordIndex % words.length] || "PORTFOLIO";
  const letterTokens = Array.from(activeWord).map((char, pos) => ({
    id: `${activeWord}-${char}-${pos}`,
    char,
    pos,
  }));

  if (!motionSafe) {
    return (
      <div className="hero-stage__word" aria-hidden="true">
        <span>{words[words.length - 1] || activeWord}</span>
      </div>
    );
  }

  return (
    <div className="hero-stage__word" aria-hidden="true">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={activeWord}
          className="hero-stage__word-row"
          initial="enter"
          animate="center"
          exit="exit"
        >
          {letterTokens.map((token) => (
            <span className="hero-stage__letter-mask" key={token.id}>
              <motion.span
                className="hero-stage__letter"
                variants={{
                  enter: { y: "108%", opacity: 0.2 },
                  center: {
                    y: "0%",
                    opacity: 1,
                    transition: {
                      duration: 0.62,
                      delay: token.pos * 0.032,
                      ease: [0.16, 1, 0.3, 1],
                    },
                  },
                  exit: {
                    y: "-108%",
                    opacity: 0.2,
                    transition: {
                      duration: 0.45,
                      delay: token.pos * 0.02,
                      ease: [0.7, 0, 0.84, 0],
                    },
                  },
                }}
              >
                {token.char}
              </motion.span>
            </span>
          ))}
        </motion.span>
      </AnimatePresence>
    </div>
  );
};

const Hero = () => {
  const { t } = useTranslation("portfolio");
  const motionSafe = useMotionSafe();
  const heroRef = useRef(null);

  const rawWords = t("hero.displayWords", { returnObjects: true });
  const displayWords =
    Array.isArray(rawWords) && rawWords.length > 0
      ? rawWords
      : ["ENGINEER", "PORTFOLIO"];

  const stats = t("hero.stats", { returnObjects: true }) || [];

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const wordY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const portraitOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  return (
    <section
      ref={heroRef}
      className="hero"
      id="home"
      aria-labelledby="hero-heading"
    >
      <div className="editorial-wrap hero__inner">
        {/* Accessible H1 for screen readers & semantics while preserving the
            editorial display composition */}
        <h1 id="hero-heading" className="sr-only">
          PORTFOLIO — {t("hero.firstName")} {t("hero.lastName")} —{" "}
          {t("hero.roleTitle")}
        </h1>

        {/* Mobile-first top statement (hidden on desktop where it sits bottom-left) */}
        <div className="hero__mobile-intro">
          <h2 className="hero__statement-main">{t("hero.statementLine1")}</h2>
          <p className="hero__statement-sub">{t("hero.statementLine2")}</p>
        </div>

        {/* ── Center Stage: Oversized Display Word + Layered Portrait Cutout ── */}
        <div className="hero-stage">
          <motion.div
            className="hero-stage__backdrop"
            style={motionSafe ? { y: wordY } : undefined}
          >
            <RollingHeadline words={displayWords} motionSafe={motionSafe} />
          </motion.div>

          {/* Left Callout */}
          <motion.div
            className="hero-callout hero-callout--start"
            initial={motionSafe ? { opacity: 0, x: -16 } : false}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="hero-callout__title">{t("hero.calloutLeft")}</span>
            <span className="hero-callout__sub">
              {t("hero.calloutLeftSub")}
            </span>
            <span className="hero-callout__stem" aria-hidden="true" />
          </motion.div>

          {/* Central Editorial Portrait Cutout */}
          <motion.div
            className="hero-portrait"
            initial={motionSafe ? { opacity: 0, y: 24, scale: 0.96 } : false}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={
              motionSafe
                ? { y: portraitY, opacity: portraitOpacity }
                : undefined
            }
          >
            <div className="hero-portrait__frame">
              <img
                src={AVATAR_URL}
                srcSet={AVATAR_SRC_SET}
                sizes="(max-width: 720px) 100vw, 368px"
                alt={`${t("hero.firstName")} ${t("hero.lastName")} — ${t("hero.roleTitle")}`}
                className="hero-portrait__img"
                loading="eager"
                fetchPriority="high"
                width="720"
                height="720"
              />
            </div>
          </motion.div>

          {/* Right Callout */}
          <motion.div
            className="hero-callout hero-callout--end"
            initial={motionSafe ? { opacity: 0, x: 16 } : false}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.32, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="hero-callout__stem" aria-hidden="true" />
            <span className="hero-callout__title">
              {t("hero.calloutRight")}
            </span>
            <span className="hero-callout__sub">
              {t("hero.calloutRightSub")}
            </span>
          </motion.div>
        </div>

        {/* ── Bottom Split: Editorial Statement + Twin Pills (Left) & 3 Stats (Right) ── */}
        <div className="hero-bottom">
          <motion.div
            className="hero-bottom__left"
            initial={motionSafe ? { opacity: 0, y: 18 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="hero__desktop-intro">
              <h2 className="hero__statement-main">
                {t("hero.statementLine1")}
              </h2>
              <p className="hero__statement-sub">{t("hero.statementLine2")}</p>
            </div>

            <div className="hero__actions">
              <a href="#projects" className="hero__btn hero__btn--primary">
                <span>{t("hero.ctaPrimary")}</span>
                <FiArrowRight className="hero__btn-icon" aria-hidden="true" />
              </a>

              <a
                href={RESUME_URL}
                className="hero__btn hero__btn--outline"
                download
                target="_blank"
                rel="noopener noreferrer"
              >
                <FiDownload className="hero__btn-icon" aria-hidden="true" />
                <span>{t("hero.ctaSecondary")}</span>
              </a>
            </div>
          </motion.div>

          <motion.dl
            className="hero-stats"
            initial={motionSafe ? { opacity: 0, y: 18 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {stats.map((stat) => (
              <div className="hero-stat" key={stat.label}>
                <dt className="hero-stat__value">{stat.value}</dt>
                <dd className="hero-stat__label">{stat.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
};

export default Hero;
