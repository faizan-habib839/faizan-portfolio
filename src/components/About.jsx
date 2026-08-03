import { Briefcase, Code2, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: [0.24, 0.75, 0.32, 1] }
}

export default function About(){
  return (
    <motion.section id="about" className="py-14" {...reveal}>
      <div className="grid gap-8 lg:grid-cols-[1.7fr_1fr]">
        <div>
          <motion.h2 className="text-3xl font-bold text-white" {...reveal}>About Me</motion.h2>
          <motion.p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300" {...reveal}>
            I transform product ideas into fast, reliable web applications. My work blends polished UI, maintainable frontend architecture, and scalable backend APIs for startups and teams that need performance and clarity.
          </motion.p>

          <motion.div className="mt-8 grid gap-4 sm:grid-cols-2" {...reveal}>
            {[
              'Product-focused architecture',
              'API-first backend services',
              'Responsive UI with clean interactions',
              'Deployment-ready, secure builds'
            ].map(item => (
              <div key={item} className="rounded-3xl border border-slate-700/60 bg-slate-950/75 p-5">
                <p className="text-sm text-slate-400">{item}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="space-y-4">
          <motion.div className="card" {...reveal}>
            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-emerald-500/10 p-3 text-emerald-300">
                <Briefcase size={22} />
              </div>
              <div>
                <h3 className="font-semibold text-white">Experience</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Built full-stack applications with React, Node.js, MongoDB, Python, and FastAPI. Delivered authentication, CRUD flows, and data-driven dashboards.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div className="card" {...reveal}>
            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-slate-700/60 p-3 text-cyan-300">
                <Code2 size={22} />
              </div>
              <div>
                <h3 className="font-semibold text-white">Approach</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  I prioritize clean code, fast iteration, and production-ready deployments so every build is ready for handoff or launch.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div className="card" {...reveal}>
            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-violet-500/10 p-3 text-violet-300">
                <Sparkles size={22} />
              </div>
              <div>
                <h3 className="font-semibold text-white">Impact</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  I focus on user-friendly systems that reduce support overhead, increase conversion, and improve delivery speed for product teams.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
