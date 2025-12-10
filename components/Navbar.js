import { useEffect, useState } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const stored = typeof window !== 'undefined' && localStorage.getItem('naturopathy-dark')
    if (stored === '1') {
      setDark(true)
      document.documentElement.classList.add('dark')
    }
  }, [])

  function toggleDark() {
    setDark(d => {
      const next = !d
      if (next) document.documentElement.classList.add('dark')
      else document.documentElement.classList.remove('dark')
      localStorage.setItem('naturopathy-dark', next ? '1' : '0')
      return next
    })
  }

  return (
    <>
      <nav className="nav">
        <div className="nav-inner" role="navigation" aria-label="Main Navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#programs">Programs</a>
          <a href="#contact">Contact</a>
          <button aria-label="Toggle menu" onClick={() => setOpen(s => !s)} className="mobile-toggle">Menu</button>
          <button aria-label="Toggle dark mode" onClick={toggleDark} className="dark-toggle">{dark ? '🌙' : '☀️'}</button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div className={open ? 'drawer open' : 'drawer'} role="dialog" aria-hidden={!open}>
        <div className="drawer-inner">
          <button className="close" onClick={() => setOpen(false)}>Close</button>
          <a href="#home" onClick={() => setOpen(false)}>Home</a>
          <a href="#about" onClick={() => setOpen(false)}>About</a>
          <a href="#programs" onClick={() => setOpen(false)}>Programs</a>
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
        </div>
      </div>
    </>
  )
}
