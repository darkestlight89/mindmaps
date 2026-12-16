from django.shortcuts import render, redirect, get_object_or_404
from django.conf import settings
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.views.decorators.csrf import ensure_csrf_cookie
from django.contrib.auth import authenticate, login, logout
from .models import Mindmap, User
from django.http import JsonResponse
from .serializers import LoginSerializer
from django.http import HttpResponseRedirect
from django.urls import reverse
from django.contrib import messages
from django.contrib.messages import get_messages

def redirect_home(request):
    return redirect("/home")

def index(request):
    return render(request, 'index.html')

def load(request):
    if request.user.is_authenticated: 
        return render(request, 'load.html')
    return HttpResponseRedirect(reverse("login"))

def how_it_works(request):
    return render(request, 'how-it-works.html')

# Renamed to prevent overshadowing of predefined django login function
def user_login(request):
    return render(request, 'login.html')

#API
@api_view(['POST'])
@ensure_csrf_cookie
def authorise_login(request):

    user_serializer = LoginSerializer(data=request.data, context={'request': request})
    if user_serializer.is_valid():
        user = user_serializer.validated_data['user']
        login(request, user)
        messages.success(request, "Login successful!")
        return HttpResponseRedirect(reverse("index"))

    # Login unsuccessful
    messages.error(request, "Invalid username and/or password")
    return HttpResponseRedirect(reverse("login"))

def user_logout(request):
    logout(request)

    #Clear any previous messages by iterating over them
    storage = get_messages(request)
    list(storage)

    return HttpResponseRedirect(reverse("index"))

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_mindmap(request):
    title = get_object_or_404(Mindmap, title=title)
