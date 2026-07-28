import React from 'react'
import { Briefcase, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'

const reveal = { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.12 }, transition: { duration: 0.6, ease: [0.22,0.9,0.35,1] } }

export default function About(){
  return (
    <motion.section id="about" className="py-14" {...reveal}>
      <div className="grid md:grid-cols-3 gap-8 items-center">
        <div className="md:col-span-2">
          <motion.h2 className="text-3xl font-bold" {...reveal}>About Me</motion.h2>
          <motion.p className="mt-4 text-gray-300 max-w-2xl" {...reveal}>
            I’m a full-stack developer specializing in scalable web applications using MERN and FastAPI. I build clean frontend experiences and robust backend APIs for modern product teams.
          </motion.p>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <motion.div className="card" {...reveal}>
              <div className="flex items-start gap-3">
                <Briefcase />
                <div>
                  <div className="text-gray-200 font-semibold">Experience</div>
                  <div className="text-sm text-gray-300">Software Engineer | Full Stack Developer
Developed scalable web applications using the MERN stack. Implemented secure authentication, CRUD operations, API integration, responsive UI, and database management while following clean coding practices.</div>
                </div>
              </div>
            </motion.div>
            <motion.div className="card" {...reveal}>
              <div className="flex items-start gap-3">
                <MapPin />
                <div>
                  <div className="text-gray-200 font-semibold">Location</div>
                  <div className="text-sm text-gray-300">Pakistan</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        <div>
          <motion.div className="card" {...reveal}>
            <h3 className="font-semibold">Quick Facts</h3>
            <ul className="mt-3 text-sm text-gray-300 space-y-2">
              <li>🎯 Focus: MERN, FastAPI, REST APIs</li>
              <li>💻 Tools: React, Node.js, Express, MongoDB, Python</li>
              <li>☁️ Deployment: Docker, Vercel, AWS</li>
            </ul>
            <div className="mt-4">
              <a href="#projects" className="btn">View Work</a>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
