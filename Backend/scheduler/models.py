from django.db import models
from django.contrib.auth.models import User


class UserProfile(models.Model):
    PLAN_CHOICES = (
        ("free", "Free"),
        ("pro", "Pro"),
    )

    user = models.OneToOneField(User, on_delete=models.CASCADE)
    plan = models.CharField(max_length=10, choices=PLAN_CHOICES, default="free")
    posts_used_this_month = models.IntegerField(default=0)
    ai_used_this_month = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.user.username

class ScheduledPost(models.Model):
    PLATFORM_CHOICES = (
        ("instagram", "Instagram"),
        ("twitter", "Twitter"),
        ("linkedin", "LinkedIn"),
    )

    STATUS_CHOICES = (
        ("scheduled", "Scheduled"),
        ("posted", "Posted"),
        ("failed", "Failed"),
    )

    user = models.ForeignKey(User, on_delete=models.CASCADE)
    content = models.TextField()
    platform = models.CharField(max_length=20, choices=PLATFORM_CHOICES)
    scheduled_time = models.DateTimeField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="scheduled")
    media = models.FileField(upload_to="posts/%Y/%m/", null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.platform}"


class SocialAccount(models.Model):
    """Linked social media account for posting (OAuth tokens)."""
    PLATFORM_CHOICES = (
        ("twitter", "Twitter / X"),
        ("instagram", "Instagram"),
        ("linkedin", "LinkedIn"),
    )

    user = models.ForeignKey(User, on_delete=models.CASCADE)
    platform = models.CharField(max_length=20, choices=PLATFORM_CHOICES)
    access_token = models.TextField()
    refresh_token = models.TextField(blank=True, null=True)
    token_expires = models.DateTimeField(null=True, blank=True)
    platform_user_id = models.CharField(max_length=100, blank=True)
    username = models.CharField(max_length=100, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = [["user", "platform"]]

    def __str__(self):
        return f"{self.user.username} - {self.platform}"


class OAuthState(models.Model):
    """Temporary storage for OAuth state (PKCE code_verifier) during connect flow."""
    state = models.CharField(max_length=64, unique=True, db_index=True)
    user_id = models.IntegerField()
    code_verifier = models.CharField(max_length=128)
    created_at = models.DateTimeField(auto_now_add=True)
