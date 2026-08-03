import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' }
]

export default function Navbar(){
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-xl border-b border-slate-700/50">
      <a href="#home" className="skip-link">Skip to content</a>
      <div className="container mx-auto px-6 md:px-10 lg:px-20 py-4 flex items-center justify-between">
        <a href="#home" className="font-semibold text-xl tracking-tight">Faizan Habib</a>

        <div className="hidden md:flex items-center gap-6">
          <nav className="flex items-center gap-4">
            {navLinks.map(link => (
              <a key={link.href} href={link.href} className="nav-link text-sm text-slate-300 hover:text-emerald-400">
                {link.label}
              </a>
            ))}
          </nav>
          <a href="#contact" className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20">
            Hire me
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          className="md:hidden p-2 rounded-full border border-slate-700/60 text-slate-200"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <div className={`${open ? 'block' : 'hidden'} md:hidden border-t border-slate-700/50 bg-slate-950/95`}> 
        <div className="container mx-auto px-6 py-4 flex flex-col gap-3">
          {navLinks.map(link => (
            <a key={link.href} href={link.href} className="block rounded-2xl px-4 py-3 text-slate-200 hover:bg-slate-800/80">
              {link.label}
            </a>
          ))}
          <a href="#contact" className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950">
            Hire me
          </a>
        </div>
      </div>
    </header>
  )
}
