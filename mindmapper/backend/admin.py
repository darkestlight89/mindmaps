from django.contrib import admin
from .models import Mindmap, Node, User

admin.site.register(Mindmap)
admin.site.register(Node)
admin.site.register(User)