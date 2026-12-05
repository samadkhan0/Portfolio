
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Layers3, BrainCircuit } from "lucide-react";

const focusAreas = [
  {
    number: "01",
    title: "Full-Stack Development",
    description: "Building complete products from thoughtful interfaces to reliable backend systems.",
    icon: Code2,
  },
  {
    number: "02",
    title: "AI & Machine Learning",
    description: "Exploring intelligent applications, NLP, and practical machine learning solutions.",
    icon: BrainCircuit,
  },
  {
    number: "03",
    title: "Product Engineering",
    description: "Turning ideas into useful, intuitive, and carefully engineered digital experiences.",
    icon: Layers3,
  },
];

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-background-glow" />
      <div className="about-grid-pattern" />

      <div className="about-container">
        <motion.div
          className="about-topline"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="about-eyebrow">
            <i />
            A LITTLE ABOUT ME
          </span>
          <span className="about-index">01 / THE PERSON BEHIND THE CODE</span>
        </motion.div>

        <div className="about-intro-grid">
          <motion.div
            className="about-heading-column"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="about-heading">
              More than
              <br />
              just writing
              <br />
              <span>code.</span>
            </h2>

            <div className="about-heading-caption">
              <span className="about-caption-line" />
              <span>CURIOUS BY NATURE. BUILDER BY CHOICE.</span>
            </div>
          </motion.div>

          <motion.div
            className="about-copy-column"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.12 }}
          >
            <span className="about-copy-label">THE INTRODUCTION</span>

            <p className="about-lead">
              I'm Abdul Samad — a Full-Stack Developer and AI Engineer
              focused on building thoughtful digital products and solving
              real-world problems through technology.
            </p>

            <p className="about-body">
              Currently pursuing a Bachelor's degree in Computer Science at
              The Islamia University of Bahawalpur, I enjoy working across
              the stack — from designing interfaces and developing backend
              systems to exploring machine learning and intelligent
              applications.
            </p>

            <p className="about-body">
              I believe good software is more than functionality. It should
              be useful, reliable, intuitive, and built with attention to
              detail.
            </p>

            <a href="#work" className="about-work-link">
              EXPLORE WHAT I BUILD
              <ArrowUpRight size={16} />
            </a>
          </motion.div>
        </div>

        <motion.div
          className="about-focus-grid"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          {focusAreas.map((area) => {
            const Icon = area.icon;

            return (
              <article className="about-focus-card" key={area.number}>
                <div className="about-focus-top">
                  <span>{area.number}</span>
                  <Icon size={19} strokeWidth={1.5} />
                </div>

                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </article>
            );
          })}
        </motion.div>

        <div className="about-bottom-line">
          <span>BASED IN PAKISTAN</span>
          <span>BUILDING WITH PURPOSE <i>✳</i></span>
        </div>
      </div>
    </section>
  );
}
