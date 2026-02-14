"""
Twitter (X) OAuth 2.0 PKCE helpers.
Requires TWITTER_CLIENT_ID and TWITTER_CLIENT_SECRET in settings.
"""
import hashlib
import base64
import secrets
import urllib.parse
import requests
from django.conf import settings


def generate_pkce():
    code_verifier = base64.urlsafe_b64encode(secrets.token_bytes(32)).decode("utf-8").rstrip("=")
    digest = hashlib.sha256(code_verifier.encode("utf-8")).digest()
    code_challenge = base64.urlsafe_b64encode(digest).decode("utf-8").rstrip("=")
    return code_verifier, code_challenge


def get_authorization_url(state, code_challenge, redirect_uri):
    client_id = getattr(settings, "TWITTER_CLIENT_ID", None) or ""
    if not client_id:
        return None
    params = {
        "response_type": "code",
        "client_id": client_id,
        "redirect_uri": redirect_uri,
        "scope": "tweet.read tweet.write users.read offline.access",
        "state": state,
        "code_challenge": code_challenge,
        "code_challenge_method": "S256",
    }
    return "https://twitter.com/i/oauth2/authorize?" + urllib.parse.urlencode(params)


def exchange_code(code, code_verifier, redirect_uri):
    client_id = getattr(settings, "TWITTER_CLIENT_ID", None) or ""
    client_secret = getattr(settings, "TWITTER_CLIENT_SECRET", None) or ""
    if not client_id or not client_secret:
        return None
    url = "https://api.twitter.com/2/oauth2/token"
    data = {
        "code": code,
        "grant_type": "authorization_code",
        "redirect_uri": redirect_uri,
        "code_verifier": code_verifier,
    }
    auth = (client_id, client_secret)
    resp = requests.post(url, data=data, auth=auth, headers={"Content-Type": "application/x-www-form-urlencoded"}, timeout=10)
    if resp.status_code != 200:
        return None
    return resp.json()


def get_me(access_token):
    resp = requests.get(
        "https://api.twitter.com/2/users/me",
        headers={"Authorization": f"Bearer {access_token}"},
        timeout=10,
    )
    if resp.status_code != 200:
        return None
    data = resp.json()
    return data.get("data", {})


def post_tweet(access_token, text):
    resp = requests.post(
        "https://api.twitter.com/2/tweets",
        headers={
            "Authorization": f"Bearer {access_token}",
            "Content-Type": "application/json",
        },
        json={"text": text[:280]},
        timeout=10,
    )
    if resp.status_code not in (200, 201):
        return None, resp.text
    data = resp.json()
    return data.get("data", {}), None
