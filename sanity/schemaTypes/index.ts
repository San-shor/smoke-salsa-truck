import { defineField, defineType } from 'sanity'

export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export const truckSettings = defineType({
  name: 'truckSettings',
  title: 'Today & website',
  type: 'document',
  groups: [
    { name: 'today', title: 'Today', default: true },
    { name: 'page', title: 'Website text' },
  ],
  fields: [
    defineField({
      name: 'status',
      title: 'Status right now',
      type: 'string',
      group: 'today',
      options: {
        list: [
          { title: '🟢 Open', value: 'open' },
          { title: '🟡 Opening soon', value: 'soon' },
          { title: '🔴 Sold out for today', value: 'soldout' },
          { title: '⚫ Closed today', value: 'closed' },
        ],
        layout: 'radio',
      },
      initialValue: 'open',
    }),
    defineField({ name: 'changeDate', title: 'One-day change: date', description: 'Only fill this if today is different from the weekly schedule. It is used on this date only.', type: 'date', group: 'today' }),
    defineField({ name: 'changePlace', title: 'One-day change: place', type: 'string', group: 'today' }),
    defineField({ name: 'changeAddress', title: 'One-day change: address', type: 'string', group: 'today' }),
    defineField({ name: 'changeHours', title: 'One-day change: hours', type: 'string', group: 'today' }),
    defineField({ name: 'todayNote', title: 'Note for today', description: 'Optional, e.g. "Parked next to the fountain"', type: 'string', group: 'today' }),
    defineField({ name: 'special', title: "Today's special", type: 'string', group: 'today' }),
    defineField({ name: 'announcement', title: 'Announcement bar', description: 'Leave empty to hide.', type: 'string', group: 'page' }),
    defineField({ name: 'heroTitle', title: 'Main title', type: 'string', group: 'page' }),
    defineField({ name: 'heroText', title: 'Text under the title', type: 'text', rows: 3, group: 'page' }),
    defineField({ name: 'heroImage', title: 'Big photo', type: 'image', options: { hotspot: true }, group: 'page' }),
    defineField({ name: 'aboutTitle', title: 'About title', type: 'string', group: 'page' }),
    defineField({ name: 'aboutText', title: 'About text', type: 'text', rows: 4, group: 'page' }),
    defineField({ name: 'aboutImage', title: 'About photo', type: 'image', options: { hotspot: true }, group: 'page' }),
    defineField({ name: 'cateringText', title: 'Catering text', type: 'string', group: 'page' }),
    defineField({ name: 'email', title: 'Email', type: 'string', group: 'page' }),
  ],
  preview: { prepare: () => ({ title: 'Today & website' }) },
})

export const truckStop = defineType({
  name: 'truckStop',
  title: 'Weekly spot',
  type: 'document',
  fields: [
    defineField({ name: 'day', title: 'Day', type: 'string', options: { list: DAYS }, validation: (r) => r.required() }),
    defineField({ name: 'place', title: 'Place', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'address', title: 'Address', type: 'string' }),
    defineField({ name: 'hours', title: 'Hours', type: 'string' }),
    defineField({ name: 'off', title: 'Day off', description: 'Turn on if the truck is not out this day.', type: 'boolean', initialValue: false }),
  ],
  orderings: [{ title: 'Day', name: 'day', by: [{ field: 'day', direction: 'asc' }] }],
  preview: {
    select: { day: 'day', place: 'place', hours: 'hours', off: 'off' },
    prepare: ({ day, place, hours, off }) => ({ title: `${day}: ${off ? 'Day off' : place}`, subtitle: off ? '' : hours }),
  },
})

export const truckMenuItem = defineType({
  name: 'truckMenuItem',
  title: 'Menu item',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'description', title: 'Short description', type: 'string' }),
    defineField({ name: 'price', title: 'Price ($)', type: 'number', validation: (r) => r.required().min(0) }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: { list: ['Tacos', 'Burgers', 'Wraps'], layout: 'radio', direction: 'horizontal' },
      initialValue: 'Tacos',
    }),
    defineField({ name: 'spicy', title: 'Spicy level (0–3)', type: 'number', options: { list: [0, 1, 2, 3], layout: 'radio', direction: 'horizontal' }, initialValue: 0 }),
    defineField({ name: 'available', title: 'Available today', description: 'Turn off to show "Sold out".', type: 'boolean', initialValue: true }),
    defineField({ name: 'image', title: 'Photo', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'order', title: 'Order on the page', type: 'number', initialValue: 10 }),
  ],
  orderings: [{ title: 'Page order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: {
    select: { title: 'name', price: 'price', media: 'image', available: 'available' },
    prepare: ({ title, price, media, available }) => ({
      title,
      subtitle: `$${Number(price ?? 0).toFixed(2)}${available === false ? ' · Sold out' : ''}`,
      media,
    }),
  },
})
