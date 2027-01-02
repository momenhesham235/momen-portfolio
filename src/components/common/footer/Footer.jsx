import { RESUME_URL, SOCIAL_LINKS } from "@app/config/constants";
import { showSuccessToast } from "@app/config/toast";
import { socialLinks } from "@constants/heroData";
import { projectsData } from "@constants/myProject";
import { useMotionSafe } from "@hooks/use-motion-pref";
// eslint-disable-next-line no-unused-vars
import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiArrowUp, FiCheck, FiCopy } from "react-icons/fi";
import { Link } from "react-router-dom";
import { formatEmailLink, formatWhatsAppLink, getCurrentYear } from "@/utils/helpers";
import "./footer.css";

const Footer = () => {
  const { t } = useTranslation("common");
  const motionSafe = useMotionSafe();
  const footerRef = useRef(null);
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  // Dramatic rise & edge-to-edge reveal as the light page hands off to dark
  const y = useTransform(scrollYProgress, [0, 1], [36, 0]);
  const wordScale = useTransform(scrollYProgress, [0.2, 1], [0.96, 1]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_LINKS.email);
      setCopied(true);
      await showSuccessToast(t("footer.copiedEmail"));
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      /* fallback: mailto link remains directly clickable */
    }
  };

  const featuredWork = projectsData.slice(0, 4);

  return (
    <motion.footer
      ref={footerRef}
      className="dark-footer"
      id="footer"
      style={motionSafe ? { y } : undefined}
    >
      <div className="editorial-wrap dark-footer__inner">
        <div className="dark-footer__top">
          {/* ── Left: Large Contact Email + Copy + Location ── */}
          <div className="dark-footer__lead">
            <div className="dark-footer__email-row">
              <a
                href={formatEmailLink(SOCIAL_LINKS.email)}
                className="dark-footer__email"
              >
                {SOCIAL_LINKS.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="dark-footer__copy"
                aria-label={t("footer.copyEmail")}
                title={t("footer.copyEmail")}
              >
                {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
              </button>
            </div>
            <p className="dark-footer__location">{t("footer.locationLine")}</p>
            <p className="dark-footer__copy-note">
              {t("footer.copyright", { year: getCurrentYear() })} · {t("footer.role")}
            </p>
          </div>

          {/* ── Right: 3-Column Directory (WORK · ELSEWHERE · CONNECT) ── */}
          <div className="dark-footer__cols">
            <div className="dark-footer__col">
              <h3 className="dark-footer__col-title">{t("footer.workTitle")}</h3>
              <ul className="dark-footer__list">
                {featuredWork.map((proj) => (
                  <li key={proj.id}>
                    <Link to={`/details/${proj.id}`} className="dark-footer__link">
                      {proj.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="dark-footer__col">
              <h3 className="dark-footer__col-title">{t("footer.elsewhereTitle")}</h3>
              <ul className="dark-footer__list" aria-label={t("socials.ariaList")}>
                {socialLinks.map(({ id, link, key }) => (
                  <li key={id}>
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="dark-footer__link"
                    >
                      {t(`socials.${key}`)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="dark-footer__col">
              <h3 className="dark-footer__col-title">{t("footer.connectTitle")}</h3>
              <ul className="dark-footer__list">
                <li>
                  <a
                    href={formatEmailLink(SOCIAL_LINKS.email)}
                    className="dark-footer__link"
                  >
                    Email
                  </a>
                </li>
                <li>
                  <a
                    href={formatWhatsAppLink(SOCIAL_LINKS.whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dark-footer__link"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href={RESUME_URL}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dark-footer__link"
                  >
                    {t("header.resume")} (PDF)
                  </a>
                </li>
                <li>
                  <a href="#home" className="dark-footer__link dark-footer__top-link">
                    <span>{t("footer.backToTop")}</span>
                    <FiArrowUp aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* ── Edge-to-Edge Oversized Brand Wordmark ── */}
      <motion.div
        className="dark-footer__wordmark-wrap"
        style={motionSafe ? { scale: wordScale } : undefined}
        aria-hidden="true"
      >
        <p className="dark-footer__wordmark">MOMEN HESHAM</p>
      </motion.div>
    </motion.footer>
  );
};

export default Footer;
