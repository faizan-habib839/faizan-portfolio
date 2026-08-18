import { motion } from 'framer-motion'

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.65, ease: [0.24, 0.75, 0.32, 1] }
}

export default function Hero() {
  return (
    <motion.section id="home" className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center py-16" {...reveal}>
      <div>
        <motion.span className="inline-flex rounded-full bg-emerald-500/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-emerald-300" {...reveal}>
          Full-stack developer
        </motion.span>

        <motion.h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.05] text-white" {...reveal}>
          I build web products that scale, convert, and delight users.
        </motion.h1>

        <motion.p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300" {...reveal}>
          Modern applications with React, Node.js, MongoDB, and FastAPI. I design clean interfaces, secure APIs, and production-ready deployments for startups and product teams.
        </motion.p>

        <motion.div className="mt-8 flex flex-col sm:flex-row gap-3" {...reveal}>
          <a href="#projects" className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 btn">
            View Projects
          </a>
          <a href="#contact" className="inline-flex items-center justify-center rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-100 btn">
            Let&apos;s collaborate
          </a>
        </motion.div>

        <motion.div className="mt-10 grid gap-4 sm:grid-cols-3" {...reveal}>
          {[
            { label: 'Web apps launched', value: '12+' },
            { label: 'APIs built', value: '8+' },
            { label: 'Days saved with automation', value: '30+' }
          ].map(stat => (
            <div key={stat.label} className="rounded-3xl border border-slate-700/50 bg-slate-950/70 p-5 shadow-lg shadow-slate-950/20">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{stat.label}</p>
              <p className="mt-3 text-3xl font-semibold text-white">{stat.value}</p>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div className="flex items-center justify-center" {...reveal}>
        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="absolute -inset-4 md:-inset-6 rounded-full bg-gradient-to-r from-emerald-500/30 via-indigo-600/20 to-pink-500/20 blur-xl" aria-hidden="true"></div>
            <img
              src="/prfile1.png"
              alt="Faizan Habib portrait"
              loading="lazy"
              onError={(e) => { e.currentTarget.src = '/prfile1.jpeg' }}
              className="relative w-56 h-56 md:w-72 md:h-72 rounded-full object-cover border-4 border-slate-700/30 shadow-xl"
            />
          </div>

          <div className="mt-4 text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-300">Hello, I&apos;m</p>
            <h2 className="mt-2 text-xl font-semibold text-white">Faizan Habib</h2>
            <p className="mt-1 text-slate-300 text-sm">Full-stack engineer focused on React, Node.js, MongoDB, and fast API-first products.</p>

            <a href="/Faizan_CV.pdf" download className="mt-4 inline-flex items-center justify-center rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950">
              Download CV
            </a>
          </div>
        </div>
      </motion.div>
    </motion.section>
  )
}
