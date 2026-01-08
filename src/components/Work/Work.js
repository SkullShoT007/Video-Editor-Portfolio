import React, { useMemo, useState } from 'react'
import { VideoCard } from './VideoCard'

export const Work = () => {
  const tabs = ['Reels', 'Long form', 'Gym reels', 'Gaming']
  const [activeTab, setActiveTab] = useState(tabs[0])

  // Temporary inline data; can be replaced to consume from videos.js later
  const data = useMemo(() => ({
    'Reels': [
      { title: 'Habit Tracking', url: '1144142491' },
      { title: 'Reel 2', url: '1116411432' },
    ],
    'Long form': [
      { title: 'Push Pull Leg', url: '1144268138' },
      { title: 'The Pareto Principle', url: '1116411184' },
    ],
    'Gym reels': [
      { title: 'Gym Reel 1', url: '1144132819' },
      { title: 'Gym Reel 2', url: '1144133987' },
      { title: 'Gym Reel 3', url: '1144133400' },
    ],
    'Creatives' :[
        { title: 'Gym Reel 1', url: 'https://example.com/gym-reel-1' },
        { title: 'Gym Reel 2', url: 'https://example.com/gym-reel-2' },
    ],
    'Gaming': [
      { title: 'Gaming Clip 1', url: '1144412366' },
    ],
  }), [])

  const items = data[activeTab] || []

  const baseBtn = 'px-3 py-1 border border-carbonBlack rounded transition'
  const activeBtn = 'bg-carbonBlack text-offwhite'
  const hoverBtn = 'hover:text-offwhite hover:bg-carbonBlack'

  return (
    <div id='work' className='font-Monts text-carbonBlack px-20 py-10'>
      <div>
        <h1 className='text-5xl font-bold'>My Work</h1>
      </div>

      <div className='mt-5 flex items-center gap-3 flex-wrap'>
        {tabs.map(tab => (
          <button
            key={tab}
            className={`${baseBtn} ${activeTab === tab ? activeBtn : hoverBtn}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className='mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
        {items.map((v, idx) => (
          <VideoCard
            key={`${activeTab}-${idx}`}
            title={v.title}
            url={v.url}
            delayMs={idx * 80}
          />
        ))}
      </div>
    </div>
  )
}
