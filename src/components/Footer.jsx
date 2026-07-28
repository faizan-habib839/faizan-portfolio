import React from 'react'
import { motion } from 'framer-motion'

export default function Footer(){
  return (
    <motion.footer className="bg-gray-900/70 border-t border-gray-700/30 py-6 mt-10" initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
      <div className="container mx-auto px-6 md:px-10 lg:px-20 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Faizan Habib — Full-stack developer focused on MERN, FastAPI, and production-ready web apps.
      </div>
    </motion.footer>
  )
}
