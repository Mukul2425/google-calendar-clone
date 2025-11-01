# Google Calendar Clone

A high-fidelity full-stack clone of Google Calendar built with Django (backend) and React (frontend), featuring monthly, weekly, and daily calendar views with smooth animations and interactive event management.

## Features

- **Multiple Calendar Views**: Monthly, Weekly, and Daily views with smooth transitions
- **Event Management**: Create, edit, and delete events with rich details
- **Event Customization**: Color coding, all-day events, location, and description
- **Recurring Events**: Support for daily, weekly, monthly, and yearly recurrence
- **Interactive UI**: Smooth animations, hover effects, and Google Calendar-like design
- **Responsive Design**: Works seamlessly across different screen sizes
- **Conflict Detection**: API endpoint to check for event time conflicts

## Tech Stack

### Backend
- **Django 4.2.7**: Web framework
- **Django REST Framework**: RESTful API
- **SQLite**: Lightweight database
- **django-cors-headers**: CORS handling for frontend communication
- **python-dateutil**: Date manipulation utilities

### Frontend
- **React 18**: UI library
- **Vite**: Build tool and dev server
- **date-fns**: Date formatting and manipulation
- **axios**: HTTP client for API calls
- **lucide-react**: Icon library

## Project Structure

```
google-calendar-clone/
├── backend/
│   ├── calendar_app/
│   │   ├── settings.py      # Django settings
│   │   ├── urls.py          # Root URL configuration
│   │   └── ...
│   ├── events/
│   │   ├── models.py        # Event model
│   │   ├── serializers.py  # API serializers
│   │   ├── views.py         # API viewset
│   │   ├── urls.py          # Event URLs
│   │   └── ...
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Calendar.jsx       # Main calendar component
│   │   │   ├── Sidebar.jsx        # Sidebar navigation
│   │   │   ├── EventModal.jsx     # Event creation/editing modal
│   │   │   ├── EventItem.jsx      # Individual event display
│   │   │   └── views/
│   │   │       ├── MonthView.jsx  # Monthly view
│   │   │       ├── WeekView.jsx   # Weekly view
│   │   │       └── DayView.jsx    # Daily view
│   │   ├── services/
│   │   │   └── api.js             # API service functions
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Setup Instructions

### Prerequisites

- Python 3.8 or higher
- Node.js 16 or higher
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment (recommended):
```bash
# On Windows
python -m venv venv
venv\Scripts\activate

# On macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Run database migrations:
```bash
python manage.py makemigrations
python manage.py migrate
```

5. (Optional) Create a superuser for Django admin:
```bash
python manage.py createsuperuser
```

6. Start the Django development server:
```bash
python manage.py runserver
```

The backend API will be available at `http://localhost:8000/api/`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

## API Endpoints

### Events

- `GET /api/events/` - List all events (supports `start_date` and `end_date` query parameters)
- `POST /api/events/` - Create a new event
- `GET /api/events/{id}/` - Retrieve a specific event
- `PUT /api/events/{id}/` - Update an event
- `PATCH /api/events/{id}/` - Partially update an event
- `DELETE /api/events/{id}/` - Delete an event
- `GET /api/events/conflicts/` - Check for event conflicts (requires `start_time` and `end_time` query parameters)

### Example Event Object

```json
{
  "id": 1,
  "title": "Team Meeting",
  "description": "Weekly team sync",
  "location": "Conference Room A",
  "start_time": "2024-01-15T10:00:00Z",
  "end_time": "2024-01-15T11:00:00Z",
  "all_day": false,
  "recurrence_type": "weekly",
  "recurrence_end_date": "2024-12-31",
  "recurrence_count": null,
  "color": "#4285f4",
  "created_at": "2024-01-01T12:00:00Z",
  "updated_at": "2024-01-01T12:00:00Z"
}
```

## Architecture and Design Decisions

### Backend Architecture

1. **Django REST Framework**: Chosen for rapid API development with built-in serialization, authentication, and pagination support.

2. **SQLite Database**: Lightweight and file-based, perfect for development and simple deployments. Can be easily migrated to PostgreSQL for production.

