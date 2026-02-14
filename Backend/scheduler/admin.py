from django.contrib import admin
from .models import UserProfile, ScheduledPost, SocialAccount

admin.site.register(UserProfile)
admin.site.register(ScheduledPost)
admin.site.register(SocialAccount)
