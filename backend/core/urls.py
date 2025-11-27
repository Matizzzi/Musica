from django.contrib import admin
from django.urls import path, include
from api.views import api_dashboard  
urlpatterns = [
        path("", api_dashboard, name="api-dashboard"), 
    path('admin/', admin.site.urls),
    path('api/', include('api.urls')),  # 👈 importante
]
