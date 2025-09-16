import React from 'react'
import { Helmet } from 'react-helmet-async'

<Helmet>
  <title>Products — SuPrazo Technologies</title>
  <meta name="description" content="Explore SuPrazo's AI products — AI Studio, Vision API, ChatAssist." />
  <link rel="canonical" href="https://your-live-url.com/products" />
</Helmet>

export default function SiteFooter(){
  return (
    <footer className="bg-white border-t mt-12">
      <div className="container mx-auto py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm">&copy; {new Date().getFullYear()} SuPrazo Technologies</div>
        <nav className="flex gap-4 text-sm">
          <a href="/privacy" className="btn-ghost">Privacy</a>
          <a href="/terms" className="btn-ghost">Terms</a>
        </nav>
      </div>
    </footer>
  )
}
