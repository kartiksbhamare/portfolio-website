import { contact } from "@/lib/data";
import { SectionTitle } from "@/components/SectionTitle";

const links = [
  { label: "LinkedIn", href: contact.linkedin },
  { label: "GitHub", href: contact.github },
  { label: "LeetCode", href: contact.leetcode },
];

export function Contact() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <SectionTitle
          id="contact"
          title="Get in touch"
          subtitle="Open to roles and collaborations"
        />
        <p className="text-slate-600 dark:text-slate-400">
          Reach out via email or connect on LinkedIn.
        </p>
        <a
          href={`mailto:${contact.email}`}
          className="mt-4 inline-block text-lg font-semibold text-accent hover:underline dark:text-sky-400"
        >
          {contact.email}
        </a>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          {contact.phone}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-6">
          {links.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-accent hover:text-accent dark:border-slate-600 dark:text-slate-300 dark:hover:border-sky-400 dark:hover:text-sky-400"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
