import React from 'react'
import { Briefcase, MapPin } from 'lucide-react'
import useReveal from '../hooks/useReveal'

export default function About(){
  const ref = useReveal()

  return (
    <section id="about" ref={ref} className="py-14">
      <div className="grid md:grid-cols-3 gap-8 items-center">
        <div className="md:col-span-2">
          <h2 className="text-3xl font-bold reveal">About Me</h2>
          <p className="mt-4 text-gray-300 max-w-2xl reveal">
            I’m a full-stack developer specializing in scalable web applications using MERN and FastAPI. I build clean frontend experiences and robust backend APIs for modern product teams.
          </p>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="card reveal">
              <div className="flex items-start gap-3">
                <Briefcase />
                <div>
                  <div className="text-gray-200 font-semibold">Experience</div>
                  <div className="text-sm text-gray-300">Software Engineer | Full Stack Developer
Developed scalable web applications using the MERN stack. Implemented secure authentication, CRUD operations, API integration, responsive UI, and database management while following clean coding practices.</div>
                </div>
              </div>
            </div>
            <div className="card reveal">
              <div className="flex items-start gap-3">
                <MapPin />
                <div>
                  <div className="text-gray-200 font-semibold">Location</div>
                  <div className="text-sm text-gray-300">Pakistan</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="card reveal">
            <h3 className="font-semibold">Quick Facts</h3>
            <ul className="mt-3 text-sm text-gray-300 space-y-2">
              <li>🎯 Focus: MERN, FastAPI, REST APIs</li>
              <li>💻 Tools: React, Node.js, Express, MongoDB, Python</li>
              <li>☁️ Deployment: Docker, Vercel, AWS</li>
            </ul>
            <div className="mt-4">
              <a href="#projects" className="btn">View Work</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
