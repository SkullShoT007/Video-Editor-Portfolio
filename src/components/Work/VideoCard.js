import { useEffect, useRef, useState } from 'react'

export const VideoCard = ({ title, url, delayMs = 0 }) => {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let revealed = false
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !revealed) {
          revealed = true
          setVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const base = 'transition duration-700 ease-out will-change-transform transform'
  const hidden = 'opacity-0 translate-y-4'
  const shown = 'opacity-100 translate-y-0'

  return (
    <div
      ref={ref}
      className={`p-4 flex flex-col gap-3 ${base} ${visible ? shown : hidden}`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      <div className='aspect-video w-full bg-gray-200 rounded-md flex items-center justify-center text-gray-500 glass'>
        <iframe src={`https://player.vimeo.com/video/${url}?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479`} frameBorder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" referrerPolicy="strict-origin-when-cross-origin" title={title} width="100%" height="100%"></iframe>
      </div>
    </div>
  )
}
