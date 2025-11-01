import React, { useState, useEffect } from 'react'
import { format } from 'date-fns'
import { X } from 'lucide-react'
import './EventModal.css'

const EVENT_COLORS = [
  { name: 'Lavender', value: '#a4bdfc' },
  { name: 'Sage', value: '#7ae7bf' },
  { name: 'Grape', value: '#dbadff' },
  { name: 'Flamingo', value: '#ff887c' },
  { name: 'Banana', value: '#fbd75b' },
  { name: 'Tangerine', value: '#ffb878' },
  { name: 'Peacock', value: '#46d6db' },
  { name: 'Graphite', value: '#e1e1e1' },
  { name: 'Blueberry', value: '#5484ed' },
  { name: 'Basil', value: '#51b749' },
  { name: 'Tomato', value: '#dc2127' },
]

const RECURRENCE_OPTIONS = [
  { value: 'none', label: 'Does not repeat' },
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'yearly', label: 'Yearly' },
]

const EventModal = ({ event, initialDate, onSave, onDelete, onClose }) => {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [location, setLocation] = useState('')
  const [startDate, setStartDate] = useState('')
  const [startTime, setStartTime] = useState('09:00')
  const [endDate, setEndDate] = useState('')
  const [endTime, setEndTime] = useState('10:00')
  const [allDay, setAllDay] = useState(false)
  const [color, setColor] = useState('#4285f4')
  const [recurrenceType, setRecurrenceType] = useState('none')
  const [recurrenceEndDate, setRecurrenceEndDate] = useState('')
  const [recurrenceCount, setRecurrenceCount] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (event) {
      const start = new Date(event.start_time)
      const end = new Date(event.end_time)
      
      setTitle(event.title || '')
      setDescription(event.description || '')
      setLocation(event.location || '')
      setStartDate(format(start, 'yyyy-MM-dd'))
      setStartTime(format(start, 'HH:mm'))
      setEndDate(format(end, 'yyyy-MM-dd'))
      setEndTime(format(end, 'HH:mm'))
      setAllDay(event.all_day || false)
      setColor(event.color || '#4285f4')
      setRecurrenceType(event.recurrence_type || 'none')
      setRecurrenceEndDate(event.recurrence_end_date ? format(new Date(event.recurrence_end_date), 'yyyy-MM-dd') : '')
      setRecurrenceCount(event.recurrence_count || '')
    } else if (initialDate) {
      const date = new Date(initialDate)
      const nextHour = new Date(date)
      nextHour.setHours(date.getHours() + 1)
      
      setStartDate(format(date, 'yyyy-MM-dd'))
      setStartTime(format(date, 'HH:mm'))
      setEndDate(format(nextHour, 'yyyy-MM-dd'))
      setEndTime(format(nextHour, 'HH:mm'))
    }
  }, [event, initialDate])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSaving(true)

    try {
      const startDateTime = allDay
        ? `${startDate}T00:00:00Z`
        : `${startDate}T${startTime}:00Z`
      
      const endDateTime = allDay
        ? `${endDate}T23:59:59Z`
        : `${endDate}T${endTime}:00Z`

      const eventData = {
        title,
        description,
        location,
        start_time: startDateTime,
        end_time: endDateTime,
        all_day: allDay,
        color,
        recurrence_type: recurrenceType,
        recurrence_end_date: recurrenceEndDate || null,
        recurrence_count: recurrenceCount || null,
      }

      await onSave(eventData)
    } catch (error) {
      console.error('Error saving event:', error)
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async () => {
    if (event && window.confirm('Are you sure you want to delete this event?')) {
      await onDelete(event.id)
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
          {event && (
            <button className="modal-delete-btn" onClick={handleDelete}>
              Delete
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <input
              type="text"
              className="event-title-input"
              placeholder="Add title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <div className="datetime-row">
              <input
                type="date"
                className="date-input"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                required
              />
              {!allDay && (
                <input
                  type="time"
                  className="time-input"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  required
                />
              )}
              <span className="datetime-separator">-</span>
              <input
                type="date"
                className="date-input"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                required
              />
              {!allDay && (
                <input
                  type="time"
                  className="time-input"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  required
                />
              )}
            </div>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={allDay}
                onChange={(e) => setAllDay(e.target.checked)}
              />
              <span>All day</span>
            </label>
          </div>

          <div className="form-group">
            <input
              type="text"
              className="event-input"
              placeholder="Add location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          <div className="form-group">
            <textarea
              className="event-textarea"
              placeholder="Add description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Color</label>
            <div className="color-picker">
              {EVENT_COLORS.map((colorOption) => (
                <button
                  key={colorOption.value}
                  type="button"
                  className={`color-option ${color === colorOption.value ? 'selected' : ''}`}
                  style={{ backgroundColor: colorOption.value }}
                  onClick={() => setColor(colorOption.value)}
                  title={colorOption.name}
                />
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Repeat</label>
            <select
              className="recurrence-select"
              value={recurrenceType}
              onChange={(e) => setRecurrenceType(e.target.value)}
            >
              {RECURRENCE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {recurrenceType !== 'none' && (
              <div className="recurrence-options">
                <input
                  type="date"
                  className="date-input"
                  placeholder="End date (optional)"
                  value={recurrenceEndDate}
                  onChange={(e) => setRecurrenceEndDate(e.target.value)}
                />
              </div>
            )}
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="cancel-btn"
              onClick={onClose}
              disabled={isSaving}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="save-btn"
              disabled={isSaving || !title.trim()}
            >
              {isSaving ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EventModal

