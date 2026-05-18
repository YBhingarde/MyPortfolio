from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Project
from .serializers import ProjectSerializer

@api_view(['GET'])
def get_projects(request):
    projects = Project.objects.all() # डेटाबेसमधून सर्व प्रोजेक्ट्स आणणे
    serializer = ProjectSerializer(projects, many=True) # त्याला JSON मध्ये बदलणे
    return Response(serializer.data) # JSON डेटा परत पाठवणे

from rest_framework import status # हे वरती imports मध्ये ॲड कर (असल्यास ठीक, नसेल तर टाक)
from .models import ContactMessage
from .serializers import ContactSerializer

# तुझा जुना get_projects चा कोड इथे वर असेल...

# हा नवीन कोड खाली ॲड कर
@api_view(['POST'])
def send_message(request):
    serializer = ContactSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save() # डेटाबेसमध्ये सेव्ह करणे
        return Response({"message": "Your message has been sent successfully!"}, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)