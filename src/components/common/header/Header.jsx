import { AVATAR_URL, RESUME_URL } from "@app/config/constants";
import { navbarData } from "@constants/navbar";
import { useActiveSection } from "@hooks/use-active-section";
import { useFocusTrap } from "@hooks/use-focus-trap";
import { useLanguage } from "@hooks/use-language";
import { useLockBodyScroll } from "@hooks/use-lock-body-scroll";
import { useScrollEffect } from "@hooks/use-scroll-effect";
import { useTheme } from "@hooks/use-theme";
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FiArrowUpRight, FiDownload } from "react-icons/fi";
import { IoClose, IoMoonOutline } from "react-icons/io5";
import { LuSun } from "react-icons/lu";
import { MdLanguage } from "react-icons/md";
import "./header.css";

const Header = () => {
  const { t } = useTranslation("common");
  const [showMenu, setShowMenu] = useState(false);

  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage } = useLanguage();
  const { scrolled } = useScrollEffect(16);
  const activeSection = useActiveSection();

  const menuRef = useFocusTrap(showMenu);
  useLockBodyScroll(showMenu);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 38,
    restDelta: 0.001,
  });

  const closeMenu = () => setShowMenu(false);
  const langLabel = language.toUpperCase();
  const isDark = theme === "dark";
  const themeAriaLabel = isDark
    ? t("theme.switchToLight")
    : t("theme.switchToDark");

  return (
    <header
      className={`header${scrolled ? " header--scrolled" : ""}`}
      id="header"
    >
      <div className="header__inner">
        {/* ── Brand: portrait avatar + name ── */}
        <a
          href="#home"
          className="header__brand"
          aria-label={t("header.backToTop")}
        >
          <img
            src={AVATAR_URL}
            alt=""
            aria-hidden="true"
            className="header__avatar"
            width="30"
            height="30"
          />
          <span className="header__brand-name">{t("header.brand")}</span>
        </a>

        {/* ── Desktop Navigation ── */}
        <nav className="header__nav" aria-label="Main Navigation">
          <ul className="header__nav-list">
            {navbarData.map((item) => {
              const sectionId = item.link.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <li key={item.id} className="header__nav-item">
                  <a
                    href={item.link}
                    className={`header__nav-link${isActive ? " header__nav-link--active" : ""}`}
                    aria-current={isActive ? "location" : undefined}
                  >
                    {t(`nav.${item.key}`)}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* ── Right Actions ── */}
        <div className="header__actions">
          <button
            type="button"
            className="header__lang-btn"
            onClick={toggleLanguage}
            aria-label={t("header.toggleLanguage")}
            title={t("header.toggleLanguage")}
          >
            <MdLanguage aria-hidden="true" />
            <span>{langLabel}</span>
          </button>

          <button
            type="button"
            className="header__theme-btn"
            onClick={toggleTheme}
            aria-label={themeAriaLabel}
            title={themeAriaLabel}
          >
            {isDark ? (
              <LuSun aria-hidden="true" />
            ) : (
              <IoMoonOutline aria-hidden="true" />
            )}
          </button>

          {/* Desktop Contact Pill */}
          <a href="#contact" className="header__contact-pill">
            <span>{t("header.contactPill")}</span>
          </a>

          {/* Mobile Menu Pill */}
          <button
            type="button"
            className="header__menu-pill"
            onClick={() => setShowMenu(true)}
            aria-label={t("header.openMenu")}
            aria-expanded={showMenu}
            aria-controls="mobile-drawer"
          >
            <span>{t("header.menuPill")}</span>
          </button>
        </div>
      </div>

      {/* Subtle scroll progress hairline */}
      <motion.div
        className="header__progress"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {showMenu && (
          <motion.div
            className="mobile-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div
              className="mobile-overlay__backdrop"
              onClick={closeMenu}
              aria-hidden="true"
            />

            <motion.div
              className="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              id="mobile-drawer"
              ref={menuRef}
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="mobile-drawer__header">
                <button
                  type="button"
                  className="header__brand"
                  onClick={() => {
                    closeMenu();
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  aria-label={t("header.backToTop")}
                >
                  <img
                    src={AVATAR_URL}
                    alt=""
                    aria-hidden="true"
                    className="header__avatar"
                    width="30"
                    height="30"
                  />
                  <span className="header__brand-name">{t("header.brand")}</span>
                </button>
                <button
                  type="button"
                  className="mobile-drawer__close"
                  onClick={closeMenu}
                  aria-label={t("header.closeMenu")}
                >
                  <IoClose aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile Navigation">
                <ul className="mobile-drawer__nav">
                  {navbarData.map((item, index) => {
                    const sectionId = item.link.replace("#", "");
                    const isActive = activeSection === sectionId;
                    return (
                      <li key={item.id}>
                        <a
                          href={item.link}
                          className={`mobile-drawer__link${isActive ? " mobile-drawer__link--active" : ""}`}
                          onClick={closeMenu}
                        >
                          <span className="mobile-drawer__index" aria-hidden="true">
                            0{index + 1}
                          </span>
                          <span>{t(`nav.${item.key}`)}</span>
                          <FiArrowUpRight className="mobile-drawer__arrow" aria-hidden="true" />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mobile-drawer__footer">
                <div className="mobile-drawer__toggles">
                  <button
                    type="button"
                    className="header__lang-btn"
                    onClick={toggleLanguage}
                    aria-label={t("header.toggleLanguage")}
                  >
                    <MdLanguage aria-hidden="true" />
                    <span>{langLabel}</span>
                  </button>
                  <button
                    type="button"
                    className="header__theme-btn"
                    onClick={toggleTheme}
                    aria-label={themeAriaLabel}
                  >
                    {isDark ? (
                      <LuSun aria-hidden="true" />
                    ) : (
                      <IoMoonOutline aria-hidden="true" />
                    )}
                  </button>
                </div>

                <a
                  href={RESUME_URL}
                  className="mobile-drawer__resume"
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FiDownload aria-hidden="true" />
                  <span>{t("header.downloadResume")}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
