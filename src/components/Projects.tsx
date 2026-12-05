
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";

const projects = [
  {
    number: "01",
    name: "Matinee",
    category: "REAL-TIME WEB APPLICATION",
    description:
      "A private screening room for YouTube. Create rooms, invite friends, synchronize playback, chat, and react together in real time.",
    technologies: ["React", "Firebase", "JavaScript", "CSS"],
    github: "https://github.com/samadkhan0/Matinee",
    live: "https://matinee-bbfca.web.app",
    visual: "matinee",
    featured: true,
  },
  {
    number: "02",
    name: "Hate Speech Detector",
    category: "AI / MACHINE LEARNING",
    description:
      "A full-stack NLP application comparing traditional machine learning with fine-tuned DistilBERT, featuring explainable predictions with LIME.",
    technologies: ["Python", "PyTorch", "DistilBERT", "Django", "React"],
    github: "https://github.com/samadkhan0/Hate-speech-detector",
    visual: "ai",
    featured: true,
  },
  {
    number: "03",
    name: "Algorithm Visualizer",
    category: "INTERACTIVE LEARNING TOOL",
    description:
      "An interactive algorithm playground that visualizes sorting, searching, graph traversal, and dynamic programming step by step.",
    technologies: ["React 19", "TypeScript", "Vite", "Algorithms"],
    github: "https://github.com/samadkhan0/Algorithum-visualizer",
    visual: "algorithm",
  },
  {
    number: "04",
    name: "Car Rental System",
    category: "FULL-STACK WEB APPLICATION",
    description:
      "A complete rental management platform with authentication, car listings, booking workflows, wishlists, and administrative controls.",
    technologies: ["Python", "Django", "SQLite", "Bootstrap"],
    github: "https://github.com/samadkhan0/CarRentalSystem",
    visual: "rental",
  },
  {
    number: "05",
    name: "Whispr",
    category: "SOCIAL WEB APPLICATION",
    description:
      "An anonymous social experience for sharing secrets, receiving tells, and keeping private notes through a minimal interface.",
    technologies: ["Node.js", "Express", "JavaScript", "SQLite"],
    github: "https://github.com/samadkhan0/Whispr",
    visual: "whispr",
  },
];

function ProjectVisual({ type }: { type: string }) {
  return (
    <div className={`project-visual project-visual-${type}`}>
      <div className="visual-window">
        <div className="visual-window-bar">
          <div className="window-dots">
            <i />
            <i />
            <i />
          </div>
          <span>PROJECT PREVIEW</span>
          <span className="visual-window-menu">•••</span>
        </div>

        {type === "matinee" && (
          <div className="matinee-preview">
            <div className="matinee-brand">matinee<span>.</span></div>
            <div className="matinee-screen">
              <div className="matinee-play">▶</div>
              <span>YOUR PRIVATE SCREENING ROOM</span>
            </div>
            <div className="matinee-controls">
              <span>◀◀</span>
              <span className="matinee-progress" />
              <span>▶▶</span>
            </div>
            <div className="matinee-avatars">
              <i>S</i><i>A</i><i>M</i><span>+3 watching</span>
            </div>
          </div>
        )}

        {type === "ai" && (
          <div className="ai-preview">
            <div className="ai-heading">
              <span>MODEL ANALYSIS</span>
              <span className="ai-status">● SYSTEM ONLINE</span>
            </div>
            <div className="ai-input">
              "This is an example text for model classification..."
            </div>
            <div className="ai-result">
              <div>
                <span>PREDICTION</span>
                <strong>Neutral</strong>
              </div>
              <div className="ai-score">92%</div>
            </div>
            <div className="ai-bars">
              <div><span>Neutral</span><i><b style={{ width: "92%" }} /></i></div>
              <div><span>Offensive</span><i><b style={{ width: "48%" }} /></i></div>
              <div><span>Hate</span><i><b style={{ width: "15%" }} /></i></div>
            </div>
          </div>
        )}

        {type === "algorithm" && (
          <div className="algorithm-preview">
            <div className="algorithm-label">BUBBLE SORT / VISUALIZATION</div>
            <div className="algorithm-bars">
              {[35, 70, 48, 90, 58, 110, 78, 45].map((height, index) => (
                <i
                  key={index}
                  style={{ height: `${height}px` }}
                  className={index === 3 || index === 5 ? "active-bar" : ""}
                />
              ))}
            </div>
            <div className="algorithm-controls">
              <span>STEP 04 / 12</span>
              <span>◀ &nbsp; ▶ &nbsp; ↻</span>
            </div>
            <div className="algorithm-code">
              <span>01</span> for (let i = 0; i {"<"} n; i++)
              <br />
              <span>02</span> &nbsp; compare adjacent elements
            </div>
          </div>
        )}

        {type === "rental" && (
          <div className="rental-preview">
            <div className="rental-nav">DRIVE<span>NOW.</span><small>EXPLORE CARS</small></div>
            <div className="rental-heading">Find your next <em>drive.</em></div>
            <div className="rental-car">
              <div className="car-body" />
              <div className="car-wheel wheel-one" />
              <div className="car-wheel wheel-two" />
            </div>
            <div className="rental-bottom"><span>AVAILABLE VEHICLES</span><strong>Explore collection ↗</strong></div>
          </div>
        )}

        {type === "whispr" && (
          <div className="whispr-preview">
            <div className="whispr-brand">whispr<span>.</span></div>
            <div className="whispr-card">
              <span>ANONYMOUS CONFESSION</span>
              <p>"Sometimes the best conversations are the ones where nobody knows who you are."</p>
              <div className="whispr-reactions">🔥 &nbsp; 24 &nbsp; 👀 &nbsp; 18 &nbsp; ✨ &nbsp; 9</div>
            </div>
            <div className="whispr-footer">YOUR SPACE. YOUR SECRETS.</div>
          </div>
        )}
      </div>
      <div className="visual-glow" />
    </div>
  );
}

export default function Projects() {
  return (
    <section className="projects-section" id="work">
      <div className="projects-container">
        <motion.div
          className="projects-header"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <span className="eyebrow">SELECTED WORK / 2024—2026</span>
            <h2>Things I've <span>built.</span></h2>
          </div>
          <p>
            A collection of experiments, products, and engineering projects
            shaped by curiosity and a passion for building useful things.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              key={project.number}
              className={`project-card ${project.featured ? "project-card-featured" : ""}`}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.65, delay: index * 0.08 }}
            >
              <ProjectVisual type={project.visual} />

              <div className="project-info">
                <div className="project-meta">
                  <span>{project.category}</span>
                  <span>/{project.number}</span>
                </div>

                <div className="project-title-row">
                  <h3>{project.name}</h3>
                  <div className="project-links">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} GitHub`}>
                      <span>GitHub</span>
                      <ArrowUpRight size={17} />
                    </a>
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} live demo`}>
                        <ExternalLink size={17} />
                      </a>
                    )}
                  </div>
                </div>

                <p>{project.description}</p>

                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="projects-footer">
          <span>MORE EXPERIMENTS & CODE</span>
          <a href="https://github.com/samadkhan0" target="_blank" rel="noopener noreferrer">
            Explore GitHub <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
