from rest_framework import serializers
from django.contrib.auth import authenticate
from .models import User, Mindmap


class LoginSerializer(serializers.Serializer):
    username = serializers.CharField()
    # Ensures that password will never be shared accidently with POST request
    password = serializers.CharField(write_only=True)

    def validate(self, data):
        user = authenticate(
            request=self.context.get('request'),
            username=data['username'],
            password=data['password']
        )
        if not user:
            raise serializers.ValidationError("Invalid credentials")
        
        # attach user for the view
        data['user'] = user  
        return data