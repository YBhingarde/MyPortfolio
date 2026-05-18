from django.urls import path
from . import views

urlpatterns = [
    path('projects/', views.get_projects, name='get_projects'),
    path('contact/', views.send_message, name='send_message'),
]