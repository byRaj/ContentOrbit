import secrets
from django.shortcuts import redirect
from django.conf import settings
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny, IsAuthenticated

from .serializers import (
    RegisterSerializer,
    UserProfileSerializer,
    ScheduledPostSerializer,
    SocialAccountSerializer,
)
from .models import ScheduledPost, SocialAccount, OAuthState
from . import twitter_oauth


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
        serializer = ScheduledPostSerializer(posts, many=True, context={"request": request})
        return Response(serializer.data)

    def post(self, request):
        serializer = ScheduledPostSerializer(data=request.data, context={"request": request})

        if serializer.is_valid():
            profile = request.user.userprofile

            if profile.plan == "free" and profile.posts_used_this_month >= 5:
                return Response(
                    {"error": "Free plan limit reached. Upgrade to Pro."},
                    status=status.HTTP_403_FORBIDDEN
                )

            instance = serializer.save(user=request.user)

            profile.posts_used_this_month += 1
            profile.save()

            return Response(
                ScheduledPostSerializer(instance, context={"request": request}).data,
                status=status.HTTP_201_CREATED,
            )

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# ---------- Connected social accounts ----------

class ConnectedAccountListView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        accounts = SocialAccount.objects.filter(user=request.user)
        serializer = SocialAccountSerializer(accounts, many=True)
        return Response(serializer.data)


class ConnectedAccountDisconnectView(APIView):
    permission_classes = [IsAuthenticated]

    def delete(self, request, platform):
        deleted, _ = SocialAccount.objects.filter(user=request.user, platform=platform).delete()
        if not deleted:
            return Response({"error": "Account not found"}, status=status.HTTP_404_NOT_FOUND)
        return Response(status=status.HTTP_204_NO_CONTENT)


class TwitterOAuthConnectView(APIView):
    """Start Twitter OAuth: redirect to Twitter with PKCE. User from ?token= JWT or Auth header."""
    permission_classes = [AllowAny]

    def get(self, request):
        user = None
        token = request.GET.get("token")
        if token:
            from rest_framework_simplejwt.tokens import AccessToken
            from django.contrib.auth import get_user_model
            try:
                access = AccessToken(token)
                user = get_user_model().objects.get(pk=access["user_id"])
            except Exception:
                pass
        if not user and request.user.is_authenticated:
            user = request.user
        if not user:
            frontend = getattr(settings, "FRONTEND_URL", "http://localhost:5173")
            return redirect(f"{frontend}/login?next=connect")

        if not getattr(settings, "TWITTER_CLIENT_ID", None):
            return Response(
                {"error": "Twitter OAuth is not configured. Set TWITTER_CLIENT_ID and TWITTER_CLIENT_SECRET."},
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )
        code_verifier, code_challenge = twitter_oauth.generate_pkce()
        state = secrets.token_urlsafe(32)
        redirect_uri = request.build_absolute_uri("/api/accounts/twitter/callback/")
        OAuthState.objects.create(state=state, user_id=user.id, code_verifier=code_verifier)
        url = twitter_oauth.get_authorization_url(state, code_challenge, redirect_uri)
        if not url:
            return Response({"error": "Failed to build authorization URL"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        return redirect(url)


class TwitterOAuthCallbackView(APIView):
    """Twitter OAuth callback: exchange code for token, save SocialAccount, redirect to frontend."""
    permission_classes = [AllowAny]

    def get(self, request):
        state = request.GET.get("state")
        code = request.GET.get("code")
        error = request.GET.get("error")
        frontend = getattr(settings, "FRONTEND_URL", "http://localhost:5173")

        if error:
            return redirect(f"{frontend}/dashboard?connected=error&message={error}")

        if not state or not code:
            return redirect(f"{frontend}/dashboard?connected=error&message=missing_params")

        try:
            oauth_state = OAuthState.objects.get(state=state)
        except OAuthState.DoesNotExist:
            return redirect(f"{frontend}/dashboard?connected=error&message=invalid_state")
        user_id = oauth_state.user_id
        code_verifier = oauth_state.code_verifier
        oauth_state.delete()

        redirect_uri = request.build_absolute_uri("/api/accounts/twitter/callback/")
        token_data = twitter_oauth.exchange_code(code, code_verifier, redirect_uri)
        if not token_data:
            return redirect(f"{frontend}/dashboard?connected=error&message=token_exchange_failed")

        from django.contrib.auth import get_user_model
        User = get_user_model()
        try:
            user = User.objects.get(pk=user_id)
        except User.DoesNotExist:
            return redirect(f"{frontend}/dashboard?connected=error&message=user_not_found")

        access_token = token_data.get("access_token")
        refresh_token = token_data.get("refresh_token")
        me = twitter_oauth.get_me(access_token)
        username = (me.get("username") or "") if me else ""
        platform_user_id = (me.get("id") or "") if me else ""

        SocialAccount.objects.update_or_create(
            user=user,
            platform="twitter",
            defaults={
                "access_token": access_token,
                "refresh_token": refresh_token,
                "platform_user_id": platform_user_id,
                "username": username,
            },
        )
        return redirect(f"{frontend}/dashboard?connected=twitter")


class PostPublishView(APIView):
    """Publish a scheduled post now (calls platform API)."""
    permission_classes = [IsAuthenticated]

    def post(self, request, post_id):
        post = ScheduledPost.objects.filter(user=request.user, id=post_id).first()
        if not post:
            return Response({"error": "Post not found"}, status=status.HTTP_404_NOT_FOUND)
        if post.status == "posted":
            return Response({"message": "Already posted", "post": ScheduledPostSerializer(post, context={"request": request}).data})
        account = SocialAccount.objects.filter(user=request.user, platform=post.platform).first()
        if not account:
            return Response(
                {"error": f"No {post.platform} account connected. Connect your account first."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        if post.platform == "twitter":
            result, err = twitter_oauth.post_tweet(account.access_token, post.content)
            if err:
                post.status = "failed"
                post.save()
                return Response({"error": "Failed to post to Twitter", "detail": err}, status=status.HTTP_502_BAD_GATEWAY)
            post.status = "posted"
            post.save()
            return Response({
                "message": "Posted to Twitter",
                "post": ScheduledPostSerializer(post, context={"request": request}).data,
            })
        if post.platform == "instagram":
            return Response(
                {"error": "Instagram posting is not implemented yet. Connect Twitter to post now."},
                status=status.HTTP_501_NOT_IMPLEMENTED,
            )
        return Response({"error": "Unsupported platform"}, status=status.HTTP_400_BAD_REQUEST)
