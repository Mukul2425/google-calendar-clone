import React from 'react'
import {
  format,
  isSameDay,
  isToday,
  setHours,
  startOfDay,
} from 'date-fns'
import EventItem from '../EventItem'
import './DayView.css'

const DayView = ({ currentDate, events, onCreateEvent, onEditEvent }) => {
  const hours = Array.from({ length: 24 }, (_, i) => i)
  const isCurrentDay = isToday(currentDate)

  const getEventsForHour = (hour) => {
    const hourStart = setHours(startOfDay(currentDate), hour)
    const hourEnd = setHours(startOfDay(currentDate), hour + 1)

    return events.filter((event) => {
      const eventStart = new Date(event.start_time)
      const eventEnd = new Date(event.end_time)
      
      // Check if event overlaps with this hour
      return eventStart < hourEnd && eventEnd > hourStart
    })
  }

  const handleCellClick = (hour) => {
    const clickedDate = setHours(startOfDay(currentDate), hour)
    onCreateEvent(clickedDate)
  }

  return (
    <div className="day-view">
      <div className="day-grid">
        <div className="day-time-column">
          <div className="day-header-spacer"></div>
          {hours.map((hour) => (
            <div key={hour} className="day-hour-marker">
              {format(setHours(startOfDay(new Date()), hour), 'h a')}
            </div>
          ))}
        </div>
        <div className={`day-main-column ${isCurrentDay ? 'today' : ''}`}>
          <div className="day-header">
            <div className="day-header-content">
              <div className="day-name">{format(currentDate, 'EEEE')}</div>
              <div className={`day-number ${isCurrentDay ? 'today' : ''}`}>
                {format(currentDate, 'd')}
              </div>
            </div>
          </div>
          <div className="day-hour-cells">
            {hours.map((hour) => {
              const hourEvents = getEventsForHour(hour)
              return (
                <div
                  key={hour}
                  className="day-hour-cell"
                  onClick={() => handleCellClick(hour)}
                >
                  {hourEvents.map((event) => (
                    <EventItem
                      key={event.id}
                      event={event}
                      compact={true}
                      onClick={(e) => {
                        e.stopPropagation()
                        onEditEvent(event)
                      }}
                    />
                  ))}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default DayView

