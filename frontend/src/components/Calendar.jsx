import React from 'react'
import MonthView from './views/MonthView'
import WeekView from './views/WeekView'
import DayView from './views/DayView'
import { format } from 'date-fns'
import './Calendar.css'

const Calendar = ({ view, currentDate, events, onCreateEvent, onEditEvent }) => {
  const renderView = () => {
    switch (view) {
      case 'month':
        return (
          <MonthView
            currentDate={currentDate}
            events={events}
            onCreateEvent={onCreateEvent}
            onEditEvent={onEditEvent}
          />
        )
      case 'week':
        return (
          <WeekView
            currentDate={currentDate}
            events={events}
            onCreateEvent={onCreateEvent}
            onEditEvent={onEditEvent}
          />
        )
      case 'day':
        return (
          <DayView
            currentDate={currentDate}
            events={events}
            onCreateEvent={onCreateEvent}
            onEditEvent={onEditEvent}
          />
        )
      default:
        return null
    }
  }

  const getViewTitle = () => {
    if (view === 'month') {
      return format(currentDate, 'MMMM yyyy')
    } else if (view === 'week') {
      const startOfWeek = new Date(currentDate)
      startOfWeek.setDate(currentDate.getDate() - currentDate.getDay())
      const endOfWeek = new Date(startOfWeek)
      endOfWeek.setDate(startOfWeek.getDate() + 6)
      
      if (startOfWeek.getMonth() === endOfWeek.getMonth()) {
        return `${format(startOfWeek, 'MMM d')} - ${format(endOfWeek, 'd, yyyy')}`
      } else {
        return `${format(startOfWeek, 'MMM d')} - ${format(endOfWeek, 'MMM d, yyyy')}`
      }
    } else {
      return format(currentDate, 'EEEE, MMMM d, yyyy')
    }
  }

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <h2 className="calendar-title">{getViewTitle()}</h2>
      </div>
      <div className="calendar-view">
        {renderView()}
      </div>
    </div>
  )
}

export default Calendar

