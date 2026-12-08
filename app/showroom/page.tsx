import type { Metadata } from 'next'
import Link from 'next/link'
import { showroomPieces } from '../../content/showroom'
import { ShowroomCard } from '../components/showroom/showroom-card'

export const metadata: Metadata = {
  title: 'Showroom',
  description:
    'A selection of wares and various objects we picked up on our recent trip to China and Taiwan. Hover (or tap) on a piece to see it in motion.',
  openGraph: {
    title: 'Showroom · Midnight Teahouse',
    description:
      'A selection of wares and various objects we picked up on our recent trip to China and Taiwan. Hover (or tap) on a piece to see it in motion.',
  },
}

export default function ShowroomPage() {
  return (
    <div className="showroom-page min-h-[100dvh]">
      <header className="mx-auto max-w-5xl px-6 pt-10">
        <Link href="/make-a-wish" className="text-[15px] text-[var(--showroom-text-muted)] hover:text-[var(--showroom-text)]">
          Midnight Teahouse
        </Link>
      </header>

      <main className="mx-auto max-w-5xl px-6 pb-20 pt-6">
        <h1 className="showroom-heading text-[28px] tracking-[0.03em] sm:text-[34px]">Showroom</h1>
        <p className="mt-3 max-w-[60ch] text-[17px] leading-[1.7] text-[var(--showroom-text-muted)]">
          A selection of wares and various objects we picked up on our recent trip to China and Taiwan. Hover
          (or tap) on a piece to see it in motion.
        </p>

        <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-12 sm:grid-cols-3">
          {showroomPieces.map((piece) => (
            <ShowroomCard key={piece.slug} piece={piece} />
          ))}
        </div>

        <p className="mt-16 border-t border-[var(--showroom-border)] pt-6 text-[14px] text-[var(--showroom-text-muted)]">
          Photography by Xiaofan Fang —{' '}
          <a
            href="https://www.instagram.com/xiaofan.fang.photo/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-[var(--showroom-text)]"
          >
            Instagram
          </a>{' '}
          ·{' '}
          <a
            href="https://www.xiaofanfang.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-[var(--showroom-text)]"
          >
            Website
          </a>
        </p>
      </main>
    </div>
  )
}
