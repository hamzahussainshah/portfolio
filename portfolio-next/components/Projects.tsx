import { SITE, projects, moreProjects } from "@/lib/data";
import { ProjectCard } from "./ProjectCard";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";

export function Projects() {
  return (
    <section id="projects" className="bg-bg px-6 py-24 md:px-12 md:py-32">
      <SectionHeader
        label="Selected Work"
        title="Projects"
        subtitle="Mobile and web apps I have built and shipped with Flutter, React Native & React — from live store releases to enterprise client apps."
      />
      <div className="flex flex-col gap-[3px]">
        {projects.map((project, i) => (
          <Reveal key={project.num}>
            <ProjectCard project={project} index={i} />
          </Reveal>
        ))}
      </div>

      <Reveal>
        <h3
          id="more-projects"
          className="mb-3 mt-24 scroll-mt-24 text-[clamp(26px,3vw,38px)] font-bold tracking-[-0.02em]"
        >
          More apps I&apos;ve built
        </h3>
        <p className="mb-10 max-w-xl text-base leading-[1.7] text-muted">
          {moreProjects.length} more projects across Flutter, React Native and the web.
        </p>
      </Reveal>
      <div className="grid grid-cols-1 gap-px border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-3">
        {moreProjects.map((p) => (
          <article
            key={p.title}
            className="group flex flex-col bg-bg-3 p-7 transition-colors duration-300 hover:bg-surface"
          >
            <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
              {p.kind}
            </div>
            <h4 className="mb-2.5 text-lg font-semibold tracking-[-0.01em] transition-colors group-hover:text-accent">
              {p.title}
            </h4>
            <p className="mb-5 flex-1 text-[13.5px] leading-[1.65] text-muted">{p.description}</p>
            <div className="flex flex-wrap gap-1.5">
              {p.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-white/[0.1] px-2 py-[3px] text-[10px] font-semibold uppercase tracking-[0.08em] text-white/70"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
        {/* Closing card; spans whatever is left of the last row so the grid has no empty cells. */}
        <div
          className={`flex flex-col justify-center bg-bg-2 p-7 lg:p-10 ${
            moreProjects.length % 2 === 0 ? "sm:col-span-2" : ""
          } ${
            ["lg:col-span-3", "lg:col-span-2", "lg:col-span-1"][moreProjects.length % 3]
          }`}
        >
          <p className="mb-5 max-w-lg text-[15px] leading-[1.7] text-muted">
            Screenshots and code walkthroughs for any of these are available on request —
            happy to go through one in an interview.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded bg-accent px-5 py-2.5 text-[13px] font-semibold text-bg transition-transform duration-200 hover:-translate-y-0.5"
            >
              Get in touch →
            </a>
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded border border-white/[0.1] px-5 py-2.5 text-[13px] font-medium transition-colors hover:border-white/30 hover:bg-surface"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
