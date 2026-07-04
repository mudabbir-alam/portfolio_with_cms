import React, { useEffect, useState } from "react";
import ProjectCard from "./ProjectCard";
import Button from "./Button";
import { getProjects } from "../admin/services/projectsService";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [showButton, setShowButton] = useState(false);
  const [isAllProjects, setIsAllProjects] = useState(false);
  const loadProjects = async () => {
    const allProjects = await getProjects();
    setProjects(allProjects.slice(0, 3));
    setIsAllProjects(false);
    if (allProjects.length > 3) {
      setShowButton(true);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  async function loadAllProjects() {
    setProjects(await getProjects());
    setIsAllProjects(true);
  }

  return (
    <section
      className="w-full max-w-360 mx-auto px-4 md:px-12 py-20 lg:py-24"
      id="projects"
    >
      <h2 className="heading mb-4 text-center text-secondary">Projects</h2>
      <p className="max-w-3xl mx-auto text-lg text-center">
        Take a look at some of the websites and applications I've developed,
        combining modern technologies, responsive design, and practical
        solutions to create meaningful digital experiences.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-12 gap-16">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            tags={project.tags}
            desc={project.desc}
            image={project.thumbnailURL}
            liveDemoURL={project.liveDemoURL}
            sourceURL={project.sourceURL}
          />
        ))}
      </div>
      {showButton && (
        <>
          <Button
            onClick={loadAllProjects}
            label="Show All"
            className={`${isAllProjects ? "hidden" : "flex"} button-lg bg-secondary text-white mx-auto block mt-12 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-black/80`}
          />
          <Button
            onClick={loadProjects}
            label="Show Less"
            className={`${isAllProjects ? "flex" : "hidden"} button-lg bg-secondary text-white mx-auto block mt-12 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-black/80`}
          />
        </>
      )}
    </section>
  );
}

export default Projects;
