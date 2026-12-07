/**
 * Showroom gallery data. Each piece has a still photo (`public/showroom/<slug>/still.jpg`, the
 * opening frame of its video, so the lid is always shown fully closed) shown at rest, and a short
 * looping video (`public/showroom/<slug>/animation.mp4`, muted, H.264) that plays on hover, tap or
 * keyboard focus — a little clip of the lid lifting or the piece turning.
 * A piece with no video (nothing filmed for it yet) just shows the still photo.
 *
 * Add `price` / `href` later as needed.
 */
export type ShowroomPiece = {
  slug: string
  name: string
  poster: string
  video?: string
}

function piece(slug: string, name: string, hasVideo = true): ShowroomPiece {
  return {
    slug,
    name,
    poster: `/showroom/${slug}/still.jpg`,
    video: hasVideo ? `/showroom/${slug}/animation.mp4` : undefined,
  }
}

export const showroomPieces: ShowroomPiece[] = [
  // Teapots
  piece('round-teapot-ball-knob', 'Xi Shi 西施 — Yixing Purple Clay Teapot'),
  piece('round-teapot-bud-knob', 'Gua Xing 瓜形 Melon Shape — Yixing Yellow Clay Teapot'),
  piece('ring-lid-teapot', 'Sang Bian 桑扁 — Yixing Clay Wood-Fired Teapot'),
  piece('celadon-squat-teapot', 'Gao Shi Piao 高石瓢 Tall Stone Ladle — Yixing Clay Wood-Fired Teapot'),
  piece('amber-bulbous-teapot', 'Li Xing 梨形 Pear Shape — Yixing Clay Wood-Fired Teapot'),
  // Gaiwans
  piece('blue-rim-gaiwan', 'Flower-Rim Gaiwan — Wood-Fired Ash Glaze'),
  piece('rust-speckled-gaiwan', 'Speckled Gaiwan — Wood-Fired'),
  piece('celadon-terracotta-gaiwan', 'Ember Gaiwan — Wood-Fired'),
  piece('white-porcelain-gaiwan', 'White Porcelain Gaiwan'),
  // Small pieces
  piece('painted-flower-cups', 'Yixing Clay Flower Cups (Pair)'),
  piece('lion-head-vase', 'Ox Blood Red, Lion-Head Hand Bag'),
]
