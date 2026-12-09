import { Link, useParams } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'
import { Icon } from '../components/Icon'
import { useEvents } from '../context/useEvents'

export default function EventDetailPage() {
  const { eventId } = useParams()
  const { user } = useAuth()
  const { events, registrations } = useEvents()
  const event = events.find((item) => item.id === eventId)
  const registered = registrations.some(
    (registration) =>
      registration.eventId === eventId && registration.userId === user?.id,
  )

  if (!event) {
    return <div className="empty-state detail-not-found"><Icon name="calendar" size={25} /><h2>Event not found</h2><p>This event may have been removed or the link is incorrect.</p><Link className="button button-dark" to="/events">Browse events</Link></div>
  }

  const spotsLeft = Math.max(0, event.capacity - event.attendees)
  const full = spotsLeft === 0

  return (
    <div className="detail-page">
      <Link to="/events" className="back-link"><span>←</span> Back to all events</Link>
      <div className="detail-cover" style={{ backgroundImage: `linear-gradient(0deg, rgba(13, 30, 26, .62), transparent 67%), url("${event.image}")` }}>
        <span className="category-pill">{event.category}</span>
        <span className="detail-cover-title">{event.title}</span>
      </div>
      <div className="detail-layout">
        <div className="detail-main">
          <div className="detail-title-row"><div><div className="eyebrow">CAMPUS EVENT</div><h1>{event.title}</h1></div><span className="host-avatar">{event.host.slice(0, 1)}</span></div>
          <p className="detail-host">Hosted by <strong>{event.host}</strong></p>
          <div className="detail-description"><h2>About this event</h2><p>{event.description}</p></div>
          <div className="detail-info-grid">
            <div className="detail-info"><span className="detail-info-icon"><Icon name="calendar" /></span><div><small>DATE & TIME</small><strong>{new Date(`${event.date}T12:00:00`).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</strong><span>{event.time}</span></div></div>
            <div className="detail-info"><span className="detail-info-icon"><Icon name="pin" /></span><div><small>LOCATION</small><strong>{event.location}</strong><span>On campus</span></div></div>
          </div>
        </div>
        <aside className="registration-card">
          <div className="registration-card-heading"><div><div className="eyebrow">SAVE YOUR SPOT</div><h2>Join the event</h2></div><span className="registration-ticket"><Icon name="ticket" size={19} /></span></div>
          <div className="availability-row"><span><Icon name="users" size={16} /> {event.attendees} students going</span><strong>{full ? 'Full' : `${spotsLeft} spots left`}</strong></div>
          <div className="capacity-track"><span style={{ width: `${Math.min(100, (event.attendees / event.capacity) * 100)}%` }} /></div>
          {registered ? <div className="already-registered"><Icon name="check" size={17} /> You’re on the list!</div> : full ? <button className="button button-dark full-width" disabled>Event is full</button> : <Link className="button button-dark full-width" to={`/register/${event.id}`}>Register for free <Icon name="arrow" size={16} /></Link>}
          <p className="registration-note"><Icon name="check" size={14} /> Free to attend · Cancel anytime</p>
        </aside>
      </div>
    </div>
  )
}
