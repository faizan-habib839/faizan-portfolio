import React from 'react'

export default function Footer(){
  return (
    <footer className="bg-gray-900/70 border-t border-gray-700/30 py-6 mt-10">
      <div className="container mx-auto px-6 md:px-10 lg:px-20 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Faizan Habib — Built with React + Tailwind
      </div>
    </footer>
  )
}
