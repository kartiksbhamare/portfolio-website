import { achievements } from "@/lib/data";
import { SectionTitle } from "@/components/SectionTitle";

export function Achievements() {
  return (
    <section className="border-t border-slate-200 bg-slate-50/50 px-6 py-20 dark:border-slate-700 dark:bg-slate-900/50">
      <div className="mx-auto max-w-3xl">
        <SectionTitle id="achievements" title="Achievements & certifications" />
        <ul className="space-y-3">
          {achievements.map((item, i) => (
            <li
              key={i}
              className="flex gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-700 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-300"
            >
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent dark:bg-sky-400" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
