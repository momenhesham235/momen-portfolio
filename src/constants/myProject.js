/**
 * Verified project catalog for Momen Hesham.
 * Case-study breakdowns are derived directly from each project's real
 * features, architecture, and verified stack — no fabricated metrics.
 */
import {
  airbnb,
  eCommerce,
  eCommerceTs,
  leno,
  projectImageSrcSets,
  productSystemJS,
  twitter,
} from "@assets";

export const optionsSelect = [
  { value: "all" },
  { value: "react" },
  { value: "fullstack" },
  { value: "next" },
  { value: "js" },
  { value: "html" },
];

export const projectsData = [
  {
    id: 6,
    title: "E-Commerce With TypeScript",
    categoryLabel: "React + TypeScript",
    tagline: "Typed storefront with Redux Toolkit, Zod validation, and persistent cart state.",
    description:
      "A fully responsive e-commerce application built with React and TypeScript, featuring product listing, persistent cart management, and validated checkout forms.",
    year: 2026,
    role: "Frontend Developer",
    status: "Live",
    duration: "10 days",
    image: eCommerceTs,
    imageSrcSet: projectImageSrcSets.eCommerceTs,
    imageWidth: 1777,
    imageHeight: 877,
    githubLink: "https://github.com/momenhesham235/ecommerce-typescript",
    liveLink: "https://momenhesham235.github.io/ecommerce-typescript/",
    category: "react",
    caseStudy: {
      problem:
        "Storefront carts and multi-step forms often break silently when API payloads, cart quantities, and validation schemas drift out of sync.",
      approach:
        "Separated container state logic from presentational UI components and enforced end-to-end TypeScript contracts.",
      implementation:
        "Built with React, TypeScript, Redux Toolkit with Redux Persist, Axios, React Hook Form, and Zod schema validation.",
      outcome:
        "Shipped a responsive, type-safe storefront with persistent cart state and validated user flows deployed on GitHub Pages.",
    },
    features: [
      "Encapsulation and Container-Presentation architecture",
      "Redux Toolkit state management with Redux Persist",
      "Schema-validated forms with React Hook Form & Zod",
      "Product listing with dynamic filtering and cart controls",
      "Responsive layout across desktop and mobile",
    ],
    tech: ["React", "TypeScript", "Redux Toolkit", "Axios", "React Hook Form", "Zod"],
    performance: [
      "Persistent client cart across page reloads",
      "Type-safe state & form validation",
      "Responsive layout across viewports",
    ],
  },
  {
    id: 4,
    title: "MERN Stack Twitter",
    categoryLabel: "Full Stack · MERN",
    tagline: "Full-stack social platform with JWT auth, REST APIs, and TanStack Query caching.",
    description:
      "A full-stack Twitter clone built with the MERN stack, featuring JWT authentication, protected routes, social interactions, and scalable REST APIs.",
    year: 2025,
    role: "Full Stack Developer",
    status: "Completed",
    duration: "15 days",
    image: twitter,
    imageSrcSet: projectImageSrcSets.twitter,
    imageWidth: 1468,
    imageHeight: 913,
    githubLink: "https://github.com/momenhesham235/MERN-Stack-Twitter-Clone",
    liveLink: "https://github.com/momenhesham235/MERN-Stack-Twitter-Clone",
    category: "fullstack",
    caseStudy: {
      problem:
        "Social feeds require synchronized server state, secure session boundaries, and paginated feeds without redundant network requests.",
      approach:
        "Paired an Express + MongoDB REST backend with JWT route guards and TanStack Query on the React client.",
      implementation:
        "Implemented registration, login, tweet CRUD, likes, comments, follow/unfollow relationships, and paginated feed queries.",
      outcome:
        "Delivered an end-to-end full-stack social application with cached feed reads and protected REST endpoints.",
    },
    features: [
      "JWT-based authentication & protected routes",
      "Create, edit, and delete tweets (CRUD)",
      "Like, comment, and follow / unfollow flows",
      "RESTful API with Express & MongoDB",
      "Paginated feed queries with TanStack Query",
    ],
    tech: ["MongoDB", "Express.js", "React", "Node.js", "TanStack Query"],
    performance: [
      "Paginated MongoDB queries",
      "Client-side query caching via TanStack Query",
    ],
  },
  {
    id: 3,
    title: "Airbnb Project",
    categoryLabel: "Next.js · SSR",
    tagline: "Server-rendered booking explorer with Next.js App Router and Tailwind CSS.",
    description:
      "A modern Airbnb clone built with Next.js featuring dynamic routing, server-side rendering, Tailwind CSS styling, and OpenWeatherMap API integration.",
    year: 2024,
    role: "Frontend Developer",
    status: "Live",
    duration: "6 days",
    image: airbnb,
    imageSrcSet: projectImageSrcSets.airbnb,
    imageWidth: 1801,
    imageHeight: 930,
    githubLink: "https://github.com/momenhesham235/aribnb-Clone",
    liveLink: "https://aribnb-clone-nine.vercel.app/",
    category: "next",
    caseStudy: {
      problem:
        "Property listing pages need fast initial paint, clean SEO metadata, and dynamic destination routes without heavy client bundles.",
      approach:
        "Leveraged Next.js App Router server rendering alongside modular Tailwind CSS UI primitives.",
      implementation:
        "Built dynamic listing routes, optimized Next Image media delivery, and live destination weather lookup via OpenWeatherMap API.",
      outcome:
        "Deployed a live SSR travel experience on Vercel with dynamic routing and responsive search views.",
    },
    features: [
      "Server-Side Rendering (SSR) for SEO",
      "Dynamic routing with Next.js App Router",
      "Responsive UI built with Tailwind CSS",
      "Optimized media via Next.js Image",
      "OpenWeatherMap API integration",
    ],
    tech: ["Next.js", "React", "Tailwind CSS", "OpenWeatherMap API"],
    performance: [
      "Server-rendered initial HTML",
      "Next.js optimized image loading",
    ],
  },
  {
    id: 5,
    title: "E-Commerce With JavaScript",
    categoryLabel: "React · Zustand",
    tagline: "Fast React storefront powered by Zustand state, Axios, and Framer Motion.",
    description:
      "A responsive e-commerce application built with React, featuring product browsing, real-time search, favorites, and dynamic cart management.",
    year: 2025,
    role: "Frontend Developer",
    status: "Live",
    duration: "5 days",
    image: eCommerce,
    imageSrcSet: projectImageSrcSets.eCommerce,
    imageWidth: 1815,
    imageHeight: 885,
    githubLink:
      "https://github.com/momenhesham235/React-E-Commerce-With-Javascript",
    liveLink:
      "https://momenhesham235.github.io/React-E-Commerce-With-Javascript/",
    category: "react",
    caseStudy: {
      problem:
        "Sharing cart and wishlist state across product cards, search bars, and drawers often leads to prop drilling and unnecessary re-renders.",
      approach:
        "Centralized cart and favorites stores in lightweight Zustand slices with clean modular components.",
      implementation:
        "Integrated Axios data fetching, Swiper product carousels, Framer Motion transitions, and toast feedback.",
      outcome:
        "Shipped a responsive live storefront with instant cart/wishlist updates and live search.",
    },
    features: [
      "Dynamic product listing and live search",
      "Zustand-powered cart & favorites state",
      "Swiper carousels and Framer Motion transitions",
      "Toast feedback via React Hot Toast",
      "Responsive layout across mobile and desktop",
    ],
    tech: ["React", "Zustand", "Axios", "Framer Motion", "Swiper"],
    performance: [
      "Minimal global store re-renders",
      "Responsive multi-device UI",
    ],
  },
  {
    id: 2,
    title: "Product Management System",
    categoryLabel: "JavaScript · CRUD",
    tagline: "Zero-framework CRUD inventory tool with local storage persistence and instant search.",
    description:
      "A complete product management system built with Vanilla JavaScript, enabling users to create, update, delete, and search products with local persistence.",
    year: 2023,
    role: "Frontend Developer",
    status: "Live",
    duration: "2 days",
    image: productSystemJS,
    imageSrcSet: projectImageSrcSets.productSystemJS,
    imageWidth: 1818,
    imageHeight: 743,
    githubLink:
      "https://github.com/momenhesham235/Product-Management-System-Javascript",
    liveLink:
      "https://momenhesham235.github.io/Product-Management-System-Javascript/",
    category: "js",
    caseStudy: {
      problem:
        "Managing inventory records purely in the browser requires predictable state updates, input validation, and persistence without a backend.",
      approach:
        "Built a modular Vanilla JS state-and-DOM cycle backed by browser LocalStorage.",
      implementation:
        "Implemented full CRUD operations, automatic price/tax calculation, form validation, and live title/category filtering.",
      outcome:
        "Delivered an instant, zero-dependency browser CRUD tool deployed live on GitHub Pages.",
    },
    features: [
      "Create, Read, Update, and Delete (CRUD) operations",
      "LocalStorage data persistence",
      "Real-time search by title or category",
      "Automatic total price calculation & validation",
    ],
    tech: ["JavaScript", "HTML", "CSS", "LocalStorage"],
    performance: [
      "Zero external runtime dependencies",
      "Instant DOM updates",
    ],
  },
  {
    id: 1,
    title: "Leno Website",
    categoryLabel: "HTML & CSS",
    tagline: "Semantic responsive agency landing page crafted with CSS Grid, Flexbox, and custom properties.",
    description:
      "A fully responsive agency landing page built with semantic HTML5 and modern CSS layout techniques.",
    year: 2023,
    role: "Frontend Developer",
    status: "Live",
    duration: "3 days",
    image: leno,
    imageSrcSet: projectImageSrcSets.leno,
    imageWidth: 1815,
    imageHeight: 927,
    githubLink: "https://github.com/momenhesham235/template_one",
    liveLink: "https://momenhesham235.github.io/template_one/",
    category: "html",
    caseStudy: {
      problem:
        "Early responsive layouts often rely on heavy CSS frameworks for spacing and grids that can be solved cleanly in native CSS.",
      approach:
        "Structured semantic HTML landmarks and a custom CSS Grid + Flexbox design token sheet.",
      implementation:
        "Built responsive sections, CSS custom properties, smooth anchor navigation, and cross-browser layout rules.",
      outcome:
        "Published a fast, framework-free responsive landing page on GitHub Pages.",
    },
    features: [
      "Semantic HTML5 landmark structure",
      "Modern Flexbox & CSS Grid layout",
      "CSS Variables & custom properties",
      "Cross-browser responsive design",
    ],
    tech: ["HTML", "CSS", "Responsive Design"],
    performance: [
      "Minimal CSS footprint",
      "Fast initial page load",
    ],
  },
];
