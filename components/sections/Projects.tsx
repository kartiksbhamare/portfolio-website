import { projects } from "@/lib/data";
import { SectionTitle } from "@/components/SectionTitle";

export function Projects() {
  return (
    <section className="border-t border-slate-200 bg-slate-50/50 px-6 py-20 dark:border-slate-700 dark:bg-slate-900/50">
      <div className="mx-auto max-w-5xl">
        <SectionTitle
          id="projects"
          title="Projects"
          subtitle="Products and side projects I've built"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md dark:border-slate-700 dark:bg-slate-800/50"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {project.title}
                </h3>
                {project.year !== "—" && (
                  <span className="shrink-0 rounded bg-slate-200 px-2 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-600 dark:text-slate-300">
                    {project.year}
                  </span>
                )}
              </div>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {project.description}
              </p>
              <p className="mt-2 text-xs font-medium text-accent dark:text-sky-400">
                {project.outcome}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600 dark:bg-slate-700 dark:text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex gap-3">
                {project.link !== "#" && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-accent hover:underline dark:text-sky-400"
                  >
                    Live →
                  </a>
                )}
                {project.github !== "#" && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-accent hover:underline dark:text-sky-400"
                  >
                    GitHub →
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
