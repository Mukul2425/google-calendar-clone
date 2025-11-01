import React from 'react'
import { format } from 'date-fns'
import './EventItem.css'

const EventItem = ({ event, compact = false, onClick }) => {
  const startTime = new Date(event.start_time)
  const endTime = new Date(event.end_time)

  const getTimeString = () => {
    if (event.all_day) {
      return 'All day'
    }
    return `${format(startTime, 'h:mm a')} - ${format(endTime, 'h:mm a')}`
  }

  return (
    <div
      className={`event-item ${compact ? 'compact' : ''}`}
      style={{ borderLeftColor: event.color }}
      onClick={onClick}
    >
      <div className="event-content">
        {!compact && (
          <div className="event-time">{getTimeString()}</div>
        )}
        <div className="event-title">{event.title}</div>
        {compact && !event.all_day && (
          <div className="event-time-compact">{format(startTime, 'h:mm a')}</div>
        )}
      </div>
    </div>
  )
}

export default EventItem

