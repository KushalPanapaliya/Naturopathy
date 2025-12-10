import { useState } from 'react'

export default function Contact() {
  const [status, setStatus] = useState('')

  function validateEmail(email){
    return /^\S+@\S+\.\S+$/.test(email)
  }

  async function onSubmit(e){
    e.preventDefault()
    const form = e.target
    const name = form.name.value.trim()
    const email = form.email.value.trim()
    const msg = form.message.value.trim()
    if(!name || !email || !msg){ setStatus('Please fill all fields.'); return }
    if(!validateEmail(email)){ setStatus('Please enter a valid email.'); return }
    setStatus('Sending...')
    // Placeholder: integrate with an API or email service in production
    setTimeout(()=> setStatus('Message sent (demo).'), 700)
    form.reset()
  }

  return (
    <section id="contact">
      <div className="container">
        <h2>Contact Us</h2>
        <p className="lead">Send us your wellness goals — we'll reach out with guidance and program options.</p>

        <form onSubmit={onSubmit} className="card" style={{marginTop:18}}>
          <div className="field"><input name="name" aria-label="Your Name" type="text" placeholder="Your Name" required /></div>
          <div className="field"><input name="email" aria-label="Email Address" type="email" placeholder="you@example.com" required /></div>
          <div className="field"><textarea name="message" aria-label="Message" placeholder="Tell us about your goals" required /></div>
          <div style={{textAlign:'right'}}>
            <button className="btn" type="submit">Send Message</button>
          </div>
          {status && <p style={{marginTop:12}}>{status}</p>}
        </form>
      </div>
    </section>
  )
}
