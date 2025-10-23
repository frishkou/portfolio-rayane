import React from "react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-center"
    >
      <h1 className="fw-bold mb-3">Salut, moi c’est Rayane 👋</h1>
      <p className="lead">
        Étudiant en informatique à l’Université Alger 1.
        <br />
        Je développe des applications web modernes avec <b>PHP</b>, <b>React</b>{" "}
        et <b>Firebase</b>.
      </p>
      <a href="/projects" className="btn btn-primary mt-3">
        Voir mes projets
      </a>
    </motion.div>
  );
}
