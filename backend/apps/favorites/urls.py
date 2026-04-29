from django.urls import path
from . import views

urlpatterns = [
    path('', views.list_favorites, name='favorites-list'),
    path('add/', views.add_favorite, name='favorites-add'),
    path('remove/<int:car_id>/', views.remove_favorite, name='favorites-remove'),
    path('check/<int:car_id>/', views.check_favorite, name='favorites-check'),
]
