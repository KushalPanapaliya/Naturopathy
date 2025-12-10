import { useEffect } from 'react'

export default function Programs() {
  useEffect(() => {
    const items = document.querySelectorAll('.card')
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('fade-in') })
    }, { threshold: 0.2 })
    items.forEach(i => obs.observe(i))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="programs" style={{ background: '#f6fff6' }}>
      <div className="container">
        <h2>Our Programs</h2>
        <div className="grid cols-3">
          <article className="card" tabIndex={0}><h3>Detox & Rebalance</h3><p className="lead">Guided natural detox protocols tailored to restore digestion and cellular vitality.</p></article>
          <article className="card" tabIndex={0}><h3>Movement & Mindfulness</h3><p className="lead">Yoga, mobility training, breathwork, and meditation for nervous system regulation.</p></article>
          <article className="card" tabIndex={0}><h3>Nutrition Counseling</h3><p className="lead">Whole-food diets, seasonal plans, and coaching to build sustainable eating patterns.</p></article>
        </div>
      </div>
    </section>
  )
}
