# api/views.py

from rest_framework import generics, permissions
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.authtoken.models import Token
from rest_framework.decorators import api_view, permission_classes
from django.contrib.auth import authenticate
from django.contrib.auth.models import User

from .serializers import RegisterSerializer, UserSerializer
from .models import Song, Playlist


# -------------------------
# Registro de usuarios
# -------------------------
class RegisterView(generics.CreateAPIView):
    """
    POST /api/auth/register/
    body: { "username": "...", "email": "...", "password": "..." }
    """
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]

    def perform_create(self, serializer):
        user = serializer.save()
        # Crear token automáticamente al registrarse
        Token.objects.create(user=user)


# -------------------------
# Login
# -------------------------
class LoginView(APIView):
    """
    POST /api/auth/login/
    body: { "username": "...", "password": "..." }
    """
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        username = request.data.get("username")
        password = request.data.get("password")

        user = authenticate(username=username, password=password)
        if not user:
            return Response({"detail": "Credenciales inválidas"}, status=400)

        token, _ = Token.objects.get_or_create(user=user)

        return Response({
            "token": token.key,
            "user": UserSerializer(user).data
        })


# -------------------------
# Listado de usuarios
# -------------------------
class UserListView(generics.ListAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]


# -------------------------
# Dashboard
# -------------------------
@api_view(["GET"])
@permission_classes([permissions.AllowAny])
def api_dashboard(request):
    """
    GET /api/
    Dashboard simple del backend.
    """
    data = {
        "project": "EchoVibe API",
        "users_count": User.objects.count(),
        "songs_count": Song.objects.count(),
        "playlists_count": Playlist.objects.count(),
        "endpoints": {
            "register": request.build_absolute_uri("/api/auth/register/"),
            "login": request.build_absolute_uri("/api/auth/login/"),
            "users": request.build_absolute_uri("/api/users/"),
        },
    }
    return Response(data)
