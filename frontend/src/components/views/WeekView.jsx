import React from 'react'
import {
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isSameDay,
  isToday,
  setHours,
  startOfDay,
} from 'date-fns'
import EventItem from '../EventItem'
import './WeekView.css'

const WeekView = ({ currentDate, events, onCreateEvent, onEditEvent }) => {
  const weekStart = startOfWeek(currentDate, { weekStartsOn: 0 })
  const weekEnd = endOfWeek(currentDate, { weekStartsOn: 0 })
  const days = eachDayOfInterval({ start: weekStart, end: weekEnd })

  const hours = Array.from({ length: 24 }, (_, i) => i)
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const getEventsForDayAndHour = (day, hour) => {
    const hourStart = setHours(startOfDay(day), hour)
    const hourEnd = setHours(startOfDay(day), hour + 1)

    return events.filter((event) => {
      const eventStart = new Date(event.start_time)
      const eventEnd = new Date(event.end_time)
      
      // Check if event overlaps with this hour
      return eventStart < hourEnd && eventEnd > hourStart
    })
  }

  const handleCellClick = (day, hour) => {
    const clickedDate = setHours(startOfDay(day), hour)
    onCreateEvent(clickedDate)
  }

  return (
    <div className="week-view">
      <div className="week-grid">
        <div className="week-time-column">
          <div className="week-header-spacer"></div>
          {hours.map((hour) => (
            <div key={hour} className="week-hour-marker">
              {format(setHours(startOfDay(new Date()), hour), 'h a')}
            </div>
          ))}
        </div>
        {days.map((day, dayIdx) => {
          const isCurrentDay = isToday(day)
          return (
            <div key={dayIdx} className="week-day-column">
              <div className={`week-day-header ${isCurrentDay ? 'today' : ''}`}>
                <div className="week-day-name">{weekDays[day.getDay()]}</div>
                <div className={`week-day-number ${isCurrentDay ? 'today' : ''}`}>
                  {format(day, 'd')}
                </div>
              </div>
              <div className="week-hour-cells">
                {hours.map((hour) => {
                  const hourEvents = getEventsForDayAndHour(day, hour)
                  return (
                    <div
                      key={hour}
                      className="week-hour-cell"
                      onClick={() => handleCellClick(day, hour)}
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
          )
        })}
      </div>
    </div>
  )
}

export default WeekView

