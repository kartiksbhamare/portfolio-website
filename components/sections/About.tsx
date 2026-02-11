import { about } from "@/lib/data";
import { SectionTitle } from "@/components/SectionTitle";

export function About() {
  return (
    <section className="border-t border-slate-200 bg-slate-50/50 px-6 py-20 dark:border-slate-700 dark:bg-slate-900/50">
      <div className="mx-auto max-w-3xl">
        <SectionTitle id="about" title="About me" />
        <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
          {about.bio}
        </p>
        <p className="mt-4 text-slate-600 dark:text-slate-400">
          IIIT Dharwad · B.Tech in Computer Science & Engineering · SGPA 8.2/10
        </p>
      </div>
    </section>
  );
}
