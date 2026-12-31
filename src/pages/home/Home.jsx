import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@app/config/constants";
import { SEO } from "@components/common";
import { HeroSkeleton, ProjectsSkeleton, SkillsSkeleton } from "@components/feedback";
import { useScrollToTop } from "@hooks/use-scroll-to-top";
import { lazy, Suspense } from "react";

const Hero       = lazy(() => import("@components/momenPortfolio/Hero/Hero.jsx"));
const Projects   = lazy(() => import("@components/momenPortfolio/Projects/Projects.jsx"));
const Experience = lazy(() => import("@components/momenPortfolio/Experience/Experience.jsx"));
const Skills     = lazy(() => import("@components/momenPortfolio/Skills/Skills.jsx"));
const Milestones = lazy(() => import("@components/momenPortfolio/Milestones/Milestones.jsx"));
const Contact    = lazy(() => import("@components/momenPortfolio/Contact/Contact.jsx"));

const Home = () => {
  useScrollToTop();

  return (
    <>
      <SEO title={SITE_NAME} description={SITE_DESCRIPTION} canonical={SITE_URL} />

      <Suspense fallback={<HeroSkeleton />}>
        <Hero />
      </Suspense>

      <div className="divider" />

      <Suspense fallback={<ProjectsSkeleton />}>
        <Projects />
      </Suspense>

      <div className="divider" />

      <Suspense fallback={null}>
        <Experience />
      </Suspense>

      <div className="divider" />

      <Suspense fallback={<SkillsSkeleton />}>
        <Skills />
      </Suspense>

      <div className="divider" />

      <Suspense fallback={null}>
        <Milestones />
      </Suspense>

      <div className="divider" />

      <Suspense fallback={null}>
        <Contact />
      </Suspense>
    </>
  );
};

export default Home;
