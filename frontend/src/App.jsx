import React, { useState, useEffect } from 'react'
import Calendar from './components/Calendar'
import EventModal from './components/EventModal'
import Sidebar from './components/Sidebar'
import { getEvents, createEvent, updateEvent, deleteEvent } from './services/api'
import './App.css'

function App() {
  const [view, setView] = useState('month')
  const [currentDate, setCurrentDate] = useState(new Date())
  const [events, setEvents] = useState([])
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState(null)

  useEffect(() => {
    loadEvents()
  }, [currentDate])

  const loadEvents = async () => {
    try {
      const year = currentDate.getFullYear()
      const month = currentDate.getMonth()
      
      const startDate = new Date(year, month, 1)
      const endDate = new Date(year, month + 1, 0)
      
      const data = await getEvents(startDate, endDate)
      setEvents(data)
    } catch (error) {
      console.error('Failed to load events:', error)
    }
  }

  const handleCreateEvent = (date) => {
    setSelectedDate(date)
    setSelectedEvent(null)
    setIsModalOpen(true)
  }

  const handleEditEvent = (event) => {
    setSelectedEvent(event)
    setSelectedDate(new Date(event.start_time))
    setIsModalOpen(true)
  }

  const handleSaveEvent = async (eventData) => {
    try {
      if (selectedEvent) {
        await updateEvent(selectedEvent.id, eventData)
      } else {
        await createEvent(eventData)
      }
      setIsModalOpen(false)
      setSelectedEvent(null)
      setSelectedDate(null)
      loadEvents()
    } catch (error) {
      console.error('Failed to save event:', error)
      throw error
    }
  }

  const handleDeleteEvent = async (eventId) => {
    try {
      await deleteEvent(eventId)
      setIsModalOpen(false)
      setSelectedEvent(null)
      loadEvents()
    } catch (error) {
      console.error('Failed to delete event:', error)
    }
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedEvent(null)
    setSelectedDate(null)
  }

  return (
    <div className="app">
      <Sidebar 
        view={view} 
        setView={setView}
        currentDate={currentDate}
        setCurrentDate={setCurrentDate}
        onCreateEvent={() => handleCreateEvent(new Date())}
      />
      <main className="main-content">
        <Calendar
          view={view}
          currentDate={currentDate}
          events={events}
          onCreateEvent={handleCreateEvent}
          onEditEvent={handleEditEvent}
        />
      </main>
      {isModalOpen && (
        <EventModal
          event={selectedEvent}
          initialDate={selectedDate}
          onSave={handleSaveEvent}
          onDelete={handleDeleteEvent}
          onClose={handleCloseModal}
        />
      )}
    </div>
  )
}

export default App

