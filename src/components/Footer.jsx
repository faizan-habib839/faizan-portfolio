import React from 'react'
import useReveal from '../hooks/useReveal'

export default function Footer(){
  const ref = useReveal()
  return (
    <footer ref={ref} className="bg-gray-900/70 border-t border-gray-700/30 py-6 mt-10 reveal">
      <div className="container mx-auto px-6 md:px-10 lg:px-20 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Faizan Habib — Full-stack developer focused on MERN, FastAPI, and production-ready web apps.
      </div>
    </footer>
  )
}
