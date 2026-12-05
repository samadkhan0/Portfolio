
"use client";

import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Mail,
  MoveUpRight,
} from "lucide-react";

const socials = [
  {
    name: "GitHub",
    handle: "@samadkhan0",
    url: "https://github.com/samadkhan0",
  },
  {
    name: "LinkedIn",
    handle: "Let's connect professionally",
    url: "https://linkedin.com/in/samad-baloch-126735342",
  },
];

export default function Contact() {
  return (
    <>
      <section className="contact-section" id="contact">
        <div className="contact-orb contact-orb-one" />
        <div className="contact-orb contact-orb-two" />
        <div className="contact-grid-bg" />

        <div className="contact-container">
          <motion.div
            className="contact-eyebrow-row"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="contact-eyebrow">
              <span className="contact-eyebrow-line" />
              HAVE AN IDEA? LET'S TALK
            </span>

            <span className="contact-index">05 / CONTACT</span>
          </motion.div>

          <div className="contact-main">
            <motion.div
              className="contact-heading-wrap"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="contact-heading">
                Let's build
                <br />
                <span className="contact-heading-second">
                  something
                </span>
                <br />
                <span className="contact-heading-accent">
                  extraordinary.
                </span>
              </h2>

              <div className="contact-heading-decoration">
                <ArrowDownRight size={35} strokeWidth={1} />
              </div>
            </motion.div>

            <motion.div
              className="contact-message"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
            >
              <span className="contact-message-label">
                A LITTLE ABOUT THIS NEXT STEP
              </span>

              <p>
                Have an interesting idea, a challenging problem, or an
                opportunity worth exploring? I'm always interested in
                connecting with people who love building meaningful things.
              </p>

              <a
  className="contact-email-link"
  href="https://mail.google.com/mail/?view=cm&fs=1&to=abdulsamadkhan2512@gmail.com&su=Let's%20connect"
  target="_blank"
  rel="noopener noreferrer"
>
  <span className="contact-email-icon">
    <Mail size={19} />
  </span>
  <span>Send me an email</span>
  <MoveUpRight size={19} />
</a>

              <span className="contact-email-address">
                abdulsamadkhan2512@gmail.com
              </span>
            </motion.div>
          </div>

          <motion.div
            className="contact-bottom-panel"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="contact-availability">
              <span className="contact-status-dot" />
              <div>
                <strong>OPEN TO OPPORTUNITIES</strong>
                <span>Let's discuss what we can create together.</span>
              </div>
            </div>

            <div className="contact-social-list">
              {socials.map((social, index) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-link"
                >
                  <span className="contact-social-number">
                    0{index + 1}
                  </span>
                  <span className="contact-social-name">
                    <strong>{social.name}</strong>
                    <small>{social.handle}</small>
                  </span>
                  <ArrowUpRight size={18} />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="portfolio-footer">
        <a href="#top" className="footer-brand">
          samad<span>.</span>
        </a>

        <span className="footer-credit">
          DESIGNED & BUILT BY ABDUL SAMAD
        </span>

        <a href="#top" className="footer-back-top">
          BACK TO TOP <ArrowUpRight size={14} />
        </a>

        <span className="footer-copyright">
          © 2026 — ALL RIGHTS RESERVED
        </span>
      </footer>
    </>
  );
}
