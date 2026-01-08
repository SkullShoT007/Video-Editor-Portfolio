import React from 'react'

export const Footer = () => {
  return (
    <footer className='font-Monts text-carbonBlack px-20 py-10 border-carbonBlack/10'>
      <div className='flex flex-col md:flex-row items-start md:items-center justify-between gap-4'>
        <div className='text-lg font-semibold'>Tanmay</div>
        <div className='text-sm opacity-70'>© {new Date().getFullYear()} All rights reserved.</div>

      </div>
    </footer>
  )
}
