from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Project
from .serializers import ProjectSerializer

@api_view(['GET'])
def get_projects(request):
    projects = Project.objects.all() 
    serializer = ProjectSerializer(projects, many=True) 
    return Response(serializer.data) 

from rest_framework import status 
from .models import ContactMessage
from .serializers import ContactSerializer


@api_view(['POST'])
def send_message(request):
    serializer = ContactSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({"message": "Your message has been sent successfully!"}, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)