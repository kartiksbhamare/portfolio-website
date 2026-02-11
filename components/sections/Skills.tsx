import { skills } from "@/lib/data";
import { SectionTitle } from "@/components/SectionTitle";

export function Skills() {
  const groups = [
    { label: "Languages", items: skills.languages },
    { label: "Frontend", items: skills.frontend },
    { label: "Backend", items: skills.backend },
    { label: "Databases", items: skills.databases },
    { label: "AI & LLM", items: skills.ai },
    { label: "Tools", items: skills.tools },
  ];
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <SectionTitle
          id="skills"
          title="Skills"
          subtitle="Technologies I work with"
        />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map(({ label, items }) => (
            <div key={label}>
              <h3 className="mb-3 font-semibold text-slate-800 dark:text-slate-200">
                {label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
