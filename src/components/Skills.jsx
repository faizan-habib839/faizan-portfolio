import React from 'react'

const skills = [
  {name: 'React', level: 90},
  {name: 'Tailwind CSS', level: 88},
  {name: 'JavaScript', level: 92},
  {name: 'HTML & CSS', level: 95},
  {name: 'Git & GitHub', level: 85},
]

export default function Skills(){
  return (
    <section id="skills" className="py-14">
      <h2 className="text-3xl font-bold">Skills</h2>
      <p className="text-gray-300 mt-2 max-w-2xl">Technologies and tools I use frequently.</p>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {skills.map(s => (
          <div key={s.name} className="card">
            <div className="flex justify-between items-center">
              <div className="font-semibold">{s.name}</div>
              <div className="text-sm text-gray-300">{s.level}%</div>
            </div>
            <div className="mt-3 h-2 bg-gray-700 rounded-full overflow-hidden">
              <div style={{width: `${s.level}%`}} className="h-full rounded-full bg-gradient-to-r from-primary to-accent"></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
