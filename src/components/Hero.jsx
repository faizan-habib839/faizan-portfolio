import React from 'react'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section id="home" className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-16">
      <div>
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-extrabold leading-tight"
        >
          Hi, I’m <span className="text-primary">Faizan Habib</span>
        </motion.h1>
        
        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mt-4 text-lg md:text-xl text-gray-300 max-w-xl"
        >
          Software Engineer building accessible and performant web apps with React and Tailwind. I craft modern UI experiences.
        </motion.p>

        <div className="mt-6 flex gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-accent text-white font-semibold shadow-lg"
          >
            See Projects
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-600"
          >
            Contact Me
          </a>
        </div>

        <div className="mt-8">
          <div className="card">
            <p className="text-sm text-gray-300">
              Featured — <strong>Portfolio Template</strong>
            </p>
            <p className="mt-2 text-gray-200">
              Welcome to my portfolio — crafted with React and Tailwind to showcase my skills in building modern, responsive, and engaging web experiences
            </p>
          </div>
        </div>
      </div>

      {/* Profile Section */}
      <div className="flex items-center justify-center">
        <div className="w-full max-w-sm">
          <div className="rounded-3xl overflow-hidden border border-gray-700/40 p-4 bg-gradient-to-br from-gray-800/40 to-gray-900/30">
            {/* ✅ Image from public folder */}
            <img
              src="/profile1.jpg"
              alt="profile"
              className="w-full rounded-xl shadow-lg"
            />
            <div className="mt-4 text-center">
              <h3 className="font-semibold text-lg">Faizan Habib</h3>
              <p className="text-sm text-gray-300">Software Engineer — React • Tailwind • JS</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
