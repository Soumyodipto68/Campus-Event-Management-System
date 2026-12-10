import { useState, type FormEvent } from "react";
import type { CampusEvent } from "../types";
import { Icon } from "../components/Icon";
import { useEvents } from "../context/useEvents";
import { formatDate } from "../utils/date";

type EventFormData = Omit<CampusEvent, "id" | "attendees">;

const emptyForm: EventFormData = {
  title: "",
  category: "Arts & Culture",
  date: "",
  time: "",
  location: "",
  capacity: 100,
  description: "",
  image:
    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85",
  host: "",
};
const minimumEventDate = new Date().toISOString().slice(0, 10);

export default function AdminPage() {
  const { events, addEvent, updateEvent, deleteEvent } = useEvents();
  const [editingEvent, setEditingEvent] = useState<CampusEvent | null>(null);
  const [form, setForm] = useState<EventFormData>(emptyForm);
  const [formOpen, setFormOpen] = useState(false);
  const [notice, setNotice] = useState("");

  function openCreateForm() {
    setEditingEvent(null);
    setForm({ ...emptyForm });
    setFormOpen(true);
  }

  function openEditForm(event: CampusEvent) {
    setEditingEvent(event);
    setForm({
      title: event.title,
      category: event.category,
      date: event.date,
      time: event.time,
      location: event.location,
      capacity: event.capacity,
      description: event.description,
      image: event.image,
      host: event.host,
    });
    setFormOpen(true);
  }

  function handleSubmit(submitEvent: FormEvent<HTMLFormElement>) {
    submitEvent.preventDefault();
    if (editingEvent) {
      updateEvent({
        ...form,
        id: editingEvent.id,
        attendees: editingEvent.attendees,
      });
      setNotice("Event details updated.");
    } else {
      addEvent(form);
      setNotice("Your event is live.");
    }
    setFormOpen(false);
  }

  function removeEvent(event: CampusEvent) {
    if (
      window.confirm(
        `Delete "${event.title}"? Existing registrations will also be removed.`,
      )
    ) {
      deleteEvent(event.id);
      setNotice("Event deleted.");
    }
  }

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div className="page-intro">
          <div className="eyebrow">
            <span className="eyebrow-dot" /> EVENT OPERATIONS
          </div>
          <h1>Manage events</h1>
          <p>Create, update, and organize what’s happening on campus.</p>
        </div>
        <button
          type="button"
          className="button button-dark"
          onClick={openCreateForm}
        >
          <Icon name="plus" size={18} /> Create event
        </button>
      </div>
      {notice && (
        <div className="admin-notice" role="status">
          <Icon name="check" size={16} />
          {notice}
          <button
            type="button"
            onClick={() => setNotice("")}
            aria-label="Dismiss"
          >
            <Icon name="close" size={15} />
          </button>
        </div>
      )}
      <div className="admin-metrics">
        <div>
          <span className="admin-metric-icon violet">
            <Icon name="calendar" size={18} />
          </span>
          <div>
            <strong>{events.length}</strong>
            <span>Total events</span>
          </div>
        </div>
        <div>
          <span className="admin-metric-icon green">
            <Icon name="users" size={18} />
          </span>
          <div>
            <strong>
              {events.reduce((sum, event) => sum + event.attendees, 0)}
            </strong>
            <span>Registrations</span>
          </div>
        </div>
        <div>
          <span className="admin-metric-icon orange">
            <Icon name="ticket" size={18} />
          </span>
          <div>
            <strong>
              {
                events.filter((event) => event.attendees >= event.capacity)
                  .length
              }
            </strong>
            <span>At capacity</span>
          </div>
        </div>
      </div>
      <section className="admin-table-card">
        <div className="admin-table-heading">
          <div>
            <h2>All events</h2>
            <span>Manage your campus calendar</span>
          </div>
          <span className="table-count">{events.length} total</span>
        </div>
        {events.length ? (
          <div className="table-scroll">
            <table className="events-table">
              <thead>
                <tr>
                  <th>EVENT</th>
                  <th>DATE</th>
                  <th>ATTENDEES</th>
                  <th>STATUS</th>
                  <th>
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {[...events]
                  .sort((a, b) => a.date.localeCompare(b.date))
                  .map((event) => (
                    <tr key={event.id}>
                      <td>
                        <div className="table-event">
                          <span
                            className="table-event-image"
                            style={{ backgroundImage: `url("${event.image}")` }}
                          />
                          <span>
                            <strong>{event.title}</strong>
                            <small>
                              {event.category} · {event.location}
                            </small>
                          </span>
                        </div>
                      </td>
                      <td>
                        <span className="table-date">
                          {formatDate(event.date)}
                        </span>
                        <small className="table-time">{event.time}</small>
                      </td>
                      <td>
                        <div className="attendees-cell">
                          <span>
                            {event.attendees} / {event.capacity}
                          </span>
                          <div className="mini-track">
                            <i
                              style={{
                                width: `${Math.min(100, (event.attendees / event.capacity) * 100)}%`,
                              }}
                            />
                          </div>
                        </div>
                      </td>
                      <td>
                        <span
                          className={`status-pill${event.attendees >= event.capacity ? " status-full" : ""}`}
                        >
                          <i />
                          {event.attendees >= event.capacity
                            ? "Full"
                            : "Published"}
                        </span>
                      </td>
                      <td>
                        <div className="table-actions">
                          <button
                            type="button"
                            className="table-action"
                            onClick={() => openEditForm(event)}
                            aria-label={`Edit ${event.title}`}
                          >
                            <Icon name="edit" size={16} />
                          </button>
                          <button
                            type="button"
                            className="table-action delete-action"
                            onClick={() => removeEvent(event)}
                            aria-label={`Delete ${event.title}`}
                          >
                            <Icon name="trash" size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state admin-empty">
            <h3>No events to manage yet</h3>
            <p>Create an event to get started.</p>
            <button className="button button-dark" onClick={openCreateForm}>
              <Icon name="plus" size={17} /> Create event
            </button>
          </div>
        )}
      </section>

      {formOpen && (
        <div
          className="modal-backdrop"
          onMouseDown={(mouseEvent) => {
            if (mouseEvent.target === mouseEvent.currentTarget)
              setFormOpen(false);
          }}
        >
          <section
            className="event-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="event-modal-title"
          >
            <div className="modal-heading">
              <div>
                <div className="eyebrow">
                  {editingEvent ? "MAKE IT JUST RIGHT" : "GROW CAMPUS LIFE"}
                </div>
                <h2 id="event-modal-title">
                  {editingEvent ? "Edit event" : "Create an event"}
                </h2>
              </div>
              <button
                className="icon-button"
                type="button"
                onClick={() => setFormOpen(false)}
                aria-label="Close dialog"
              >
                <Icon name="close" />
              </button>
            </div>
            <form className="event-form" onSubmit={handleSubmit}>
              <label>
                Event name
                <input
                  required
                  maxLength={90}
                  value={form.title}
                  onChange={(event) =>
                    setForm({ ...form, title: event.target.value })
                  }
                  placeholder="e.g. Spring Arts Night"
                />
              </label>
              <div className="form-two-col">
                <label>
                  Category
                  <select
                    value={form.category}
                    onChange={(event) =>
                      setForm({ ...form, category: event.target.value })
                    }
                  >
                    {[
                      "Arts & Culture",
                      "Career",
                      "Sports",
                      "Wellness",
                      "Workshop",
                      "Community",
                    ].map((category) => (
                      <option key={category}>{category}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Host / organizer
                  <input
                    required
                    value={form.host}
                    onChange={(event) =>
                      setForm({ ...form, host: event.target.value })
                    }
                    placeholder="Student Union"
                  />
                </label>
              </div>
              <div className="form-two-col">
                <label>
                  Date
                  <input
                    required
                    type="date"
                    min={minimumEventDate}
                    value={form.date}
                    onChange={(event) =>
                      setForm({ ...form, date: event.target.value })
                    }
                  />
                </label>
                <label>
                  Start time
                  <input
                    required
                    type="time"
                    value={form.time}
                    onChange={(event) =>
                      setForm({ ...form, time: event.target.value })
                    }
                  />
                </label>
              </div>
              <div className="form-two-col">
                <label>
                  Location
                  <input
                    required
                    value={form.location}
                    onChange={(event) =>
                      setForm({ ...form, location: event.target.value })
                    }
                    placeholder="Main Quad"
                  />
                </label>
                <label>
                  Capacity
                  <input
                    required
                    type="number"
                    min={Math.max(1, editingEvent?.attendees ?? 1)}
                    value={form.capacity}
                    onChange={(event) =>
                      setForm({ ...form, capacity: Number(event.target.value) })
                    }
                  />
                </label>
              </div>
              <label>
                About this event
                <textarea
                  required
                  rows={3}
                  maxLength={500}
                  value={form.description}
                  onChange={(event) =>
                    setForm({ ...form, description: event.target.value })
                  }
                  placeholder="Tell students what to expect..."
                />
              </label>
              <label>
                Cover image URL
                <input
                  type="url"
                  required
                  value={form.image}
                  onChange={(event) =>
                    setForm({ ...form, image: event.target.value })
                  }
                  placeholder="https://..."
                />
              </label>
              <div className="modal-actions">
                <button
                  type="button"
                  className="button button-outline"
                  onClick={() => setFormOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="button button-dark">
                  {editingEvent ? "Save changes" : "Publish event"}{" "}
                  <Icon name="arrow" size={15} />
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
