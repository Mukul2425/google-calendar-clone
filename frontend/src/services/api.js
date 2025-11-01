import axios from 'axios'

const API_BASE_URL = 'http://localhost:8000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const getEvents = async (startDate, endDate) => {
  const params = {}
  if (startDate && endDate) {
    params.start_date = startDate.toISOString()
    params.end_date = endDate.toISOString()
  }
  const response = await api.get('/events/', { params })
  return response.data
}

export const createEvent = async (eventData) => {
  const response = await api.post('/events/', eventData)
  return response.data
}

export const updateEvent = async (id, eventData) => {
  const response = await api.put(`/events/${id}/`, eventData)
  return response.data
}

export const deleteEvent = async (id) => {
  await api.delete(`/events/${id}/`)
}

export const checkConflicts = async (startTime, endTime, eventId = null) => {
  const params = {
    start_time: startTime.toISOString(),
    end_time: endTime.toISOString(),
  }
  if (eventId) {
    params.event_id = eventId
  }
  const response = await api.get('/events/conflicts/', { params })
  return response.data
}

