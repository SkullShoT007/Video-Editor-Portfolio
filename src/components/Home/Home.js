import React from 'react'

export const Home = () => {
  return (
    <div id='home' className='font-Monts text-carbonBlack flex w-full justify-between items-center px-20 py-10'>
        <div className='info'>
            <h1 className='name text-[10rem] font-bold self-center w-[70%]'>Tanmay</h1>
            <div className=' flex items-start justify-around mt-6'>
                <p className='intro'>[Intro]</p>
                <p className='font-bold'>
                      <span className="line">Transforming raw footage into cinematic journeys</span>
                      <span className="line">Where every frame captures emotion and meaning,</span>
                      <span className="line">Crafting stories that linger in the mind and heart,</span>
                      <span className="line">And turning your vision into</span>
                      <span className="line">unforgettable motion.</span>
              </p>
            </div>
            <p className='font-bold self-end mt-40'>Scroll Down</p>
        </div>
        
        <div className='profile-pic pfp w-[30rem] h-[30rem] overflow-hidden'>
            <img className='pfp w-[30rem] h-100rem' src="./pfp.jpeg" alt="profile pic" />
        </div>
    </div>
  )
}
