import React from "react";

export default function About() {
  return (
    <div className="text-center">
      <h2>À propos</h2>
      <p className="mt-3">
        Je suis <b>Rayane Ramdane</b>, étudiant en informatique à l’Université
        Alger 1. Passionné par le développement web, j’utilise <b>PHP</b>,{" "}
        <b>JavaScript</b>, <b>React.js</b> et <b>Firebase</b>.
      </p>
      <h4 className="mt-4">Compétences</h4>
      <ul className="list-inline">
        <li className="list-inline-item badge bg-secondary m-1">PHP</li>
        <li className="list-inline-item badge bg-secondary m-1">MySQL</li>
        <li className="list-inline-item badge bg-secondary m-1">React.js</li>
        <li className="list-inline-item badge bg-secondary m-1">Bootstrap</li>
        <li className="list-inline-item badge bg-secondary m-1">Firebase</li>
      </ul>
    </div>
  );
}
