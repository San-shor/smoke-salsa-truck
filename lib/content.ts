import { createClient } from 'next-sanity'
import { createImageUrlBuilder } from '@sanity/image-url'
import { projectId, dataset, apiVersion } from '@/sanity/env'
import { fallbackSettings, fallbackStops, fallbackMenu } from './fallback'

export type Settings = {
  status: 'open' | 'soon' | 'soldout' | 'closed'
  changeDate?: string
  changePlace?: string
  changeAddress?: string
  changeHours?: string
  todayNote?: string
  special?: string
  announcement?: string
  heroTitle: string
  heroText?: string
  heroImage: string
  aboutTitle?: string
  aboutText?: string
  aboutImage: string
  cateringText?: string
  email?: string
}
export type Stop = { _id: string; day: string; place: string; address?: string; hours?: string; off: boolean }
export type MenuItem = {
  _id: string
  name: string
  description?: string
  price: number
  category: string
  spicy: number
  available: boolean
  image: string
}

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const client = projectId ? createClient({ projectId, dataset, apiVersion, useCdn: false }) : null
const builder = projectId ? createImageUrlBuilder({ projectId, dataset }) : null

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function img(source: any, w: number, fallback: string) {
  if (!source?.asset || !builder) return fallback
  return builder.image(source).width(w).auto('format').quality(80).url()
}

export async function getContent(): Promise<{ settings: Settings; stops: Stop[]; menu: MenuItem[] }> {
  if (!client) return { settings: fallbackSettings, stops: fallbackStops, menu: fallbackMenu }

  const data = await client.fetch(
    `{
      "settings": *[_id == "truckSettings"][0],
      "stops": *[_type == "truckStop"],
      "menu": *[_type == "truckMenuItem"] | order(order asc, name asc)
    }`,
    {},
    { cache: 'no-store' },
  )

  const s = data.settings ?? {}
  const settings: Settings = {
    ...fallbackSettings,
    ...Object.fromEntries(Object.entries(s).filter(([, v]) => typeof v === 'string')),
    announcement: s.announcement ?? '',
    todayNote: s.todayNote ?? '',
    special: s.special ?? '',
    heroImage: img(s.heroImage, 1600, fallbackSettings.heroImage),
    aboutImage: img(s.aboutImage, 1000, fallbackSettings.aboutImage),
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const stops: Stop[] = (data.stops ?? []).map((x: any) => ({
    _id: x._id,
    day: x.day,
    place: x.place ?? '',
    address: x.address,
    hours: x.hours,
    off: x.off === true,
  }))
  stops.sort((a, b) => DAYS.indexOf(a.day) - DAYS.indexOf(b.day))

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const menu: MenuItem[] = (data.menu ?? []).map((m: any) => ({
    _id: m._id,
    name: m.name ?? 'Untitled',
    description: m.description,
    price: Number(m.price ?? 0),
    category: m.category ?? 'Tacos',
    spicy: Number(m.spicy ?? 0),
    available: m.available !== false,
    image: img(m.image, 700, '/img/taco1.jpg'),
  }))

  return { settings, stops, menu }
}
