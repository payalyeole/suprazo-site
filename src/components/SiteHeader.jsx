import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

<Helmet>
  <title>Products — SuPrazo Technologies</title>
  <meta name="description" content="Explore SuPrazo's AI products — AI Studio, Vision API, ChatAssist." />
  <link rel="canonical" href="https://your-live-url.com/products" />
</Helmet>

export default function SiteHeader(){
  return (
    <header className="bg-white/80 backdrop-blur sticky top-0 z-40 border-b">
      <div className="container mx-auto flex items-center justify-between py-3 px-4">
        <Link to="/" className="text-xl font-bold text-supra-700">SuPrazo</Link>
        <nav className="flex items-center gap-4 text-sm">
          <NavLink to="/" className={({isActive})=> isActive ? 'text-supra-700 font-semibold' : 'btn-ghost'}>Home</NavLink>
          <NavLink to="/about" className={({isActive})=> isActive ? 'text-supra-700 font-semibold' : 'btn-ghost'}>About</NavLink>
          <NavLink to="/products" className={({isActive})=> isActive ? 'text-supra-700 font-semibold' : 'btn-ghost'}>Products</NavLink>
          <NavLink to="/services" className={({isActive})=> isActive ? 'text-supra-700 font-semibold' : 'btn-ghost'}>Services</NavLink>
          <NavLink to="/contact" className={({isActive})=> isActive ? 'text-supra-700 font-semibold' : 'btn-ghost'}>Contact</NavLink>
        </nav>
      </div>
    </header>
  )
}
