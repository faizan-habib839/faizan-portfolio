import React from 'react'
import { motion } from 'framer-motion'

const skills = [
  {name: 'React', level: 92, color: 'from-emerald-500 to-green-600'},
  {name: 'JavaScript', level: 90, color: 'from-yellow-500 to-amber-600'},
  {name: 'Node.js & Express', level: 88, color: 'from-cyan-500 to-blue-600'},
  {name: 'MongoDB', level: 86, color: 'from-sky-500 to-indigo-600'},
  {name: 'FastAPI', level: 85, color: 'from-violet-500 to-purple-600'},
  {name: 'Python', level: 87, color: 'from-amber-500 to-orange-500'},
  {name: 'REST API Design', level: 90, color: 'from-fuchsia-500 to-pink-600'},
  {name: 'Tailwind CSS', level: 90, color: 'from-teal-500 to-cyan-600'},
  {name: 'Docker / Deployment', level: 80, color: 'from-yellow-500 to-amber-600'},
]

export default function Skills(){
  const reveal = { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.12 }, transition: { duration: 0.6 } }
  return (
    <motion.section id="skills" className="py-14" {...reveal}>
      <motion.h2 className="text-3xl font-bold" {...reveal}>Skills</motion.h2>
      <motion.p className="text-gray-300 mt-2 max-w-2xl" {...reveal}>Technologies and tools I use frequently.</motion.p>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {skills.map(s => (
          <motion.div key={s.name} className="card" {...reveal}>
            <div className="flex justify-between items-center">
              <div className="font-semibold">{s.name}</div>
              <div className="text-sm text-gray-300">{s.level}%</div>
            </div>
            <div className="mt-3 h-2 bg-gray-700 rounded-full overflow-hidden">
              <div style={{width: `${s.level}%`}} className={`h-full rounded-full bg-gradient-to-r ${s.color}`}></div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  )
}
