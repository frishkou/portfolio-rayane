import React from "react";

export default function ProjectCard({ title, desc, stack, link }) {
  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <h5 className="card-title">{title}</h5>
        <p className="card-text">{desc}</p>
        <p>
          <b>Stack :</b> {stack}
        </p>
        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline-primary"
        >
          Voir le projet
        </a>
      </div>
    </div>
  );
}
