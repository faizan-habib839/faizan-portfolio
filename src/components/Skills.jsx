import { motion } from 'framer-motion'

const skills = [
  {name: 'React', level: 92, color: 'from-emerald-500 to-green-500'},
  {name: 'JavaScript', level: 90, color: 'from-yellow-400 to-amber-400'},
  {name: 'Node.js', level: 88, color: 'from-cyan-400 to-blue-500'},
  {name: 'MongoDB', level: 86, color: 'from-sky-400 to-indigo-500'},
  {name: 'FastAPI', level: 85, color: 'from-violet-500 to-fuchsia-500'},
  {name: 'Python', level: 87, color: 'from-amber-500 to-orange-500'},
  {name: 'REST API Design', level: 90, color: 'from-fuchsia-500 to-pink-500'},
  {name: 'Tailwind CSS', level: 90, color: 'from-teal-400 to-cyan-500'},
  {name: 'Docker', level: 80, color: 'from-yellow-400 to-amber-500'}
]

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: [0.24, 0.75, 0.32, 1] }
}

export default function Skills(){
  return (
    <motion.section id="skills" className="pt-24 pb-14" {...reveal}>
      <motion.h2 className="text-3xl font-bold text-white" {...reveal}>Skills</motion.h2>
      <motion.p className="mt-2 max-w-2xl text-slate-300" {...reveal}>
        Technologies and tools I rely on when building scalable apps and APIs.
      </motion.p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map(skill => (
          <motion.div key={skill.name} className="card" {...reveal}>
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold text-white">{skill.name}</h3>
                <p className="mt-1 text-sm text-slate-400">Proficiency</p>
              </div>
              <div className="text-sm font-semibold text-slate-100">{skill.level}%</div>
            </div>
            <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-800">
              <div style={{ width: `${skill.level}%` }} className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}></div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  )
}
