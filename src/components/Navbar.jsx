import React, { useState } from 'react'
import { Sun, Moon } from 'lucide-react'

export default function Navbar(){
  const [dark, setDark] = useState(true)
  return (
    <header className="sticky top-0 z-40 bg-gray-900/60 backdrop-blur-md border-b border-gray-700/30">
      <div className="container mx-auto px-6 md:px-10 lg:px-20 py-3 flex items-center justify-between">
        <a href="#" className="font-bold text-xl tracking-tight">Faizan Habib</a>
        <nav className="space-x-4 hidden md:flex items-center">
          <a href="#about" className="hover:text-primary">About</a>
          <a href="#skills" className="hover:text-primary">Skills</a>
          <a href="#projects" className="hover:text-primary">Projects</a>
          <a href="#contact" className="hover:text-primary">Contact</a>
          <button
            aria-label="toggle-theme"
            onClick={()=>setDark(!dark)}
            className="ml-4 p-2 rounded-full border border-gray-700/30"
          >
            {dark ? <Sun size={16}/> : <Moon size={16}/>} 
          </button>
        </nav>
        <div className="md:hidden"> 
          <a href="#contact" className="px-3 py-1 rounded-md bg-primary text-gray-900 font-medium">Hire me</a>
        </div>
      </div>
    </header>
  )
}
