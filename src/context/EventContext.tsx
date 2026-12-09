import {
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { initialEvents } from '../data'
import type { CampusEvent, EventRegistration } from '../types'
import { EventContext } from './EventContextState'

const EVENTS_KEY = 'campus-events'
const REGISTRATIONS_KEY = 'campus-registrations'

function readStorage<T>(key: string, fallback: T): T {
  try {
    const stored = window.localStorage.getItem(key)
    return stored ? (JSON.parse(stored) as T) : fallback
  } catch (error) {
    console.error(`Unable to read ${key} from local storage.`, error)
    return fallback
  }
}

export function EventProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<CampusEvent[]>(() =>
    readStorage(EVENTS_KEY, initialEvents),
  )
  const [registrations, setRegistrations] = useState<EventRegistration[]>(() =>
    readStorage(REGISTRATIONS_KEY, []),
  )

  useEffect(() => {
    try {
      window.localStorage.setItem(EVENTS_KEY, JSON.stringify(events))
    } catch (error) {
      console.error('Unable to save events to local storage.', error)
    }
  }, [events])

  useEffect(() => {
    try {
      window.localStorage.setItem(
        REGISTRATIONS_KEY,
        JSON.stringify(registrations),
      )
    } catch (error) {
      console.error('Unable to save registrations to local storage.', error)
    }
  }, [registrations])

  function addEvent(event: Omit<CampusEvent, 'id' | 'attendees'>) {
    setEvents((current) => [
      { ...event, id: crypto.randomUUID(), attendees: 0 },
      ...current,
    ])
  }

  function updateEvent(updatedEvent: CampusEvent) {
    setEvents((current) =>
      current.map((event) =>
        event.id === updatedEvent.id ? updatedEvent : event,
      ),
    )
  }

  function deleteEvent(eventId: string) {
    setEvents((current) => current.filter((event) => event.id !== eventId))
    setRegistrations((current) =>
      current.filter((registration) => registration.eventId !== eventId),
    )
  }

  function registerForEvent(
    eventId: string,
    userId: string,
    studentName: string,
    email: string,
    year: string,
  ) {
    const event = events.find((item) => item.id === eventId)
    if (
      !event ||
      event.attendees >= event.capacity ||
      registrations.some(
        (registration) =>
          registration.eventId === eventId && registration.userId === userId,
      )
    ) {
      return false
    }

    setRegistrations((current) => [
      {
        id: crypto.randomUUID(),
        eventId,
        userId,
        studentName,
        email,
        year,
        registeredAt: new Date().toISOString(),
      },
      ...current,
    ])
    setEvents((current) =>
      current.map((item) =>
        item.id === eventId ? { ...item, attendees: item.attendees + 1 } : item,
      ),
    )
    return true
  }

  function cancelRegistration(registrationId: string) {
    const registration = registrations.find((item) => item.id === registrationId)
    if (!registration) return

    setRegistrations((current) =>
      current.filter((item) => item.id !== registrationId),
    )
    setEvents((current) =>
      current.map((event) =>
        event.id === registration.eventId
          ? { ...event, attendees: Math.max(0, event.attendees - 1) }
          : event,
      ),
    )
  }

  return (
    <EventContext.Provider
      value={{
        events,
        registrations,
        addEvent,
        updateEvent,
        deleteEvent,
        registerForEvent,
        cancelRegistration,
      }}
    >
      {children}
    </EventContext.Provider>
  )
}

