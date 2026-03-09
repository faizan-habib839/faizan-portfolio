import React from 'react'

const projects = [
  {
    id: 1,
    title: 'React E-commerce UI',
    desc: 'A responsive e-commerce UI with cart interactions and product filters.',
    tech: ['React','Tailwind','LocalStorage'],
    github: '#',
    live: '#'
  },
  {
    id: 2,
    title: 'Dashboard Analytics',
    desc: 'Interactive charts and authentication layout for admin dashboards.',
    tech: ['React','Recharts','Tailwind'],
    github: '#',
    live: '#'
  },
  {
    id: 3,
    title: 'Personal Blog (Markdown)',
    desc: 'Markdown-driven blog with static generation and nice typographic styles.',
    tech: ['React','MDX','Vite'],
    github: '#',
    live: '#'
  }
]

export default function Projects(){
  return (
    <section id="projects" className="py-14">
      <h2 className="text-3xl font-bold">Projects</h2>
      <p className="text-gray-300 mt-2 max-w-2xl">Selected projects — click to view on GitHub or open live demos.</p>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map(p => (
          <article key={p.id} className="card hover:scale-105 transition-transform">
            <div className="h-40 bg-gray-700 rounded-lg overflow-hidden flex items-center justify-center">
              <span className="text-gray-400">Screenshot</span>
            </div>
            <h3 className="mt-4 font-semibold">{p.title}</h3>
            <p className="mt-2 text-sm text-gray-300">{p.desc}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.tech.map(t => <span key={t} className="text-xs px-2 py-1 border rounded-md text-gray-300">{t}</span>)}
            </div>
            <div className="mt-4 flex gap-2">
              <a href={p.github} className="text-sm px-3 py-1 rounded-md border">GitHub</a>
              <a href={p.live} className="text-sm px-3 py-1 rounded-md bg-primary text-gray-900">Live</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
