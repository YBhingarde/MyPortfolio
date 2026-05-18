from django.contrib import admin
from .models import Project, ContactMessage # <-- ContactMessage ॲड केले

admin.site.register(Project)
admin.site.register(ContactMessage) # <-- ही लाईन ॲड केली