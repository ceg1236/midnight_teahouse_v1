import { NextRequest, NextResponse } from 'next/server'
import { signToken } from '../../../../lib/admin-token'
import { getEventConfig } from '../../../../lib/event-registry'

function getBaseUrl(): string {
  if (process.env.NEXT_PUBLIC_APP_URL) return process.env.NEXT_PUBLIC_APP_URL
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`
  return 'http://localhost:3000'
}

export async function POST(req: NextRequest) {
  let body: {
    password?: string
    dateId?: string
    tierId?: string
    door?: boolean
    eventSlug?: string
    quantity?: number
  }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const { password, dateId, tierId, door, eventSlug, quantity } = body
  const event = getEventConfig(eventSlug)
  const expected = process.env.ADMIN_PASSWORD
  if (!expected || !password || password !== expected) {
    return NextResponse.json({ error: 'Invalid password' }, { status: 401 })
  }

  if (!process.env.ADMIN_LINK_SECRET) {
    return NextResponse.json(
      { error: 'ADMIN_LINK_SECRET not configured' },
      { status: 500 }
    )
  }

  const quantityValid = typeof quantity === 'number' && Number.isFinite(quantity)
  const clampedQuantity = quantityValid ? Math.min(4, Math.max(1, Math.round(quantity))) : undefined
  const quantityPayload = clampedQuantity && clampedQuantity !== 1 ? { quantity: clampedQuantity } : {}

  try {
    let token: string
    if (door) {
      token = signToken({ door: true, ...quantityPayload })
    } else if (dateId && event.dates.some((d) => d.id === dateId)) {
      const tierIdValid = !tierId || event.tiers.some((t) => t.id === tierId)
      token = signToken({
        dateId,
        ...(tierIdValid && tierId ? { tierId } : {}),
        ...quantityPayload,
      })
    } else {
      token = signToken({ open: true, ...quantityPayload })
    }

    const baseUrl = getBaseUrl()
    const url = `${baseUrl}${event.invitePath}?ticket=${encodeURIComponent(token)}`
    return NextResponse.json({ url })
  } catch (err) {
    console.error('Admin generate-link error:', err)
    return NextResponse.json(
      { error: 'Failed to generate link' },
      { status: 500 }
    )
  }
}
