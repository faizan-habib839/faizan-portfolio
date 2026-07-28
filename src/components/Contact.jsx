// src/components/Contact.jsx
import React, { useState } from "react";
import { motion } from 'framer-motion'

export default function Contact(){
  const [form, setForm] = useState({name:'', email:'', message:''});
  const [status, setStatus] = useState(null); // null | "sending" | "success" | "error"
  const [errors, setErrors] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setErrors([]);

    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE || "http://localhost:5000"}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrors(data.errors || [data.error] || ["Unknown error"]);
        return;
      }

      setStatus("success");
      setForm({name:'', email:'', message:''});
    } catch (err) {
      console.error(err);
      setStatus("error");
      setErrors(["Network error"]);
    }
  }

  return (
    <motion.section id="contact" className="py-14" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.6 }}>
      <motion.h2 className="text-3xl font-bold">Contact</motion.h2>
      <motion.p className="text-slate-300 mt-2 max-w-2xl">Ready to build your next full-stack product? Send a message and let’s talk about APIs, microservices, and modern web delivery.</motion.p>

      <motion.form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl" aria-describedby="contact-help">
        <input aria-label="Your name" required value={form.name} onChange={e=>setForm({...form, name:e.target.value})} placeholder="Your name" className="p-3 rounded-md bg-slate-800 border border-slate-700" />
        <input aria-label="Email address" required value={form.email} onChange={e=>setForm({...form, email:e.target.value})} placeholder="Email" className="p-3 rounded-md bg-slate-800 border border-slate-700" />
        <textarea aria-label="Message" required value={form.message} onChange={e=>setForm({...form, message:e.target.value})} placeholder="Message" rows={6} className="p-3 rounded-md bg-slate-800 border border-slate-700 md:col-span-2" />
        <button type="submit" className="md:col-span-2 inline-flex justify-center px-5 py-3 rounded-full bg-emerald-500 text-white font-semibold">
          {status === "sending" ? "Sending..." : "Send Message"}
        </button>
      </motion.form>
      <div id="contact-status" aria-live="polite" className="mt-4">
        {status === "success" && <p className="text-green-400">Thanks — message sent!</p>}
        {status === "error" && (
          <div className="text-red-400">
            <strong>Failed:</strong>
            <ul className="list-disc ml-5">
              {errors.map((e,i)=><li key={i}>{e}</li>)}
            </ul>
          </div>
        )}
      </div>
    </motion.section>
  );
}
