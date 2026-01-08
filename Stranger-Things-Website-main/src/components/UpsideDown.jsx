import React from "react";
import { motion } from "framer-motion";
import "./UpsideDown.css";

const UpsideDown = () => {
  return (
    <section className="upside-section">

      {/* Background overlay */}
      <motion.div
        className="upside-overlay"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1.8 }}
      />

      {/* Title */}
      <motion.h1
        className="upside-title"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        THE UPSIDE DOWN
      </motion.h1>

      {/* Text */}
      <motion.p
        className="upside-text"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 1 }}
      >
        A dark parallel world where time is frozen, air is poison, and Vecna rules
        the shadows. Every step pulls you deeper. Every breath could be your last.
      </motion.p>

      {/* Vecna card */}
      <motion.div
        className="vecna-card"
        initial={{ opacity: 0, scale: 0.6, rotateX: 20 }}
        whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
        transition={{ delay: 0.5, duration: 1.2 }}
      >
        <img src="/images/v2.jpg" alt="Vecna" />

        <div className="vecna-hover">
          <h2>VECNA</h2>
          <p>The mind behind the nightmare. The ruler of the Upside Down.</p>
        </div>
      </motion.div>

    </section>
  );
};

export default UpsideDown;
