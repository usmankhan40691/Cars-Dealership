from django.urls import path
from . import views

urlpatterns = [
    path('', views.submit_message, name='contact-submit'),
    path('messages/', views.list_messages, name='contact-list'),
    path('messages/<int:message_id>/read/', views.mark_read, name='contact-mark-read'),
]
