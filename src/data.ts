import type { CampusEvent } from './types'

export const initialEvents: CampusEvent[] = [
  {
    id: 'winter-lights',
    title: 'Winter Lights Festival',
    category: 'Arts & Culture',
    date: '2026-12-16',
    time: '5:30 PM',
    location: 'Main Quad',
    attendees: 186,
    capacity: 250,
    description:
      'Celebrate the season with an evening of live music, student art, warm drinks, and a campus-wide light display. Bring a friend and explore installations created by the campus arts community.',
    image:
      'https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=1200&q=85',
    host: 'Campus Arts Council',
  },
  {
    id: 'startup-showcase',
    title: 'Student Startup Showcase',
    category: 'Career',
    date: '2026-12-19',
    time: '2:00 PM',
    location: 'Innovation Hub',
    attendees: 94,
    capacity: 160,
    description:
      'Meet the student founders building what comes next. Explore live demos, hear short pitches, and connect with mentors, alumni, and fellow makers.',
    image:
      'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85',
    host: 'Entrepreneurship Society',
  },
  {
    id: 'open-mic',
    title: 'Open Mic Under the Stars',
    category: 'Arts & Culture',
    date: '2027-01-08',
    time: '7:00 PM',
    location: 'The Courtyard',
    attendees: 58,
    capacity: 100,
    description:
      'An easygoing night of poetry, acoustic sets, comedy, and good company. Sign up for a spot or just come along to support your campus performers.',
    image:
      'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=85',
    host: 'Student Union',
  },
  {
    id: 'wellness-walk',
    title: 'Sunrise Wellness Walk',
    category: 'Wellness',
    date: '2027-01-12',
    time: '7:30 AM',
    location: 'East Gate',
    attendees: 42,
    capacity: 80,
    description:
      'Start the day with a relaxed guided walk around campus. Take a screen break, meet new people, and finish with coffee and a light breakfast.',
    image:
      'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=85',
    host: 'Campus Wellness',
  },
  {
    id: 'design-jam',
    title: '24-Hour Design Jam',
    category: 'Workshop',
    date: '2027-01-17',
    time: '10:00 AM',
    location: 'Design Lab, Room 204',
    attendees: 71,
    capacity: 120,
    description:
      'Team up with students across disciplines to turn a big idea into a prototype. All skill levels are welcome; we will provide the tools, snacks, and helpful mentors.',
    image:
      'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1200&q=85',
    host: 'Design Society',
  },
  {
    id: 'basketball-night',
    title: 'Falcons Basketball Night',
    category: 'Sports',
    date: '2027-01-22',
    time: '6:00 PM',
    location: 'Falcon Arena',
    attendees: 212,
    capacity: 400,
    description:
      'Pack the stands and cheer on the Falcons. Your student registration includes entry to the game and a seat in the student section.',
    image:
      'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=85',
    host: 'Falcons Athletics',
  },
]
