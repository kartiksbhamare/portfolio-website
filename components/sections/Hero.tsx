import { about } from "@/lib/data";

export function Hero() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6 pt-20 text-center">
      <p className="mb-4 text-sm font-medium uppercase tracking-wider text-accent dark:text-sky-400">
        Software Engineer
      </p>
      <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl md:text-6xl">
        Kartik Bhamare
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-300 sm:text-xl">
        {about.tagline}
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <a
          href="#projects"
          className="rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
        >
          View my work
        </a>
        <a
          href="#contact"
          className="rounded-lg border-2 border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:bg-slate-800"
        >
          Get in touch
        </a>
      </div>
    </section>
  );
}
