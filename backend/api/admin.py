from django.contrib import admin
from .models import Song, Playlist, PlaylistSong

@admin.register(Song)
class SongAdmin(admin.ModelAdmin):
    list_display = ['title', 'artist', 'duration', 'created_at']
    search_fields = ['title', 'artist']

@admin.register(Playlist)
class PlaylistAdmin(admin.ModelAdmin):
    list_display = ['name', 'user', 'created_at']
    search_fields = ['name']

admin.site.register(PlaylistSong)