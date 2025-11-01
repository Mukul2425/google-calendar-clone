from django.contrib import admin
from .models import Event


@admin.register(Event)
class EventAdmin(admin.ModelAdmin):
    list_display = ['title', 'start_time', 'end_time', 'all_day', 'color']
    list_filter = ['all_day', 'recurrence_type', 'created_at']
    search_fields = ['title', 'description', 'location']
    date_hierarchy = 'start_time'

