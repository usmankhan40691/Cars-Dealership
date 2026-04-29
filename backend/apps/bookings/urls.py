from django.urls import path
from . import views

urlpatterns = [
    path('', views.list_bookings, name='bookings-list'),
    path('create/', views.create_booking, name='bookings-create'),
    path('<int:booking_id>/', views.get_booking, name='bookings-detail'),
    path('<int:booking_id>/status/', views.update_booking_status, name='bookings-status'),
    path('<int:booking_id>/cancel/', views.cancel_booking, name='bookings-cancel'),
]
