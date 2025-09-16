import React from 'react'
import { Helmet } from 'react-helmet-async'

<Helmet>
  <title>Products — SuPrazo Technologies</title>
  <meta name="description" content="Explore SuPrazo's AI products — AI Studio, Vision API, ChatAssist." />
  <link rel="canonical" href="https://your-live-url.com/products" />
</Helmet>

export default function Footer() {
return (
<footer className="site-footer">
<div className="container">
<p>&copy; {new Date().getFullYear()} SuPrazo Technologies. All rights reserved.</p>
<nav className="footer-nav" aria-label="Footer navigation">
<a href="#privacy">Privacy</a>
<a href="#terms">Terms</a>
</nav>
</div>
</footer>
)
}