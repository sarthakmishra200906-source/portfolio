import Card from "./Card";
import { projectsData } from "../data/projectsData";

export default function Project({
  mode = "dark",
  sectionTitle = "MY PROJECTS",
}) {
  let projectStyles = {};

  if (mode === "dark") {
    projectStyles = {
      section: "bg-stone-950 text-stone-100",
      grid: "bg-stone-900/50 border border-stone-800/80",
      heading: "text-stone-100",
    };
  } else {
    projectStyles = {
      section: "bg-stone-50 text-stone-900",
      grid: "bg-stone-100/80 border border-stone-200",
      heading: "text-stone-900",
    };
  }

  return (
    <section
      id="projects"
      className={`flex flex-col items-center justify-center text-center w-full py-12 px-4 ${projectStyles.section}`}
    >
      <h2 className={`text-3xl font-bold mb-8 ${projectStyles.heading}`}>
        {sectionTitle}
      </h2>

      <div
        className={`w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6 rounded-xl ${projectStyles.grid}`}
      >
        {projectsData.map((project) => (
          <Card
            key={project.id}
            mode={mode}
            title={project.title}
            description={project.shortDesc}
            to={`/detailed-project/${project.id}`}
            buttonText="View Project"
          />
        ))}
      </div>
    </section>
  );
}