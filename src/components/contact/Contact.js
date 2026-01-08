import React from 'react'

export const Contact = () => {
  return (
    <div id='contact' className='font-Monts text-carbonBlack px-20 py-16'>
      <h1 className='text-5xl font-bold'>Contact</h1>

      <div className='mt-8 grid grid-cols-1 md:grid-cols-2 gap-10'>
        <div className='space-y-4'>
          <p className='font-semibold'>Let’s create something memorable.</p>
          <p>
            Reach out for collaborations, freelance projects, or retainer-based editing. I typically respond within 24 hours.
          </p>
          <div className='space-y-2'>
            <a href='mailto:waghmaretanmay8@gmail.com' className='inline-block underline hover:no-underline'>waghmaretanmay8@gmail.com</a>
            <div className='flex gap-4'>
              <a href="https://www.instagram.com/mainhoontanmay/" target="_blank" rel="noreferrer"><i class="bi bi-instagram"></i></a>
              <a href="https://www.linkedin.com/in/tanmay-waghmare-748125239/" target="_blank" rel="noreferrer"><i class="bi bi-linkedin"></i></a>
            </div>
            
          </div>
        </div>

        {/* <form className='glass p-6 rounded-lg space-y-4'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <input type='text' placeholder='Name' className='border border-carbonBlack/20 rounded px-3 py-2 outline-none bg-white/70' />
            <input type='email' placeholder='Email' className='border border-carbonBlack/20 rounded px-3 py-2 outline-none bg-white/70' />
          </div>
          <input type='text' placeholder='Subject' className='w-full border border-carbonBlack/20 rounded px-3 py-2 outline-none bg-white/70' />
          <textarea rows='4' placeholder='Tell me about your project...'
            className='w-full border border-carbonBlack/20 rounded px-3 py-2 outline-none bg-white/70' />
          <button type='button' className='group flex items-center gap-2 p-2 px-4 rounded bg-carbonBlack text-offwhite text-xl overflow-hidden'>
            <span>Send</span>
            <span className='relative w-6 h-6 flex-shrink-0'>
              <i className='bi bi-arrow-up-right absolute top-0 left-0 transition-transform duration-300 ease-out group-hover:translate-x-6 group-hover:opacity-0'></i>
              <i className='bi bi-arrow-up-right absolute top-0 left-0 -translate-x-6 opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100'></i>
            </span>
          </button>
        </form> */}
      </div>
    </div>
  )
}
