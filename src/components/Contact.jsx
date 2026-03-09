// src/components/Contact.jsx
import React, { useState } from "react";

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
    <section id="contact" className="py-14">
      <h2 className="text-3xl font-bold">Contact</h2>
      <p className="text-slate-300 mt-2 max-w-2xl">Want to work together? Send a message.</p>

      <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl">
        <input required value={form.name} onChange={e=>setForm({...form, name:e.target.value})} placeholder="Your name" className="p-3 rounded-md bg-slate-800 border border-slate-700" />
        <input required value={form.email} onChange={e=>setForm({...form, email:e.target.value})} placeholder="Email" className="p-3 rounded-md bg-slate-800 border border-slate-700" />
        <textarea required value={form.message} onChange={e=>setForm({...form, message:e.target.value})} placeholder="Message" rows={6} className="p-3 rounded-md bg-slate-800 border border-slate-700 md:col-span-2" />
        <button type="submit" className="md:col-span-2 inline-flex justify-center px-5 py-3 rounded-full bg-accent text-white font-semibold">
          {status === "sending" ? "Sending..." : "Send Message"}
        </button>
      </form>

      {status === "success" && <p className="mt-4 text-green-400">Thanks — message sent!</p>}
      {status === "error" && (
        <div className="mt-4 text-red-400">
          <strong>Failed:</strong>
          <ul className="list-disc ml-5">
            {errors.map((e,i)=><li key={i}>{e}</li>)}
          </ul>
        </div>
      )}
    </section>
  );
}
