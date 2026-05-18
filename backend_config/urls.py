from django.contrib import admin
from django.urls import path, include  # <-- इथे include असणे खूप गरजेचे आहे

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('api.urls')), # <-- ही लाईन बरोबर अशीच आहे का बघ
]