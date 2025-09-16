import React, { useState } from 'react'

export default function Contact(){
  const [status, setStatus] = useState('')
  function handleSubmit(e){
    e.preventDefault()
    setStatus('Thanks! We received your message (demo).')
    e.target.reset()
  }
  return (
    <section className="container mx-auto py-12 reveal">
      <h1 className="text-3xl font-bold mb-4">Contact</h1>
      <p className="text-slate-600 mb-6">Reach out for partnerships, careers, or internships.</p>

      {/* Netlify-ready form attributes: data-netlify="true" name... */}
      <form name="contact" method="post" data-netlify="true" onSubmit={handleSubmit} className="max-w-lg space-y-4">
        <input type="hidden" name="form-name" value="contact" />
        <label className="block">
          <span className="text-sm">Name</span>
          <input name="name" required className="mt-1 block w-full rounded-md border-gray-200" />
        </label>
        <label className="block">
          <span className="text-sm">Email</span>
          <input name="email" type="email" required className="mt-1 block w-full rounded-md border-gray-200" />
        </label>
        <label className="block">
          <span className="text-sm">Message</span>
          <textarea name="message" rows="5" required className="mt-1 block w-full rounded-md border-gray-200" />
        </label>
        <div className="flex items-center gap-3">
          <button type="submit" className="btn-primary bg-supra-500 text-white">Send message</button>
          <p className="text-sm text-slate-600">{status}</p>
        </div>
      </form>
    </section>
  )
}
