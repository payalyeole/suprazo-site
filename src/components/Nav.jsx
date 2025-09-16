import React from 'react'
import Hero from '../components/Hero'
import ContactForm from '../components/ContactForm'
import { Helmet } from 'react-helmet-async'

<Helmet>
  <title>Products — SuPrazo Technologies</title>
  <meta name="description" content="Explore SuPrazo's AI products — AI Studio, Vision API, ChatAssist." />
  <link rel="canonical" href="https://your-live-url.com/products" />
</Helmet>

export default function Home() {
return (
<>
<Hero />


<section id="about" className="section container">
<h2>About Us</h2>
<p>
SuPrazo Technologies builds AI products, provides internships, and delivers
cloud-native software services to help startups and enterprises ship value.
</p>
</section>


<section id="products" className="section container">
<h2>Products</h2>
<div className="grid">
<article className="card">
<h3>AI Studio</h3>
<p>End-to-end model building platform for quick prototyping.</p>
</article>
<article className="card">
<h3>Vision API</h3>
<p>Image understanding and automated tagging microservice.</p>
</article>
<article className="card">
<h3>ChatAssist</h3>
<p>Customer support assistant using smart routing and knowledge graphs.</p>
</article>
</div>
</section>


<section id="services" className="section container">
<h2>Services</h2>
<ul>
<li>Custom Software Development</li>
<li>AI & ML Consulting</li>
<li>Internship & Training Programs</li>
</ul>
</section>


<section id="contact" className="section container">
<h2>Contact</h2>
<p>Send us a message — this is a demo form (client-side only)</p>
<ContactForm />
</section>
</>
)
}