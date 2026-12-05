import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/profile.js';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built"
          description="A selection of projects I've worked on over the past year."
        />

        <div className="project-list">
          {projects.map((project, i) => (
            <Reveal key={project.title} className={`project-card ${i % 2 ? 'is-reversed' : ''}`}>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-media"
                tabIndex={-1}
                aria-hidden="true"
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  decoding="async"
                  width="1600"
                  height="900"
                />
              </a>

              <div className="project-body">
                <span className="project-index">{String(i + 1).padStart(2, '0')}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {project.tags.length > 0 && (
                  <ul className="tag-list">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                )}
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost btn-sm"
                >
                  {project.linkLabel} <ArrowUpRight size={16} />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
