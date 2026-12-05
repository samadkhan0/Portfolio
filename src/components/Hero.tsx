
"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => <div className="hero-scene-loading" />,
});

export default function Hero() {
  return (
    <>
      <section className="dark-hero" id="top">
        <div className="hero-grid-overlay" />
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />

        <header className="dark-hero-top">
          <motion.div
            className="hero-availability"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="availability-pulse" />
            AVAILABLE FOR OPPORTUNITIES
          </motion.div>

          <motion.span
            className="hero-location-dark"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            BASED IN PAKISTAN
          </motion.span>
        </header>

        <div className="dark-hero-main">
          <div className="dark-hero-copy">
            <motion.p
              className="hero-kicker"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              HELLO, I'M ABDUL SAMAD
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25 }}
            >
              Building
              <br />
              <span className="hero-outline-word">digital</span>
              <br />
              experiences<span className="hero-blue-period">.</span>
            </motion.h1>

            <motion.p
              className="dark-hero-description"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Full-Stack Developer & AI Engineer.
              <br />
              I create thoughtful digital products through code,
              creativity and intelligent technology.
            </motion.p>

            <motion.div
              className="dark-hero-actions"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.65 }}
            >
              <a href="#work" className="hero-primary-link">
                EXPLORE MY WORK <ArrowUpRight size={16} />
              </a>

              <a
                href="/resume.pdf"
                download="Abdul-Samad-Resume.pdf"
                className="hero-secondary-link"
              >
                <Download size={15} /> DOWNLOAD CV
              </a>
            </motion.div>

            <motion.div
              className="hero-social-links"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              <a
                href="https://github.com/samadkhan0"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <span className="hero-github-text">GH</span>
              </a>
              <a
                href="https://linkedin.com/in/samad-baloch-126735342"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
               <span className="linkedin-text">in</span>
              </a>
            </motion.div>
          </div>

          <motion.div
            className="dark-hero-visual"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.25 }}
          >
            <div className="hero-visual-label hero-visual-label-top">
              <span>01 / DIGITAL CRAFT</span>
              <span>3D INTERACTIVE OBJECT</span>
            </div>

            <HeroScene />

            <div className="hero-orbit-caption">
              <span className="caption-line" />
              <span>ENGINEERING MEETS CREATIVITY</span>
            </div>

            <div className="hero-visual-index">01</div>
          </motion.div>
        </div>

        <footer className="dark-hero-bottom">
          <span>DESIGNING · DEVELOPING · BUILDING</span>
          <a href="#about">
            SCROLL TO EXPLORE <ArrowDown size={14} />
          </a>
          <span>© 2026 ABDUL SAMAD</span>
        </footer>
      </section>

      <style jsx global>{`
        .dark-hero {
          min-height: 100svh;
          position: relative;
          isolation: isolate;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 30px 6.2% 24px;
          color: #f4f5f7;
          background: #080a0f;
        }

        .hero-grid-overlay {
          position: absolute;
          inset: 0;
          z-index: -2;
          pointer-events: none;
          opacity: 0.17;
          background-image:
            linear-gradient(rgba(145, 164, 204, 0.12) 1px, transparent 1px),
            linear-gradient(90deg, rgba(145, 164, 204, 0.12) 1px, transparent 1px);
          background-size: 76px 76px;
          mask-image: linear-gradient(to bottom, black, transparent 90%);
        }

        .hero-glow {
          position: absolute;
          z-index: -1;
          pointer-events: none;
          border-radius: 50%;
          filter: blur(100px);
        }

        .hero-glow-one {
          width: 440px;
          height: 440px;
          right: 8%;
          top: 14%;
          background: rgba(35, 76, 158, 0.2);
        }

        .hero-glow-two {
          width: 300px;
          height: 300px;
          left: -12%;
          bottom: -10%;
          background: rgba(23, 54, 105, 0.15);
        }

        .dark-hero-top,
        .dark-hero-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          position: relative;
          z-index: 2;
        }

        .hero-availability,
        .hero-location-dark,
        .hero-kicker,
        .hero-visual-label,
        .hero-orbit-caption,
        .dark-hero-bottom {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.16em;
        }

        .hero-availability {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #c6cad4;
        }

        .availability-pulse {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #79d9a1;
          box-shadow: 0 0 13px rgba(121, 217, 161, 0.8);
          animation: availabilityPulse 2s infinite;
        }

        .hero-location-dark {
          color: #737b8c;
        }

        .dark-hero-main {
          width: 100%;
          max-width: 1450px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 0.95fr;
          align-items: center;
          gap: 20px;
          padding: 45px 0;
        }

        .hero-github-text {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.05em;
}

        .dark-hero-copy {
          position: relative;
          z-index: 2;
          padding: 35px 0;
        }

        .hero-kicker {
          color: #8eaef4;
          margin-bottom: 28px;
        }

        .dark-hero-copy h1 {
          margin: 0;
          font-size: clamp(58px, 7.2vw, 108px);
          line-height: 0.98;
          letter-spacing: -0.075em;
          font-weight: 600;
          color: #f4f5f7;
        }

        .hero-outline-word {
          color: transparent;
          -webkit-text-stroke: 1px rgba(219, 226, 241, 0.75);
        }

        .hero-blue-period {
          color: #739bfa;
        }

        .dark-hero-description {
          color: #969dac;
          font-size: 14px;
          line-height: 1.9;
          max-width: 440px;
          margin-top: 30px;
        }

        .dark-hero-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 26px;
          margin-top: 32px;
        }

        .hero-primary-link,
        .hero-secondary-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          text-decoration: none;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.12em;
          transition: 0.3s ease;
        }

        .hero-primary-link {
          padding: 16px 19px;
          background: #dce7ff;
          color: #0b1020;
          border: 1px solid #dce7ff;
        }

        .hero-primary-link:hover {
          background: #8eafff;
          border-color: #8eafff;
          transform: translateY(-3px);
          box-shadow: 0 10px 35px rgba(91, 140, 255, 0.2);
        }

        .hero-secondary-link {
          color: #c1c6d1;
        }

        .hero-secondary-link:hover {
          color: white;
          transform: translateY(-2px);
        }

        .hero-social-links {
          display: flex;
          gap: 18px;
          margin-top: 45px;
        }

        .hero-social-links a {
          color: #7e8798;
          transition: color 0.25s, transform 0.25s;
        }

        .hero-social-links a:hover {
          color: #a9c4ff;
          transform: translateY(-3px);
        }

        .dark-hero-visual {
          min-width: 0;
          position: relative;
          height: min(620px, 65vw);
          min-height: 390px;
        }

        .hero-scene,
        .hero-scene-loading {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }

        .hero-scene canvas {
          display: block;
        }

        .hero-visual-label {
          position: absolute;
          top: 22px;
          left: 5%;
          right: 5%;
          z-index: 2;
          display: flex;
          justify-content: space-between;
          color: #697386;
          font-size: 9px;
        }

        .hero-orbit-caption {
          position: absolute;
          bottom: 48px;
          left: 8%;
          display: flex;
          align-items: center;
          gap: 12px;
          color: #7f899c;
          font-size: 9px;
        }

        .caption-line {
          width: 30px;
          height: 1px;
          background: #668fe9;
        }

        .hero-visual-index {
          position: absolute;
          right: 4%;
          bottom: 5px;
          font-size: 90px;
          font-weight: 600;
          letter-spacing: -0.08em;
          color: rgba(180, 196, 226, 0.07);
          pointer-events: none;
        }

        .dark-hero-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding-top: 19px;
          color: #687184;
          font-size: 9px;
        }

        .dark-hero-bottom a {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: #b9c3d6;
          text-decoration: none;
          transition: color 0.25s;
        }

        .dark-hero-bottom a:hover {
          color: #8eafff;
        }

        @keyframes availabilityPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.45; }
        }

        @media (max-width: 900px) {
          .dark-hero {
            padding-left: 5%;
            padding-right: 5%;
          }

          .dark-hero-main {
            grid-template-columns: 1fr 0.8fr;
          }

          .dark-hero-copy h1 {
            font-size: clamp(54px, 8vw, 76px);
          }

          .dark-hero-visual {
            height: 480px;
          }
        }

        @media (max-width: 680px) {
          .dark-hero {
            min-height: 100svh;
            padding: 24px 6% 20px;
          }

          .hero-location-dark,
          .dark-hero-bottom > span:first-child {
            display: none;
          }

          .dark-hero-main {
            grid-template-columns: 1fr;
            gap: 0;
            padding: 55px 0 35px;
          }

          .dark-hero-copy {
            padding: 0;
          }

          .hero-kicker {
            margin-bottom: 20px;
          }

          .dark-hero-copy h1 {
            font-size: clamp(54px, 13vw, 82px);
          }

          .dark-hero-description {
            margin-top: 22px;
            font-size: 13px;
          }

          .dark-hero-actions {
            gap: 20px;
            margin-top: 25px;
          }

          .hero-social-links {
            margin-top: 28px;
          }

          .dark-hero-visual {
            height: 330px;
            min-height: 330px;
            margin-top: -10px;
          }

          .hero-visual-label {
            top: 12px;
            font-size: 8px;
          }

          .hero-orbit-caption {
            bottom: 18px;
          }

          .hero-visual-index {
            font-size: 60px;
          }

          .dark-hero-bottom {
            font-size: 8px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .availability-pulse {
            animation: none;
          }
        }
      `}</style>
    </>
  );
}
