import { AVATAR_URL, RESUME_URL, SOCIAL_LINKS } from "@app/config/constants";
import { ContactForm } from "@components/forms";
import { useMotionSafe } from "@hooks/use-motion-pref";
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FaWhatsapp } from "react-icons/fa";
import { FiDownload, FiMail } from "react-icons/fi";
import { formatWhatsAppLink } from "@/utils/helpers";
import "./contact.css";

const Contact = () => {
  const { t } = useTranslation("portfolio");
  const motionSafe = useMotionSafe();
  const [formOpen, setFormOpen] = useState(false);

  return (
    <section
      id="contact"
      className="cta-section"
      aria-labelledby="contact-heading"
    >
      <div className="editorial-wrap cta-inner">
        <motion.div
          className="cta-portrait"
          initial={motionSafe ? { opacity: 0, scale: 0.9 } : false}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <img
            src={AVATAR_URL}
            alt=""
            aria-hidden="true"
            className="cta-portrait__img"
            width="56"
            height="56"
            loading="lazy"
          />
        </motion.div>

        <h2 id="contact-heading" className="cta-heading">
          <span className="cta-heading__main">{t("contact.headingLine1")}</span>
          <span className="cta-heading__sub">{t("contact.headingLine2")}</span>
        </h2>

        <div className="cta-actions">
          <button
            type="button"
            onClick={() => setFormOpen((prev) => !prev)}
            className="cta-btn cta-btn--primary"
            aria-expanded={formOpen}
            aria-controls="contact-form-panel"
          >
            <FiMail aria-hidden="true" />
            <span>{t("contact.ctaMessage")}</span>
          </button>

          <a
            href={formatWhatsAppLink(SOCIAL_LINKS.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-btn cta-btn--outline"
          >
            <FaWhatsapp aria-hidden="true" />
            <span>{t("contact.ctaWhatsApp")}</span>
          </a>

          <a
            href={RESUME_URL}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="cta-btn cta-btn--ghost"
          >
            <FiDownload aria-hidden="true" />
            <span>{t("contact.ctaResume")}</span>
          </a>
        </div>

        <p className="cta-meta">{t("contact.metaLine")}</p>

        <AnimatePresence initial={false}>
          {formOpen && (
            <motion.div
              id="contact-form-panel"
              className="cta-form-wrap"
              initial={motionSafe ? { opacity: 0, height: 0, y: 12 } : false}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={motionSafe ? { opacity: 0, height: 0, y: 8 } : undefined}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            >
              <ContactForm />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Contact;
