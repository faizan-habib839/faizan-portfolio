import React from 'react'
import { Briefcase, MapPin } from 'lucide-react'

export default function About(){
  return (
    <section id="about" className="py-14">
      <div className="grid md:grid-cols-3 gap-8 items-center">
        <div className="md:col-span-2">
          <h2 className="text-3xl font-bold">About Me</h2>
          <p className="mt-4 text-gray-300 max-w-2xl">
            I’m a frontend developer focused on building accessible and responsive interfaces. 
            I enjoy turning designs into clean, maintainable code and learning new technologies.
          </p>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="card">
              <div className="flex items-start gap-3">
                <Briefcase />
                <div>
                  <div className="text-gray-200 font-semibold">Experience</div>
                  <div className="text-sm text-gray-300">3+ years building web apps and UIs</div>
                </div>
              </div>
            </div>
            <div className="card">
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
          <div className="card">
            <h3 className="font-semibold">Quick Facts</h3>
            <ul className="mt-3 text-sm text-gray-300 space-y-2">
              <li>🎯 Focus: Frontend & UI/UX</li>
              <li>💻 Tools: React, Vite, Tailwind</li>
              <li>📂 Open-source contributor</li>
            </ul>
            <div className="mt-4">
              <a href="#projects" className="inline-block px-4 py-2 rounded-md bg-primary text-gray-900 font-medium">View Work</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
