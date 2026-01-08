import React, { useEffect, useRef, useState } from 'react'

export const Navbar = () => {
  const [hidden, setHidden] = useState(false)
  const lastYRef = useRef(0)

  useEffect(() => {
    lastYRef.current = window.scrollY || 0

    const onScroll = () => {
      const y = window.scrollY || 0
      const delta = y - lastYRef.current

      if (y <= 0) {
        setHidden(false)
      } else if (delta > 5) {
        setHidden(true)
      } else if (delta < -5) {
        setHidden(false)
      }

      lastYRef.current = y
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div className={`navbar font-Poiret text-1xl font-bold ${hidden ? 'navbar--hidden' : ''}`}>
      <nav className='flex items-center justify-between p-8 text-carbonBlack'>
        <div>
          Tanmay
        </div>
        <div className='flex items-center gap-4'>
          <a data-text="Home" href="#home" className='nav-element'><span className="text">Home</span></a><span>/</span>
          <a data-text="Work" href="#work" className='nav-element'><span className="text">Work</span></a><span>/</span>
          <a data-text="About" href="#about" className='nav-element'><span className="text">About</span></a>
          
        </div>
        <div>
          {/* <button className='contact p-2 px-4 rounded bg-carbonBlack text-offwhite text-xl flex items-center gap-2'>
            <span>Contact</span>
            <i class="arrow bi bi-arrow-up-right"></i>
            </button> */}

        <a href="#contact" className="group flex items-center gap-2 p-2 px-4 rounded bg-carbonBlack text-offwhite text-xl overflow-hidden">
  <span>Contact</span>

  {/* Arrow container */}
  <span className="relative w-6 h-6 flex-shrink-0">
    {/* Original arrow */}
    <i className="bi bi-arrow-up-right absolute top-0 left-0 transition-transform duration-300 ease-out group-hover:translate-x-6 group-hover:opacity-0"></i>

    {/* New arrow coming from left */}
    <i className="bi bi-arrow-up-right absolute top-0 left-0 -translate-x-6 opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100"></i>
  </span>
</a>

            
        </div>
      </nav>
    </div>
  )
}
