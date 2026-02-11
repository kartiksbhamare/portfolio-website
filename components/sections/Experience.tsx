import { experience } from "@/lib/data";
import { SectionTitle } from "@/components/SectionTitle";

export function Experience() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <SectionTitle
          id="experience"
          title="Experience"
          subtitle="Where I've built and shipped products"
        />
        <div className="space-y-12">
          {experience.map((job) => (
            <div
              key={`${job.company}-${job.period}`}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800/50"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {job.company}
                  </h3>
                  <p className="text-accent dark:text-sky-400">{job.role}</p>
                </div>
                <div className="text-right text-sm text-slate-500 dark:text-slate-400">
                  <p>{job.location}</p>
                  <p>{job.period}</p>
                </div>
              </div>
              {"products" in job && job.products ? (
                <div className="mt-6 space-y-6">
                  {job.products.map((product) => (
                    <div key={product.name}>
                      <h4 className="mb-2 font-semibold text-slate-800 dark:text-slate-200">
                        {product.name}
                      </h4>
                      <ul className="list-inside list-disc space-y-1 text-slate-600 dark:text-slate-400">
                        {product.points.map((point, i) => (
                          <li key={i}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="mt-4 list-inside list-disc space-y-1 text-slate-600 dark:text-slate-400">
                  {"points" in job &&
                    job.points?.map((point, i) => <li key={i}>{point}</li>)}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
