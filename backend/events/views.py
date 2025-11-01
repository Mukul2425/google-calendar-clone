from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Q
from datetime import datetime, timedelta
from .models import Event
from .serializers import EventSerializer


class EventViewSet(viewsets.ModelViewSet):
    """
    ViewSet for viewing and editing Event instances.
    """
    queryset = Event.objects.all()
    serializer_class = EventSerializer
    pagination_class = None  # Disable pagination for events list
    
    def get_queryset(self):
        """
        Optionally filter events by date range.
        """
        queryset = Event.objects.all()
        
        # Filter by date range if provided
        start_date = self.request.query_params.get('start_date', None)
        end_date = self.request.query_params.get('end_date', None)
        
        if start_date and end_date:
            try:
                start = datetime.fromisoformat(start_date.replace('Z', '+00:00'))
                end = datetime.fromisoformat(end_date.replace('Z', '+00:00'))
                # Query events that overlap with the date range
                queryset = queryset.filter(
                    Q(start_time__lte=end, end_time__gte=start)
                )
            except (ValueError, AttributeError):
                pass
        
        return queryset
    
    @action(detail=False, methods=['get'])
    def conflicts(self, request):
        """
        Check for conflicts with a given event time range.
        """
        start_time = request.query_params.get('start_time')
        end_time = request.query_params.get('end_time')
        event_id = request.query_params.get('event_id', None)
        
        if not start_time or not end_time:
            return Response(
                {'error': 'start_time and end_time are required'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        try:
            start = datetime.fromisoformat(start_time.replace('Z', '+00:00'))
            end = datetime.fromisoformat(end_time.replace('Z', '+00:00'))
            
            # Build query to find overlapping events
            query = Q(start_time__lt=end, end_time__gt=start)
            
            # Exclude current event if editing
            if event_id:
                query &= ~Q(id=event_id)
            
            conflicts = Event.objects.filter(query)
            serializer = self.get_serializer(conflicts, many=True)
            
            return Response({
                'has_conflicts': conflicts.exists(),
                'conflicts': serializer.data
            })
        except (ValueError, AttributeError) as e:
            return Response(
                {'error': f'Invalid date format: {str(e)}'},
                status=status.HTTP_400_BAD_REQUEST
            )

