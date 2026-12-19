import { experience } from "@/lib/data";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";

export function Experience() {
  return (
    <section id="experience" className="bg-bg-2 px-6 py-24 md:px-12 md:py-32">
      <SectionHeader
        label="Experience"
        title="Where I've Worked"
        subtitle="Building mobile apps professionally since November 2023."
      />
      <ol className="flex flex-col gap-0.5">
        {experience.map((job, i) => (
          <Reveal
            key={`${job.company}-${job.period}`}
            as="li"
            className="grid grid-cols-1 gap-4 border border-white/[0.07] bg-bg-3 px-7 py-7 hover:border-white/[0.12] md:grid-cols-[220px_1fr] md:gap-10 md:px-10"
          >
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-accent">
                {job.period}
              </div>
              {job.place && <div className="mt-1.5 text-[13px] text-muted">{job.place}</div>}
            </div>
            <div>
              <h3 className="text-xl font-semibold tracking-[-0.01em]">
                {job.role}
                <span className="text-muted"> · {job.company}</span>
                {i === 0 && (
                  <span className="ml-3 inline-block rounded-full border border-accent/50 bg-accent/10 px-2.5 py-0.5 align-middle text-[10px] font-semibold uppercase tracking-[0.1em] text-accent">
                    Current
                  </span>
                )}
              </h3>
              {job.points.length > 0 && (
                <ul className="mt-3 space-y-1.5">
                  {job.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-[14.5px] leading-[1.7] text-muted">
                      <span className="mt-[11px] block h-1 w-1 flex-shrink-0 rounded-full bg-accent" />
                      {pt}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
