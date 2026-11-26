import React, { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProjectCard from "./ProjectCard";
import ProjectNextCard from "./ProjectNextCard";
import SectionTitle from "../common/SectionTitle";
import useProjects from "../../hooks/useProjects";

export function ProjectCarousel() {
  const { projects } = useProjects();
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const handleNext = () => {
    if (projects.length < 2) return;
    setDirection(1);
    setIndex((prev) => (prev + 1) % projects.length);
  };

  const handlePrev = () => {
    if (projects.length < 2) return;
    setDirection(-1);
    setIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const handleSelect = (newIndex) => {
    if (newIndex === index) return;
    setDirection(newIndex > index ? 1 : -1);
    setIndex(newIndex);
  };

  useEffect(() => {
    if (projects.length < 2 || isPaused) return;
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % projects.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused, projects.length, index]);

  if (!projects || projects.length === 0) return null;

  const active = projects[index];
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <section id="projects" className="section-wrap">
      <SectionTitle kicker="Featured Work" title="Project Lab" />

      {/* ================= HORIZONTAL PROJECT CAROUSEL ================= */}
      <div
        className="mx-auto mt-6 md:mt-10 max-w-6xl xl:max-w-7xl w-full flex flex-col md:flex-row gap-5 lg:gap-7 items-stretch justify-center"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* ================= 1. MAIN LARGE PROJECT CARD (~76–78% WIDTH) ================= */}
        <AnimatePresence mode="wait" custom={direction}>
          <ProjectCard
            key={active.title}
            project={active}
            direction={direction}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        </AnimatePresence>

        {/* ================= 2. NEXT PROJECT (SMALL CARD ~22–24% WIDTH) ================= */}
        {projects.length > 1 && (
          <AnimatePresence mode="wait" custom={direction}>
            <ProjectNextCard
              key={nextProject.title}
              project={nextProject}
              index={(index + 1) % projects.length}
              total={projects.length}
              direction={direction}
              onClick={handleNext}
            />
          </AnimatePresence>
        )}
      </div>

      {/* ================= BOTTOM NAVIGATION CONTROLS ================= */}
      <div className="mx-auto mt-7 max-w-6xl xl:max-w-7xl w-full flex items-center justify-center gap-4 px-3">
        {/* Previous / Next Arrows and Counter */}
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            className="p-2.5 rounded-full border border-white/20 bg-white/5 text-white/70 hover:text-white hover:border-white/50 hover:bg-white/10 transition cursor-pointer"
            aria-label="Previous Project"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="text-xs font-mono text-white/70 px-2 tracking-widest">
            {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>
          <button
            onClick={handleNext}
            className="p-2.5 rounded-full border border-white/20 bg-white/5 text-white/70 hover:text-white hover:border-white/50 hover:bg-white/10 transition cursor-pointer"
            aria-label="Next Project"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProjectCarousel;
