
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Layers3,
  BrainCircuit,
  Database,
  Wrench,
  Sparkles,
} from "lucide-react";

const categories = [
  { name: "All", icon: Sparkles },
  { name: "Frontend", icon: Layers3 },
  { name: "Backend", icon: Code2 },
  { name: "AI & ML", icon: BrainCircuit },
  { name: "Database", icon: Database },
  { name: "Tools", icon: Wrench },
];

const technologies = [
  { name: "React", category: "Frontend", level: "Advanced", symbol: "⚛", color: "#61DAFB" },
  { name: "Next.js", category: "Frontend", level: "Intermediate", symbol: "N", color: "#FFFFFF" },
  { name: "JavaScript", category: "Frontend", level: "Advanced", symbol: "JS", color: "#F7DF1E" },
  { name: "TypeScript", category: "Frontend", level: "Intermediate", symbol: "TS", color: "#3178C6" },
  { name: "Tailwind CSS", category: "Frontend", level: "Advanced", symbol: "TW", color: "#38BDF8" },
  { name: "HTML & CSS", category: "Frontend", level: "Advanced", symbol: "5", color: "#E87943" },
  { name: "Python", category: "Backend", level: "Advanced", symbol: "Py", color: "#FFD43B" },
  { name: "Django", category: "Backend", level: "Intermediate", symbol: "Dj", color: "#44B78B" },
  { name: "Node.js", category: "Backend", level: "Intermediate", symbol: "JS", color: "#68A063" },
  { name: "Express.js", category: "Backend", level: "Intermediate", symbol: "Ex", color: "#FFFFFF" },
  { name: "C#", category: "Backend", level: "Intermediate", symbol: "C#", color: "#A78BFA" },
  { name: "PyTorch", category: "AI & ML", level: "Intermediate", symbol: "Pt", color: "#EE4C2C" },
  { name: "Scikit-learn", category: "AI & ML", level: "Intermediate", symbol: "Sk", color: "#F59E0B" },
  { name: "Transformers", category: "AI & ML", level: "Intermediate", symbol: "Tr", color: "#FACC15" },
  { name: "MongoDB", category: "Database", level: "Intermediate", symbol: "M", color: "#47A248" },
  { name: "MySQL", category: "Database", level: "Intermediate", symbol: "SQL", color: "#60A5FA" },
  { name: "SQLite", category: "Database", level: "Intermediate", symbol: "DB", color: "#93C5FD" },
  { name: "Git & GitHub", category: "Tools", level: "Advanced", symbol: "Git", color: "#F97316" },
  { name: "Vite", category: "Tools", level: "Intermediate", symbol: "V", color: "#A78BFA" },
];

export default function TechStack3D() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedTech, setSelectedTech] = useState<string | null>(null);

  const filteredTechnologies =
    activeCategory === "All"
      ? technologies
      : technologies.filter((tech) => tech.category === activeCategory);

  const selected = technologies.find((tech) => tech.name === selectedTech);

  return (
    <section className="tech3d-section" id="tech-stack">
      <div className="tech3d-container">
        <motion.div
          className="tech3d-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <span className="tech3d-eyebrow">02 / MY TECHNOLOGIES</span>
          <h2>
            My digital <span>toolkit.</span>
          </h2>
          <p>
            Technologies I use to turn ideas into functional,
            scalable and intelligent digital experiences.
          </p>
        </motion.div>

        <div className="tech3d-layout">
          <div className="tech3d-sidebar">
            <span className="tech3d-label">EXPLORE CATEGORIES</span>

            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <button
                  key={category.name}
                  className={`tech3d-filter ${
                    activeCategory === category.name ? "active" : ""
                  }`}
                  onClick={() => {
                    setActiveCategory(category.name);
                    setSelectedTech(null);
                  }}
                >
                  <Icon size={17} />
                  {category.name}
                  <span>
                    {category.name === "All"
                      ? technologies.length
                      : technologies.filter(
                          (tech) => tech.category === category.name
                        ).length}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="tech3d-main">
            <div className="tech3d-grid">
              <AnimatePresence mode="popLayout">
                {filteredTechnologies.map((tech, index) => (
                  <motion.button
                    key={tech.name}
                    layout
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{
                      duration: 0.35,
                      delay: index * 0.025,
                    }}
                    whileHover={{
                      y: -8,
                      rotateX: 5,
                      rotateY: -5,
                      scale: 1.035,
                    }}
                    whileTap={{ scale: 0.96 }}
                    className={`tech3d-card ${
                      selectedTech === tech.name ? "selected" : ""
                    }`}
                    onClick={() =>
                      setSelectedTech(
                        selectedTech === tech.name ? null : tech.name
                      )
                    }
                    style={{
                      ["--tech-color" as string]: tech.color,
                    }}
                  >
                    <span className="tech3d-symbol">{tech.symbol}</span>
                    <span className="tech3d-name">{tech.name}</span>
                    <span className="tech3d-category">{tech.category}</span>
                    <span className="tech3d-card-glow" />
                  </motion.button>
                ))}
              </AnimatePresence>
            </div>

            <AnimatePresence mode="wait">
              {selected && (
                <motion.div
                  key={selected.name}
                  className="tech3d-detail"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                >
                  <div>
                    <span className="tech3d-label">SELECTED TECHNOLOGY</span>
                    <h3>{selected.name}</h3>
                  </div>
                  <div className="tech3d-detail-right">
                    <span>{selected.category}</span>
                    <strong>{selected.level}</strong>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="tech3d-footer">
              <span>
                <span className="tech3d-live-dot" />
                {filteredTechnologies.length} TECHNOLOGIES
              </span>
              <span>SELECT A CARD TO EXPLORE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
