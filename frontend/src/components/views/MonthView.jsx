import React from 'react'
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isSameMonth,
  isSameDay,
  isToday,
} from 'date-fns'
import EventItem from '../EventItem'
import './MonthView.css'

const MonthView = ({ currentDate, events, onCreateEvent, onEditEvent }) => {
  const monthStart = startOfMonth(currentDate)
  const monthEnd = endOfMonth(currentDate)
  const calendarStart = startOfWeek(monthStart)
  const calendarEnd = endOfWeek(monthEnd)

  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd })
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const getEventsForDay = (day) => {
    const dayStart = new Date(day)
    dayStart.setHours(0, 0, 0, 0)
    const dayEnd = new Date(day)
    dayEnd.setHours(23, 59, 59, 999)
    
    return events.filter((event) => {
      const eventStart = new Date(event.start_time)
      const eventEnd = new Date(event.end_time)
      
      // Check if event overlaps with the day
      return eventStart <= dayEnd && eventEnd >= dayStart
    })
  }

  return (
    <div className="month-view">
      <div className="month-grid">
        <div className="month-header">
          {weekDays.map((day) => (
            <div key={day} className="month-header-cell">
              {day}
            </div>
          ))}
        </div>
        <div className="month-days">
          {days.map((day, idx) => {
            const dayEvents = getEventsForDay(day)
            const isCurrentMonth = isSameMonth(day, currentDate)
            const isCurrentDay = isToday(day)

            return (
              <div
                key={idx}
                className={`month-day ${!isCurrentMonth ? 'other-month' : ''} ${
                  isCurrentDay ? 'today' : ''
                }`}
                onClick={() => onCreateEvent(day)}
              >
                <div className="day-number">{format(day, 'd')}</div>
                <div className="day-events">
                  {dayEvents.slice(0, 3).map((event) => (
                    <EventItem
                      key={event.id}
                      event={event}
                      onClick={(e) => {
                        e.stopPropagation()
                        onEditEvent(event)
                      }}
                    />
                  ))}
                  {dayEvents.length > 3 && (
                    <div className="more-events">+{dayEvents.length - 3} more</div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default MonthView

