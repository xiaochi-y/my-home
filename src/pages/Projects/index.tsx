import ProjectCard from "@/components/ProjectCard/ProjectCard";
import { projects } from "@/data/portfolio";

const Projects = () => {
  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">项目</h1>
        <p className="text-sm text-ink-mute">共 {projects.length} 个项目</p>
      </header>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
    </div>
  );
};

export default Projects;
