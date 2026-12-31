import { useMotionSafe } from "@hooks/use-motion-pref";
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import "./splash.css";

const HOLD_MS = 260;
const FALLBACK_DISMISS_MS = 2200;
const SESSION_KEY = "mh-splash-shown";

const shouldPlay = () => {
  if (typeof window === "undefined") return false;

  try {
    return sessionStorage.getItem(SESSION_KEY) !== "1";
  } catch {
    return true;
  }
};

const markSeen = () => {
  try {
    sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    // The intro remains available when browser storage is disabled.
  }
};

const SplashScreen = () => {
  const { t } = useTranslation("common");
  const motionSafe = useMotionSafe();
  const [visible, setVisible] = useState(shouldPlay);
  const holdTimerRef = useRef(0);

  useEffect(() => {
    if (!visible) return undefined;

    markSeen();
    if (!motionSafe) {
      setVisible(false);
      return undefined;
    }

    const fallbackTimer = window.setTimeout(
      () => setVisible(false),
      FALLBACK_DISMISS_MS
    );

    return () => {
      window.clearTimeout(holdTimerRef.current);
      window.clearTimeout(fallbackTimer);
    };
  }, [motionSafe, visible]);

  const handleTaglineComplete = () => {
    if (!motionSafe) return;

    holdTimerRef.current = window.setTimeout(() => setVisible(false), HOLD_MS);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="splash"
          aria-hidden="true"
          inert
          initial={false}
          exit={
            motionSafe
              ? {
                  opacity: 0,
                  y: "-2%",
                  transition: { duration: 0.52, ease: [0.76, 0, 0.24, 1] },
                }
              : { opacity: 0, transition: { duration: 0 } }
          }
        >
          <div className="splash__stage">
            <motion.span
              className="splash__mark"
              initial={motionSafe ? { opacity: 0, scale: 0.92 } : false}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              MH.
            </motion.span>

            <motion.p
              className="splash__name"
              initial={motionSafe ? { opacity: 0, y: 10 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.28,
                duration: 0.38,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {t("header.fullName")}
            </motion.p>

            <motion.span
              className="splash__line"
              initial={motionSafe ? { scaleX: 0 } : false}
              animate={{ scaleX: 1 }}
              transition={{
                delay: 0.56,
                duration: 0.36,
                ease: [0.22, 1, 0.36, 1],
              }}
            />

            <motion.p
              className="splash__tagline"
              initial={motionSafe ? { opacity: 0, y: 7 } : false}
              animate={{ opacity: 1, y: 0 }}
              onAnimationComplete={handleTaglineComplete}
              transition={{
                delay: 0.78,
                duration: 0.34,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {t("splash.tagline")}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;
