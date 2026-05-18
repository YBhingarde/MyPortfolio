from django.db import models

class Project(models.Model):
    title = models.CharField(max_length=200) # प्रोजेक्टचे नाव
    description = models.TextField() # प्रोजेक्टची माहिती
    tech_stack = models.CharField(max_length=200) # उदा: HTML, CSS, Django
    
    def __str__(self):
        return self.title # ॲडमिन पॅनेलमध्ये प्रोजेक्टचे नाव दिसावे म्हणून
    
class ContactMessage(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True) # मेसेज कधी आला त्याची वेळ

    def __str__(self):
        return f"Message from {self.name}"