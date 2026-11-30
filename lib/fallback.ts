import type { Settings, Stop, MenuItem } from './content'

// Sample content (also used to seed Sanity, and as defaults for empty fields)
export const fallbackSettings: Settings = {
  status: 'open',
  todayNote: 'Look for the red truck with the yellow awning',
  special: 'Smoked brisket tacos · only 40 made today',
  announcement: 'New: Friday night tacos at the Harbor Market, 6 – 10 PM',
  heroTitle: 'Smoked low and slow. Served from a truck.',
  heroText: 'Wood-smoked tacos and smash burgers, cooked fresh on our grill. We move around the city all week. Check below to find us today.',
  heroImage: '/img/flames.jpg',
  aboutTitle: 'Two friends, one old truck, a lot of smoke.',
  aboutText:
    'We bought a tired delivery truck in 2021 and turned it into a kitchen on wheels. Every morning we smoke our meat for six hours and make salsa from scratch. When it is gone, it is gone.',
  aboutImage: '/img/window.jpg',
  cateringText: 'We bring the truck to weddings, office lunches and parties. 50 to 500 guests.',
  email: 'hello@smokeandsalsa.example',
}

export const fallbackStops: Stop[] = [
  { _id: 'mon', day: 'Monday', place: 'Downtown Plaza', address: '5th Ave & Pine St', hours: '11 AM – 2 PM', off: false },
  { _id: 'tue', day: 'Tuesday', place: 'Tech Park Plaza', address: '50 Innovation Way', hours: '11 AM – 2 PM', off: false },
  { _id: 'wed', day: 'Wednesday', place: 'City Hall Square', address: 'Main St & 3rd Ave', hours: '11 AM – 2:30 PM', off: false },
  { _id: 'thu', day: 'Thursday', place: 'University Campus', address: 'Library lawn, east side', hours: '12 – 4 PM', off: false },
  { _id: 'fri', day: 'Friday', place: 'Harbor Market', address: 'Pier 7', hours: '6 – 10 PM', off: false },
  { _id: 'sat', day: 'Saturday', place: 'Riverside Park', address: 'North gate · 1200 River Rd', hours: '11 AM – 3 PM', off: false },
  { _id: 'sun', day: 'Sunday', place: '', address: '', hours: '', off: true },
]

export const fallbackMenu: MenuItem[] = [
  { _id: '1', name: 'Brisket Tacos', description: '6-hour smoked brisket, pickled onion, salsa roja', price: 12, category: 'Tacos', spicy: 1, available: true, image: '/img/taco3.jpg' },
  { _id: '2', name: 'Chipotle Chicken Tacos', description: 'Charred corn, black beans, chipotle crema', price: 11, category: 'Tacos', spicy: 2, available: true, image: '/img/taco2.jpg' },
  { _id: '3', name: 'Street Corn Tacos', description: 'Grilled corn, cotija, lime, cilantro', price: 10, category: 'Tacos', spicy: 0, available: true, image: '/img/taco1.jpg' },
  { _id: '4', name: 'Carnitas Plate', description: 'Two tacos, slow pork, salsa verde', price: 13, category: 'Tacos', spicy: 1, available: true, image: '/img/taco4.jpg' },
  { _id: '5', name: 'Double Smash Burger', description: 'Two patties, cheddar, house pickles', price: 14, category: 'Burgers', spicy: 0, available: true, image: '/img/burger1.jpg' },
  { _id: '6', name: 'Jalapeño Smokehouse', description: 'Smoked jalapeño, bacon, pepper jack', price: 15, category: 'Burgers', spicy: 3, available: true, image: '/img/burger2.jpg' },
  { _id: '7', name: 'Classic Cheeseburger', description: 'Single patty, American cheese, lettuce', price: 11, category: 'Burgers', spicy: 0, available: true, image: '/img/burger3.jpg' },
  { _id: '8', name: 'Grilled Flatbread Wrap', description: 'Chicken, peppers, garlic sauce', price: 12, category: 'Wraps', spicy: 1, available: true, image: '/img/wrap1.jpg' },
]
