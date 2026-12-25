import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, X } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { projects, type ProjectItem } from '@/data/projects';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { MOTION_EASE } from '@/lib/animations';
import { ProjectCard } from './ProjectCard';
import './Projects.css';

export function Projects() {
  const reducedMotion = useReducedMotion();
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!activeProject) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [activeProject]);

  return (
    <section id="projects" className="section projects-staircase-section">
      <div className="container">
        <SectionHeading
          eyebrow="03 / Exhibition"
          title="SELECTED WORKS"
          subtitle="An ascending staircase of four engineered builds. Select any elevated platform to inspect architecture, highlights, and technologies."
        />

        {/* Diagonal Ascending 3D Staircase Gallery over Reflective Dark Floor */}
        <div className="staircase-scene" role="list" aria-label="Project staircase showcase">
          <div className="staircase-floor" aria-hidden="true" />
          <div className="staircase-ambient" aria-hidden="true" />

          <div className="staircase-track">
            {projects.map((project, index) => (
              <div key={project.id} className="staircase-slot" role="listitem">
                <ProjectCard
                  project={project}
                  index={index}
                  isSelected={activeProject?.id === project.id}
                  onSelect={setActiveProject}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Atmospheric Project Details Modal */}
      <AnimatePresence>
        {activeProject ? (
          <motion.div
            className="project-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeProject.title} project details`}
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              className="project-modal-panel"
              initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.34, ease: MOTION_EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="project-modal-head">
                <div className="flex items-center gap-3">
                  <span className="project-modal-index">{activeProject.index}</span>
                  <span className="project-modal-sub">{activeProject.subtitle}</span>
                </div>
                <button
                  type="button"
                  className="project-modal-close"
                  aria-label="Close project details"
                  onClick={() => setActiveProject(null)}
                >
                  <X size={18} />
                </button>
              </div>

              <h3 className="project-modal-title">{activeProject.title}</h3>
              <p className="project-modal-desc">{activeProject.description}</p>

              {activeProject.highlightMetric ? (
                <div className="project-modal-metric">
                  <span className="project-modal-metric-val">
                    {activeProject.highlightMetric.value}
                  </span>
                  <span className="project-modal-metric-label">
                    {activeProject.highlightMetric.label}
                  </span>
                </div>
              ) : activeProject.deployed ? (
                <div className="project-modal-deployed">
                  <span className="project-deployed-dot" aria-hidden="true" />
                  <span>Deployed Project</span>
                </div>
              ) : null}

              <div className="project-modal-block">
                <span className="project-modal-label">Key Features</span>
                <ul className="project-modal-features">
                  {activeProject.features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>
              </div>

              <div className="project-modal-block">
                <span className="project-modal-label">Technologies</span>
                <div className="project-modal-tech">
                  {activeProject.technologies.map((tech) => (
                    <span key={tech} className="project-modal-tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-modal-actions">
                {activeProject.repoUrl ? (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                    aria-label={`View ${activeProject.title} repository on GitHub`}
                  >
                    <Github size={14} />
                    GitHub
                  </a>
                ) : null}

                {activeProject.liveUrl ? (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    aria-label={`Open ${activeProject.title} live demo`}
                  >
                    <ExternalLink size={14} />
                    Live Demo
                  </a>
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
