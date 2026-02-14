from django.contrib.auth.models import User
from rest_framework import serializers


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    

    class Meta:
        model = User
        fields = ["username", "email", "password"]

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data["username"],
            email=validated_data["email"],
            password=validated_data["password"]
        )
        return user
from .models import UserProfile


class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserProfile
        fields = ["plan", "posts_used_this_month", "ai_used_this_month"]

from .models import ScheduledPost, SocialAccount


class SocialAccountSerializer(serializers.ModelSerializer):
    """Expose only safe fields; never send tokens to frontend."""
    class Meta:
        model = SocialAccount
        fields = ["id", "platform", "username", "platform_user_id", "created_at"]
        read_only_fields = fields


class ScheduledPostSerializer(serializers.ModelSerializer):
    media_url = serializers.SerializerMethodField()

    class Meta:
        model = ScheduledPost
        fields = ["id", "content", "platform", "scheduled_time", "status", "media", "media_url", "created_at"]
        read_only_fields = ["user", "status", "created_at", "media_url"]

    def get_media_url(self, obj):
        if obj.media:
            request = self.context.get("request")
            if request:
                return request.build_absolute_uri(obj.media.url)
            return obj.media.url
        return None
