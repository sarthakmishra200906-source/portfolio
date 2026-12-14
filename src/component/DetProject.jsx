import React from "react";
import { Link, useParams } from "react-router-dom";
import { projectsData } from "../data/projectsData";

export default function DetProject({
  mode = "dark",
}) {
  const { id } = useParams();
  const project = projectsData.find((item) => item.id === id);
  const isDark = mode === "dark";

  if (!project) {
    return (
      <section
        className={`min-h-screen px-6 py-20 text-center ${
          isDark ? "bg-stone-950 text-stone-100" : "bg-stone-50 text-stone-900"
        }`}
      >
        <h1 className="mb-4 text-2xl font-bold">Project not found</h1>
        <Link
          to="/projects"
          className={isDark ? "text-amber-400 underline" : "text-amber-600 underline"}
        >
          Back to Projects
        </Link>
      </section>
    );
  }

  return <ProjectDetails project={project} mode={mode} />;
}

function ProjectDetails({ project, mode }) {
  const isDark = mode === "dark";
  const textColor = isDark ? "text-stone-100" : "text-stone-900";
  const mutedTextColor = isDark ? "text-stone-300" : "text-stone-600";

  return (
    <section
      id="detailed-project"
      className={`min-h-screen px-6 py-12 transition-colors duration-300 ${
        isDark ? "bg-stone-950" : "bg-stone-50"
      }`}
    >
      <div className="mx-auto max-w-3xl space-y-6">
        <Link
          to="/projects"
          className="text-amber-500 hover:underline"
        >
          ← Back to Projects
        </Link>

        <h1 className={`text-4xl font-bold ${textColor}`}>{project.title}</h1>
        <p className={`text-lg ${mutedTextColor}`}>{project.fullDesc}</p>

        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-amber-500/20 px-3 py-1 text-sm text-amber-500"
            >
              {tech}
            </span>
          ))}
        </div>

        {(project.githubLink || project.liveLink) && (
          <div className="flex flex-wrap gap-4">
            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noreferrer"
                className={`rounded border px-4 py-2 ${
                  isDark
                    ? "border-stone-600 hover:bg-stone-800"
                    : "border-stone-300 hover:bg-stone-100"
                } ${textColor}`}
              >
                GitHub Repo
              </a>
            )}
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noreferrer"
                className="rounded bg-amber-500 px-4 py-2 font-medium text-black hover:bg-amber-400"
              >
                Live Demo
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
