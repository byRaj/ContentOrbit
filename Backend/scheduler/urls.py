from django.urls import path
from .views import (
    RegisterView,
    MeView,
    PostListCreateView,
    PostPublishView,
    ConnectedAccountListView,
    ConnectedAccountDisconnectView,
    TwitterOAuthConnectView,
    TwitterOAuthCallbackView,
)

urlpatterns = [
    path("auth/register/", RegisterView.as_view()),
    path("auth/me/", MeView.as_view()),
    path("posts/", PostListCreateView.as_view()),
    path("posts/<int:post_id>/publish/", PostPublishView.as_view()),
    path("accounts/", ConnectedAccountListView.as_view()),
    path("accounts/<str:platform>/disconnect/", ConnectedAccountDisconnectView.as_view()),
    path("accounts/twitter/connect/", TwitterOAuthConnectView.as_view()),
    path("accounts/twitter/callback/", TwitterOAuthCallbackView.as_view()),
]
