import React from 'react'
import { Link } from 'react-router-dom'
import ProductCard from './ProductCard'
import { Helmet } from 'react-helmet-async'

<Helmet>
  <title>Products — SuPrazo Technologies</title>
  <meta name="description" content="Explore SuPrazo's AI products — AI Studio, Vision API, ChatAssist." />
  <link rel="canonical" href="https://your-live-url.com/products" />
</Helmet>

const sample = [
  { id: 'ai-studio', title: 'AI Studio', desc: 'Rapid ML prototyping & deployment', tags:['MLOps','AutoML'] },
  { id: 'vision-api', title: 'Vision API', desc: 'Image understanding & tagging', tags:['CV','API'] },
  { id: 'chatassist', title: 'ChatAssist', desc: 'Conversational assistants for support', tags:['NLP','Agent'] }
]

export default function ProductPreview(){
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {sample.map(p => <ProductCard key={p.id} product={p} />)}
      <div className="md:col-span-3 text-center mt-4">
        <Link to="/products" className="btn-ghost">See all products →</Link>
      </div>
    </div>
  )
}
