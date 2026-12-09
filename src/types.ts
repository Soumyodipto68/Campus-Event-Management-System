export type CampusEvent = {
  id: string
  title: string
  category: string
  date: string
  time: string
  location: string
  attendees: number
  capacity: number
  description: string
  image: string
  host: string
}

export type EventRegistration = {
  id: string
  eventId: string
  userId: string
  studentName: string
  email: string
  year: string
  registeredAt: string
}
