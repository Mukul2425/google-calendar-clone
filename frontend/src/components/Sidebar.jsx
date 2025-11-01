import React from 'react'
import { format } from 'date-fns'
import { Calendar, Plus, ChevronLeft, ChevronRight } from 'lucide-react'
import './Sidebar.css'

const Sidebar = ({ view, setView, currentDate, setCurrentDate, onCreateEvent }) => {
  const navigateDate = (direction) => {
    const newDate = new Date(currentDate)
    if (view === 'month') {
      newDate.setMonth(newDate.getMonth() + direction)
    } else if (view === 'week') {
      newDate.setDate(newDate.getDate() + (direction * 7))
    } else {
      newDate.setDate(newDate.getDate() + direction)
    }
    setCurrentDate(newDate)
  }

  const goToToday = () => {
    setCurrentDate(new Date())
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <Calendar size={40} />
          <h1>Calendar</h1>
        </div>
        <button className="create-event-btn" onClick={onCreateEvent}>
          <Plus size={20} />
          <span>Create</span>
        </button>
      </div>

      <div className="date-navigation">
        <button className="nav-btn" onClick={() => navigateDate(-1)}>
          <ChevronLeft size={20} />
        </button>
        <button className="today-btn" onClick={goToToday}>
          Today
        </button>
        <button className="nav-btn" onClick={() => navigateDate(1)}>
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="view-selector">
        <button
          className={`view-btn ${view === 'month' ? 'active' : ''}`}
          onClick={() => setView('month')}
        >
          Month
        </button>
        <button
          className={`view-btn ${view === 'week' ? 'active' : ''}`}
          onClick={() => setView('week')}
        >
          Week
        </button>
        <button
          className={`view-btn ${view === 'day' ? 'active' : ''}`}
          onClick={() => setView('day')}
        >
          Day
        </button>
      </div>

      <div className="mini-calendar">
        <div className="mini-calendar-header">
          {format(currentDate, 'MMMM yyyy')}
        </div>
      </div>
    </aside>
  )
}

export default Sidebar

