import React from 'react'
import { motion } from 'framer-motion'
import useReveal from '../hooks/useReveal'

export default function Hero() {
  const ref = useReveal()
  return (
    <section id="home" ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-16">
      <div className="reveal">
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
          Full-stack developer building scalable web applications with MERN, FastAPI, and modern REST APIs. I deliver polished UX and robust backend services.
        </motion.p>

        <div className="mt-6 flex gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-accent text-white font-semibold shadow-lg btn"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-600 btn"
          >
            Work With Me
          </a>
        </div>

        <div className="mt-8">
          <div className="card reveal">
            <p className="text-sm text-gray-300">
              Featured — <strong>Full-Stack Portfolio</strong>
            </p>
            <p className="mt-2 text-gray-200">
              Explore production-ready applications created with React, Node.js, MongoDB, FastAPI, and modern deployment workflows.
            </p>
          </div>
        </div>
      </div>

      {/* Profile Section */}
      <div className="flex items-center justify-center reveal">
        <div className="w-full max-w-sm">
          <div className="rounded-3xl overflow-hidden border border-gray-700/40 p-4 bg-gradient-to-br from-gray-800/40 to-gray-900/30">
            {/* ✅ Image from public folder */}
            <img
              src="/profile1.jpg"
              alt="profile"
              loading="lazy"
              className="w-full rounded-xl shadow-lg"
            />
            <div className="mt-4 text-center">
              <h3 className="font-semibold text-lg">Faizan Habib</h3>
              <p className="text-sm text-gray-300">Full-Stack Engineer — MERN • FastAPI • REST APIs</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
