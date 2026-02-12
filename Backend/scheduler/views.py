from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny, IsAuthenticated

from .serializers import (
    RegisterSerializer,
    UserProfileSerializer,
    ScheduledPostSerializer
)
from .models import ScheduledPost


class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "User registered successfully"},
                status=status.HTTP_201_CREATED
            )

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class MeView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        profile = request.user.userprofile
        serializer = UserProfileSerializer(profile)

        return Response({
            "username": request.user.username,
            "email": request.user.email,
            "profile": serializer.data
        })


class PostListCreateView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        posts = ScheduledPost.objects.filter(user=request.user)
        serializer = ScheduledPostSerializer(posts, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = ScheduledPostSerializer(data=request.data)

        if serializer.is_valid():
            profile = request.user.userprofile

            if profile.plan == "free" and profile.posts_used_this_month >= 10:
                return Response(
                    {"error": "Free plan limit reached. Upgrade to Pro."},
                    status=status.HTTP_403_FORBIDDEN
                )

            serializer.save(user=request.user)

            profile.posts_used_this_month += 1
            profile.save()

            return Response(serializer.data, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
