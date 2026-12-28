import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

interface AutoplayVideoProps {
  src: string
  poster: string
}

export function AutoplayVideo({ src, poster }: AutoplayVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const pausedByVisitor = useRef(false)
  const prefersReducedMotion = usePrefersReducedMotion()
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.muted = true
    if (prefersReducedMotion) {
      video.pause()
      return
    }

    // Play only while on screen, and never restart a video the visitor paused.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        video.pause()
      } else if (!pausedByVisitor.current) {
        void video.play().catch(() => {})
      }
    })
    observer.observe(video)
    return () => observer.disconnect()
  }, [prefersReducedMotion, src])

  function toggle() {
    const video = videoRef.current
    if (!video) return
    pausedByVisitor.current = !video.paused
    if (video.paused) {
      void video.play().catch(() => {})
    } else {
      video.pause()
    }
  }

  return (
    <div className="relative h-full w-full">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        loop
        muted
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="h-full w-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Pause video' : 'Play video'}
        className="pressable absolute bottom-3 right-3 flex size-11 items-center justify-center rounded-full bg-white/90 text-navy hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          {playing ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M5 3l8 5-8 5z" />}
        </svg>
      </button>
    </div>
  )
}
