import React from "react";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  const projects = [
    {
      title: "Agenda de rendez-vous FullCalendar",
      desc: "Gestion complète de rendez-vous avec validation et envoi d’email.",
      stack: "PHP, MySQL, jQuery, Bootstrap",
      link: "https://github.com/rayane/agenda",
    },
    {
      title: "App React Native – Gestion de tâches",
      desc: "Application mobile pour suivre les tâches quotidiennes.",
      stack: "React Native, Firebase",
      link: "#",
    },
  ];

  return (
    <div>
      <h2 className="text-center mb-4">Mes projets</h2>
      {projects.map((p, i) => (
        <ProjectCard key={i} {...p} />
      ))}
    </div>
  );
}
