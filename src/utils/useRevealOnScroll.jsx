import { useEffect } from 'react'

export default function useRevealOnScroll(selector = '.reveal', opts = { threshold: 0.12 }) {
  useEffect(()=>{
    const els = document.querySelectorAll(selector)
    if (!els.length) return
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible')
          observer.unobserve(entry.target)
        }
      })
    }, opts)
    els.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [selector, JSON.stringify(opts)])
}
