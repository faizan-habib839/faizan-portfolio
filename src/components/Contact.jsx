import { useState } from 'react'
import { motion } from 'framer-motion'

export default function Contact(){
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null)
  const [errors, setErrors] = useState([])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    setErrors([])

    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE || 'http://localhost:5000'}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })

      const data = await res.json()
      if (!res.ok) {
        setStatus('error')
        setErrors(data.errors || [data.error] || ['Unknown error'])
        return
      }

      setStatus('success')
      setForm({ name: '', email: '', message: '' })
      setErrors([])
    } catch (err) {
      console.error(err)
      setStatus('error')
      setErrors(['Unable to reach the server right now. Please try again shortly.'])
    }
  }

  return (
    <motion.section id="contact" className="py-14" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65 }}>
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.h2 className="text-3xl font-bold text-white">Contact</motion.h2>
          <motion.p className="mt-4 max-w-xl text-lg leading-8 text-slate-300">
            Let&apos;s talk about your next product, API integration, or application modernization. I&apos;m available for freelance work, collaborations, and full-stack development roles.
          </motion.p>

          <motion.div className="card mt-8 space-y-4" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-emerald-300">Email</p>
              <p className="mt-2 text-slate-200">faizanhabib599@gmail.com</p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-emerald-300">Availability</p>
              <p className="mt-2 text-slate-200">Open for new full-stack projects and contract work.</p>
            </div>
          </motion.div>
        </div>

        <motion.form onSubmit={handleSubmit} className="rounded-3xl border border-slate-700/60 bg-slate-950/75 p-6 shadow-lg shadow-slate-950/20" aria-describedby="contact-help">
          <div className="grid gap-4">
            <label className="block text-sm font-medium text-slate-200">
              Name
              <input
                required
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 outline-none transition focus:border-emerald-400"
              />
            </label>
            <label className="block text-sm font-medium text-slate-200">
              Email
              <input
                required
                type="email"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 outline-none transition focus:border-emerald-400"
              />
            </label>
            <label className="block text-sm font-medium text-slate-200">
              Message
              <textarea
                required
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project"
                rows={6}
                className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 outline-none transition focus:border-emerald-400"
              />
            </label>
          </div>

          <button type="submit" className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400">
            {status === 'sending' ? 'Sending…' : 'Send Message'}
          </button>

          <p id="contact-help" className="mt-3 text-sm text-slate-500">
            I usually respond within 24 hours. Please include project scope, timeline, and goals.
          </p>

          <div id="contact-status" aria-live="polite" className="mt-4 min-h-[3rem] text-sm text-slate-200">
            {status === 'success' && <p className="text-emerald-300">Thanks — message sent successfully!</p>}
            {status === 'error' && (
              <div className="text-red-400">
                <p className="font-semibold">Something went wrong.</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-red-200">
                  {errors.map((error, index) => <li key={index}>{error}</li>)}
                </ul>
              </div>
            )}
          </div>
        </motion.form>
      </div>
    </motion.section>
  )
}
