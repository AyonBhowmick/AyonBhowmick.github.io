import { skills } from '../data/portfolio';
import Section from './Section';
import Icon from './Icon';
import { StaggerItem, StaggerList } from './motion';

export default function Skills() {
  return (
    <Section id="skills" number="04" label="Skills" title="Tools I work with" tint>
      <StaggerList as="div" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g) => (
          <StaggerItem as="div" key={g.title} className="card card-hover p-6">
            <div className="flex items-center gap-3">
              <span className="icon-badge"><Icon name={g.icon} /></span>
              <h3 className="text-lg font-semibold">{g.title}</h3>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.items.map((s) => <li key={s} className="chip">{s}</li>)}
            </ul>
          </StaggerItem>
        ))}
      </StaggerList>
    </Section>
  );
}
