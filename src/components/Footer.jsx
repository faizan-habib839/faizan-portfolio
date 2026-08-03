import { motion } from 'framer-motion'
import { Github, Linkedin, Mail } from 'lucide-react'

export default function Footer(){
  return (
    <motion.footer className="border-t border-slate-800/70 bg-slate-950/90 py-8" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }}>
      <div className="container mx-auto px-6 md:px-10 lg:px-20">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2 text-sm text-slate-400">
            <p>© {new Date().getFullYear()} Faizan Habib</p>
            <p>Full-stack development with React, Node.js, MongoDB, and FastAPI.</p>
          </div>
          <div className="flex items-center gap-3">
            <a href="https://github.com/faizan-habib839" target="_blank" rel="noopener noreferrer" className="text-slate-300 transition hover:text-emerald-400">
              <Github size={18} />
            </a>
            <a href="https://www.linkedin.com/in/faizan-habib-dev" target="_blank" rel="noopener noreferrer" className="text-slate-300 transition hover:text-emerald-400">
              <Linkedin size={18} />
            </a>
            <a href="mailto:faizanhabib599@gmail.com" className="text-slate-300 transition hover:text-emerald-400">
              <Mail size={18} />
            </a>
          </div>
        </div>
      </div>
    </motion.footer>
  )
}
