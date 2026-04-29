from django.db import models
from django.conf import settings
from apps.cars.models import Car


class Favorite(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='favorites')
    car = models.ForeignKey(Car, on_delete=models.CASCADE, related_name='favorited_by')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'favorites'
        unique_together = ['user', 'car']
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.user.email} → {self.car.name}"
