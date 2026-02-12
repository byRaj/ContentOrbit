from django.contrib import admin
from .models import UserProfile, ScheduledPost

admin.site.register(UserProfile)
admin.site.register(ScheduledPost)
