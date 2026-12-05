'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import type { ShowroomPiece } from '../../../content/showroom'

/**
 * Shows the piece's still photo. On hover (mouse), focus (keyboard) or tap (touch) it plays a
 * short looping video of the piece in motion (lid lifting, turning); leaving pauses and resets
 * to the still. Pieces with no video just show the photo.
 */
export function ShowroomCard({ piece }: { piece: ShowroomPiece }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [wantsToPlay, setWantsToPlay] = useState(false)
  const [videoReady, setVideoReady] = useState(false)

  const play = () => {
    const video = videoRef.current
    if (!video) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setWantsToPlay(true)
    video.currentTime = 0
    video.play().catch(() => {})
  }
  const stop = () => {
    const video = videoRef.current
    if (!video) return
    setWantsToPlay(false)
    setVideoReady(false)
    video.pause()
    video.currentTime = 0
  }

  return (
    <figure>
      <div
        tabIndex={piece.video ? 0 : undefined}
        aria-label={piece.video ? `${piece.name} (plays a short animation)` : piece.name}
        className="showroom-frame relative aspect-[4/5] overflow-hidden rounded-sm"
        onPointerEnter={(e) => e.pointerType === 'mouse' && play()}
        onPointerLeave={(e) => e.pointerType === 'mouse' && stop()}
        onPointerDown={(e) => {
          if (!piece.video) return
          if (e.pointerType !== 'mouse') (wantsToPlay ? stop : play)()
        }}
        onFocus={play}
        onBlur={stop}
      >
        <Image
          src={piece.poster}
          alt={piece.name}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
          className="object-cover"
          style={{ opacity: videoReady ? 0 : 1 }}
        />
        {piece.video && (
          <video
            ref={videoRef}
            src={piece.video}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden
            onPlaying={() => setVideoReady(true)}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ opacity: videoReady ? 1 : 0 }}
          />
        )}
      </div>
      <figcaption className="showroom-caption mt-3 text-[15px]">{piece.name}</figcaption>
    </figure>
  )
}
