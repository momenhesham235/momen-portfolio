/**
 * Application-wide constants
 * Centralized configuration for magic numbers, URLs, and app settings.
 */

// Pagination
export const PROJECTS_PER_PAGE = 6;
export const PROJECTS_LOAD_MORE_INCREMENT = 6;

// Animation
export const ANIMATION_DURATION = {
  fast: 200,
  normal: 300,
  slow: 500,
};

export const ANIMATION_STAGGER_DELAY = 0.08;

// Intersection Observer
export const LAZY_IMAGE_THRESHOLD = 0.15;

// Form
export const FORMSPREE_FORM_ID = "mdkqrlvy";
export const MESSAGE_MIN_LENGTH = 3;
export const MESSAGE_MAX_LENGTH = 280;

// Toast
export const TOAST_DURATION = 5000;
export const TOAST_POSITION = "top-right";

// Theme
export const THEME_STORAGE_KEY = "mh-editorial-theme";
export const THEME_DARK = "dark";
export const THEME_LIGHT = "light";

// Meta
export const SITE_NAME =
  "Momen Hesham — Software Engineer | Building Scalable Digital Products";
export const SITE_DESCRIPTION =
  "Software Engineer building scalable web and mobile products with a product mindset. Selected work, engineering experience, and verified milestones.";
export const SITE_URL = "https://momen-portfolio-ten.vercel.app/";
export const SITE_IMAGE = `${SITE_URL}Momen_Hesham.png`;

// Files served from /public. Prefixed with the deploy base so they resolve the
// same from any route depth — a relative href breaks on /details/:id.
export const RESUME_URL = `${import.meta.env.BASE_URL}Momen_Hesham_CV.pdf`;
export const AVATAR_URL = `${import.meta.env.BASE_URL}Momen_Hesham-720.webp`;
export const AVATAR_SRC_SET = `${import.meta.env.BASE_URL}Momen_Hesham-384.webp 384w, ${import.meta.env.BASE_URL}Momen_Hesham-720.webp 720w`;

// Social Links
export const SOCIAL_LINKS = {
  github: "https://github.com/momenhesham235",
  linkedin: "https://www.linkedin.com/in/momen-hesham/",
  email: "hmomen235@gmail.com",
  whatsapp: "201062749282",
};
