from django.db import models
from django.contrib.auth.models import AbstractUser
from django.core.exceptions import ValidationError

# Create your models here.
class User(AbstractUser):

    def __str__(self):
        return self.username

class Mindmap(models.Model):
    title = models.CharField(max_length=200)

    def __str__(self):
            return f"{self.title}"

class Node(models.Model):
    title = models.CharField(max_length=200, blank=True, null=True)
    body = models.TextField(blank=True, null=True)
    image = models.ImageField(blank=True, null=True)
    connections = models.ManyToManyField("self", blank=True, symmetrical=False)
    mindmap = models.ForeignKey(Mindmap, blank=True, null=True, related_name="connected_nodes", on_delete=models.CASCADE)

    def clean(self):
        if not (self.title or self.body or self.image):
                raise ValidationError("At least one field must not be empty")

    def __str__(self):
        return f"{self.title}"

    #  if self.connections.filter(id=self.id).exists():
       #     raise ValidationError("Node cannot be connected to itself")

