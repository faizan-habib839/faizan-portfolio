import React from 'react'
import { motion } from 'framer-motion'

const projects = [
  {
    id: 1,
    title: 'E-Commerce Website(ShopEasy)',
    desc: 'Full-stack admin platform with React frontend, Node.js/Express API, MongoDB, and secure auth.',
    tech: ['React','Node.js','Express','MongoDB','Tailwind'],
    github: 'https://github.com/faizan-habib839/ecommerce-website.git',
    live: '#',
    image: '/shopEasy.png'
  },
  {
    id: 2,
    title: 'FastAPI Task Service', 
    desc: 'Python REST API service built with FastAPI, PostgreSQL, JWT auth, and Docker deployment.',
    tech: ['FastAPI','Python','PostgreSQL','Docker'],
    github: '#',
    live: '#',
    image: '/profile1.jpg'
  },
  {
    id: 3,
    title: 'Portfolio Website',
    desc: 'A professional personal portfolio built with React and a backend contact system for client inquiries.',
    tech: ['React','Vite','Node.js','REST API'],
    github: 'https://github.com/faizan-habib839/faizan-portfolio',
    live: 'faizan-portfolio-chi.vercel.app',
    image: '/portfiliopic.png'
  }
]

export default function Projects(){
  const reveal = { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.12 }, transition: { duration: 0.6 } }
  return (
    <motion.section id="projects" className="py-14" {...reveal}>
      <motion.h2 className="text-3xl font-bold" {...reveal}>Projects</motion.h2>
      <motion.p className="text-gray-300 mt-2 max-w-2xl" {...reveal}>Selected projects — click to view on GitHub or open live demos.</motion.p>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map(p => (
          <motion.article key={p.id} id={`project-${p.id}`} aria-labelledby={`project-${p.id}-title`} role="article" tabIndex={0} className="card hover:scale-105 transition-transform" {...reveal}>
            <div className="h-40 bg-gray-700 rounded-lg overflow-auto">
              {p.image ? (
                <img src={p.image} alt={p.title} loading="lazy" className="w-full h-auto rounded-lg" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-gray-400">Screenshot</span>
                </div>
              )}
            </div>
            <h3 id={`project-${p.id}-title`} className="mt-4 font-semibold">{p.title}</h3>
            <p className="mt-2 text-sm text-gray-300">{p.desc}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.tech.map(t => <span key={t} className="text-xs px-2 py-1 border rounded-md text-gray-300">{t}</span>)}
            </div>
            <div className="mt-4 flex gap-2">
              <a href={p.github} target="_blank" rel="noopener noreferrer" className="text-sm px-3 py-1 rounded-md border">GitHub</a>
              <a href={p.live} target="_blank" rel="noopener noreferrer" className="text-sm px-3 py-1 rounded-md bg-emerald-400 text-gray-900">Live</a>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  )
}