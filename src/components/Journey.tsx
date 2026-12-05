
"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  Code2,
  BrainCircuit,
  Rocket,
  ArrowUpRight,
} from "lucide-react";

const milestones = [
  {
    id: "01",
    period: "2023 — 2027",
    status: "CURRENTLY PURSUING",
    title: "BS Computer Science",
    organization: "The Islamia University of Bahawalpur",
    description:
      "Building a strong foundation in computer science, software engineering, algorithms, databases and intelligent computing.",
    details: ["Semester 6", "CGPA 3.48 / 4.00"],
    icon: GraduationCap,
    type: "Education",
  },
  {
    id: "02",
    period: "2024 — PRESENT",
    status: "CONTINUOUS DEVELOPMENT",
    title: "Full-Stack Development",
    organization: "Independent Projects & Learning",
    description:
      "Designing and developing full-stack applications, working across frontend interfaces, backend APIs, authentication, databases and deployment.",
    details: ["React & Next.js", "Django & Node.js", "REST APIs"],
    icon: Code2,
    type: "Development",
  },
  {
    id: "03",
    period: "2025 — PRESENT",
    status: "EXPLORING & BUILDING",
    title: "AI & Machine Learning",
    organization: "Independent Projects & Research",
    description:
      "Exploring machine learning and natural language processing through practical applications, model experimentation and explainable AI.",
    details: ["PyTorch", "Scikit-learn", "Transformers & NLP"],
    icon: BrainCircuit,
    type: "Artificial Intelligence",
  },
  {
    id: "04",
    period: "ONGOING",
    status: "ALWAYS BUILDING",
    title: "Independent Product Development",
    organization: "Personal Projects",
    description:
      "Turning ideas into usable digital products, experimenting with modern technologies and continuously improving engineering practices.",
    details: ["Product thinking", "Problem solving", "Continuous learning"],
    icon: Rocket,
    type: "Projects",
  },
];

export default function Journey() {
  return (
    <section className="journey-section" id="journey">
      <div className="journey-container">
        <motion.div
          className="journey-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="journey-eyebrow">03 / THE JOURNEY</span>

          <h2>
            The path <span>so far.</span>
          </h2>

          <p>
            Every project, challenge and new technology is another
            step in becoming a better engineer.
          </p>
        </motion.div>

        <div className="journey-timeline">
          <div className="journey-track" />

          {milestones.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.id}
                className={`journey-item ${
                  index % 2 === 0 ? "left" : "right"
                }`}
                initial={{ opacity: 0, y: 55 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.12,
                }}
              >
                <div className="journey-node">
                  <span>{item.id}</span>
                </div>

                <div className="journey-card">
                  <div className="journey-card-top">
                    <span className="journey-period">{item.period}</span>
                    <span className="journey-status">{item.status}</span>
                  </div>

                  <div className="journey-icon">
                    <Icon size={23} strokeWidth={1.5} />
                  </div>

                  <span className="journey-type">{item.type}</span>

                  <h3>{item.title}</h3>

                  <h4>{item.organization}</h4>

                  <p>{item.description}</p>

                  <div className="journey-tags">
                    {item.details.map((detail) => (
                      <span key={detail}>{detail}</span>
                    ))}
                  </div>

                  <div className="journey-card-bottom">
                    <span>ABDUL SAMAD</span>
                    <ArrowUpRight size={16} />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="journey-end"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="journey-end-dot" />
          <p>THE JOURNEY CONTINUES</p>
        </motion.div>
      </div>
    </section>
  );
}
