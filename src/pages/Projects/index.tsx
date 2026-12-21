import ProjectCard from "@/components/ProjectCard/ProjectCard";
import {projects} from "@/data/portfolio.ts";

const Projects = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-[10px]">
      {projects.map((project, index) => (
        <ProjectCard
          key={index}
          posterUrl={project.imageUrl}
          title={project.title}
          description={project.description}
          dateTime={project.date}
          technologies={project.technologies}
        />
      ))}
    </div>
  )
}

export default Projects