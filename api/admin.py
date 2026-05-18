from django.contrib import admin
from .models import Project, ContactMessage # <-- ContactMessage

admin.site.register(Project)
admin.site.register(ContactMessage) 