import { achievements, education, experience } from '../data/portfolio';
import Section from './Section';
import { StaggerItem, StaggerList } from './motion';

type Entry = { when: string; title: string; org: string; text?: string; result?: string };

function Timeline({ items }: { items: Entry[] }) {
  return (
    <StaggerList as="ol" className="timeline space-y-9 pl-8">
      {items.map((e) => (
        <StaggerItem key={e.title} className="relative">
          <span className="timeline-dot" aria-hidden="true" />
          <p className="font-mono text-xs text-accent2">{e.when}</p>
          <h4 className="mt-1 text-lg font-semibold">{e.title}</h4>
          <p className="text-[15px] font-medium text-fg/80">{e.org}</p>
          {e.text && <p className="mt-2 max-w-prose text-[14.5px] leading-relaxed text-muted">{e.text}</p>}
          {e.result && <p className="mt-2 inline-block rounded-lg bg-accent/10 px-3 py-1 text-sm font-semibold tabular-nums">{e.result}</p>}
        </StaggerItem>
      ))}
    </StaggerList>
  );
}

// Experience and education side by side, with certifications underneath.
export default function Education() {
  const edu = education.map((e) => ({ when: e.period, title: e.degree, org: e.school, result: e.result }));
  return (
    <Section id="experience" number="05" label="Experience" title="Experience & education">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <h3 className="mb-7 text-sm font-semibold uppercase tracking-wider text-muted">Experience</h3>
          <Timeline items={experience} />
        </div>
        <div>
          <h3 className="mb-7 text-sm font-semibold uppercase tracking-wider text-muted">Education</h3>
          <Timeline items={edu} />
        </div>
      </div>
      <StaggerList as="div" className="mt-12 grid gap-4 sm:grid-cols-3">
        {achievements.map((a) => (
          <StaggerItem as="div" key={a.title} className="card p-5">
            <p className="font-semibold">{a.title}</p>
            <p className="mt-1 text-sm text-muted">{a.note}</p>
          </StaggerItem>
        ))}
      </StaggerList>
    </Section>
  );
}
