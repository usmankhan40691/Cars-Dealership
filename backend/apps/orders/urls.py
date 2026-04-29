from django.urls import path
from . import views

urlpatterns = [
    path('', views.list_orders, name='orders-list'),
    path('create/', views.create_order, name='orders-create'),
    path('<int:order_id>/', views.get_order, name='orders-detail'),
    path('<int:order_id>/status/', views.update_order_status, name='orders-status'),
]