3. **Event Model Design**:
   - Supports both timed and all-day events
   - Flexible recurrence options (none, daily, weekly, monthly, yearly)
   - Color coding for visual organization
   - Indexed on `start_time` and `end_time` for efficient querying

4. **API Design**:
   - RESTful endpoints following standard conventions
   - Date range filtering for efficient data fetching
   - Conflict detection endpoint for overlap validation

### Frontend Architecture

1. **React with Hooks**: Modern React patterns with functional components and hooks for state management.

2. **Component Structure**:
   - **Calendar.jsx**: Main container that switches between views
   - **MonthView/WeekView/DayView**: Specialized view components
   - **EventModal**: Reusable modal for create/edit operations
   - **Sidebar**: Navigation and view selection

3. **State Management**: Local component state with React hooks, with API calls abstracted into service layer.

4. **Styling Approach**: CSS modules with Google Calendar-inspired design system:
   - Consistent color palette matching Google's design
   - Smooth transitions and animations
   - Responsive layout with flexbox/grid

## Business Logic and Edge Cases

### Event Time Handling

1. **Timezone Management**: All times are stored in UTC and converted for display based on browser timezone.

2. **All-Day Events**: Handled separately with full-day date ranges (00:00:00 to 23:59:59).

3. **Event Overlaps**: Events can overlap naturally; conflict detection is available via API but doesn't prevent creation.

### Recurring Events

Currently, the system stores recurrence metadata but doesn't generate individual instances. Future enhancements would:
- Generate recurring instances on the fly
- Allow editing single vs. all instances
- Support complex recurrence rules (e.g., "first Monday of each month")

### Edge Cases Handled

1. **Month Boundary Navigation**: Calendar correctly shows previous/next month days in month view
2. **Today Highlighting**: Current date is visually distinct in all views
3. **Empty States**: Graceful handling when no events exist
4. **Event Overflow**: Month view shows "+X more" for days with many events
5. **Time Validation**: Frontend validates end time is after start time
6. **Date Formatting**: Consistent date/time formatting using `date-fns`

## Animations and Interactions

### Implemented Animations

1. **Modal Entrance**: 
   - Fade-in overlay with `fadeIn` animation (0.2s)
   - Slide-up modal content with `slideUp` animation (0.3s)

2. **Hover Effects**:
   - Calendar cells: Background color transition on hover
   - Buttons: Subtle scale and shadow changes
   - Event items: Slight elevation on hover

3. **Transitions**:
   - View switching: Smooth content updates
   - Button states: 0.2s transitions for interactive elements
   - Color picker: Scale animation on hover

4. **User Feedback**:
   - Loading states during API calls
   - Disabled states for buttons
   - Visual feedback for active states (view selection, color selection)

### Interaction Patterns

- **Click Calendar Cell**: Opens event creation modal with pre-filled date/time
- **Click Event**: Opens edit modal for that event
- **Keyboard Support**: Enter to submit forms, Escape to close modals (can be enhanced)
- **Smooth Scrolling**: Week and Day views scroll smoothly through hours

## Future Enhancements

1. **Enhanced Recurrence**: 
   - Generate recurring instances automatically
   - Edit single vs. all instances
   - Complex recurrence rules (e.g., "every 2nd Tuesday")

2. **Event Reminders**:
   - Notification system
   - Email reminders
   - Push notifications

3. **Calendar Sharing**:
   - Multi-user support
   - Calendar sharing and permissions
   - Invite system

4. **Search and Filtering**:
   - Search events by title/location
   - Filter by color
   - Date range picker

5. **Import/Export**:
   - iCal import/export
   - Google Calendar sync
   - CSV export

6. **Mobile Optimization**:
   - Touch gestures for navigation
   - Mobile-specific layouts
   - Responsive modal sizing

7. **Performance Optimizations**:
   - Virtual scrolling for large event lists
   - Event pagination
   - Caching strategies

8. **Accessibility**:
   - Keyboard navigation improvements
   - Screen reader support
   - ARIA labels

## Contributing

This project was built as an assignment demonstrating full-stack development capabilities. Feel free to fork and enhance!

## License

This project is provided as-is for educational purposes.

## Contact

For questions or issues, please open an issue in the repository.

