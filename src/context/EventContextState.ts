import { createContext } from 'react'
import type { CampusEvent, EventRegistration } from '../types'

export type EventContextValue = {
  events: CampusEvent[]
  registrations: EventRegistration[]
  addEvent: (event: Omit<CampusEvent, 'id' | 'attendees'>) => void
  updateEvent: (event: CampusEvent) => void
  deleteEvent: (eventId: string) => void
  registerForEvent: (
    eventId: string,
    userId: string,
    studentName: string,
    email: string,
    year: string,
  ) => boolean
  cancelRegistration: (registrationId: string) => void
}

export const EventContext = createContext<EventContextValue | null>(null)
