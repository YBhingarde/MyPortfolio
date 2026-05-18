
from rest_framework import serializers
from .models import Project, ContactMessage  # <-- इथे ContactMessage ॲड कर

class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = '__all__'

# हा नवीन कोड खाली ॲड कर
class ContactSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = '__all__'