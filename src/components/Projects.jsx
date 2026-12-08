'use client';

import { useState } from 'react';
import { projects } from '../data/portfolio.js';
import { shotUrl } from '../lib/shots.js';
import Section from './Section.jsx';
import Icon from './Icon.jsx';
import Lightbox from './Lightbox.jsx';
import Schema from './Schema.jsx';

const FILTERS = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];

function Cover({ p, onOpen, big }) {
  const cover = p.shots[0];
  return (
    <div className="relative">
      {cover ? (
        <button type="button" className={`cover ${big ? 'cover-big' : ''}`} onClick={() => onOpen(p, 0)}
                aria-label={`Open ${p.shots.length} screenshots of ${p.title}`}>
          <img src={shotUrl(cover.src, true)} alt="" width={cover.w} height={cover.h} loading="lazy" decoding="async"
               className={cover.contain ? 'contain' : ''} />
          {p.shots.length > 1 && <span className="cover-count"><Icon name="expand" className="h-3.5 w-3.5" />{p.shots.length} screenshots</span>}
        </button>
      ) : (
        <Schema tables={p.schema} />
      )}
      <span className="cover-tag">{p.category}</span>
      {p.demo && <span className="live-tag"><i aria-hidden="true" />Live</span>}
    </div>
  );
}

function Links({ p }) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
      <a href={`/projects/${p.slug}/`} className="link inline-flex items-center gap-2">
        Details <Icon name="arrowRight" className="h-4 w-4" /><span className="sr-only">about {p.title}</span>
      </a>
      {p.repo && (
        <a href={p.repo} target="_blank" rel="noopener" className="link inline-flex items-center gap-2">
          <Icon name="github" className="h-4 w-4" /> GitHub<span className="sr-only">for {p.title}</span>
        </a>
      )}
      {p.demo && (
        <a href={p.demo} target="_blank" rel="noopener" className="link inline-flex items-center gap-2">
          <Icon name="external" className="h-4 w-4" /> Live demo<span className="sr-only">of {p.title}</span>
        </a>
      )}
      {p.video && (
        <a href={p.video} target="_blank" rel="noopener" className="link inline-flex items-center gap-2">
          <Icon name="play" className="h-4 w-4" /> Gameplay video<span className="sr-only">of {p.title} on YouTube</span>
        </a>
      )}
    </div>
  );
}

// Large alternating row for the featured projects, with a big result number.
function Featured({ p, flip, onOpen }) {
  return (
    <article className="card feat grid items-center gap-6 p-4 sm:p-6 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
      <div className={`min-w-0 ${flip ? 'lg:order-2' : ''}`}><Cover p={p} onOpen={onOpen} big /></div>
      <div className="min-w-0 px-1">
        <p className="text-xs font-semibold text-accent2">{p.kind}</p>
        <h3 className="mt-2 text-2xl font-bold tracking-tight sm:text-[28px]"><a href={`/projects/${p.slug}/`} className="hover:text-accent">{p.title}</a></h3>
        <p className="mt-3 text-[15.5px] leading-relaxed text-fg/80">{p.description}</p>
        {p.metric && (
          <div className="metric mt-5">
            <b className="grad-text">{p.metric.value}</b>
            <span>{p.metric.label}</span>
          </div>
        )}
        <ul className="mt-5 space-y-1.5 text-sm text-muted">
          {p.highlights.map((h) => (
            <li key={h} className="flex gap-2.5"><Icon name="check" className="mt-[3px] h-4 w-4 flex-none text-accent" />{h}</li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-1.5 text-xs">{p.tech.map((t) => <span key={t} className="chip">{t}</span>)}</div>
        <div className="mt-6"><Links p={p} /></div>
      </div>
    </article>
  );
}

function Card({ p, onOpen }) {
  return (
    <article className="card card-hover flex flex-col p-4">
      <Cover p={p} onOpen={onOpen} />
      <div className="flex flex-1 flex-col px-1 pt-4">
        <p className="text-xs font-semibold text-accent2">{p.kind}</p>
        <h3 className="mt-1.5 text-lg font-semibold leading-snug"><a href={`/projects/${p.slug}/`} className="hover:text-accent">{p.title}</a></h3>
        <p className="mt-2 text-[14.5px] leading-relaxed text-fg/75">{p.description}</p>
        {p.metric && <p className="mt-3 text-sm"><b className="grad-text font-display text-lg">{p.metric.value}</b> <span className="text-muted">{p.metric.label}</span></p>}
        <div className="mt-4 flex flex-wrap gap-1.5 text-xs">{p.tech.map((t) => <span key={t} className="chip">{t}</span>)}</div>
        <div className="mt-auto pt-5"><Links p={p} /></div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [viewer, setViewer] = useState(null); // { project, index }
  const [filter, setFilter] = useState('All');
  const open = (project, index) => setViewer({ project, index });
  const featured = projects.filter((p) => p.featured);
  const grid = filter === 'All' ? projects.filter((p) => !p.featured) : projects.filter((p) => p.category === filter);

  return (
    <Section id="projects" number="03" label="Projects" title="Things I've built"
             intro="Featured work first, then everything else. Filter by type; every project links to its code or a live demo.">
      <div className="filters w-fit" role="group" aria-label="Filter projects">
        {FILTERS.map((f) => {
          const n = f === 'All' ? projects.length : projects.filter((p) => p.category === f).length;
          return (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f} <span>{n}</span>
            </button>
          );
        })}
      </div>

      {filter === 'All' && (
        <div className="mt-8 space-y-6">
          {featured.map((p, i) => <Featured key={p.title} p={p} flip={i % 2 === 1} onOpen={open} />)}
        </div>
      )}

      <h3 className={`text-xl font-semibold ${filter === 'All' ? 'mt-14' : 'mt-8'}`}>
        {filter === 'All' ? 'More projects' : `${filter} projects`}
      </h3>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {grid.map((p) => <Card key={p.title} p={p} onOpen={open} />)}
      </div>

      {viewer && (
        <Lightbox viewer={viewer} onIndex={(index) => setViewer((v) => ({ ...v, index }))} onClose={() => setViewer(null)} />
      )}
    </Section>
  );
}
