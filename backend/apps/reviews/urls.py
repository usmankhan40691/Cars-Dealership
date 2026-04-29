from django.urls import path
from . import views

urlpatterns = [
    path('cars/<int:car_id>/', views.list_car_reviews, name='car-reviews-list'),
    path('cars/<int:car_id>/create/', views.create_review, name='car-reviews-create'),
    path('<int:review_id>/update/', views.update_review, name='review-update'),
    path('<int:review_id>/delete/', views.delete_review, name='review-delete'),
]
