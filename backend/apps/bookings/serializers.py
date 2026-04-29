from rest_framework import serializers
from django.utils import timezone
from datetime import time
from .models import Booking
from apps.cars.serializers import CarListSerializer


class BookingSerializer(serializers.ModelSerializer):
    car = CarListSerializer(read_only=True)
    car_id = serializers.IntegerField(write_only=True)
    user_email = serializers.CharField(source='user.email', read_only=True)
    user_name = serializers.CharField(source='user.full_name', read_only=True)

    class Meta:
        model = Booking
        fields = ['id', 'car', 'car_id', 'user_email', 'user_name',
                  'booking_date', 'booking_time', 'notes', 'status',
                  'created_at', 'updated_at']
        read_only_fields = ['id', 'status', 'created_at', 'updated_at']

    def validate_booking_date(self, value):
        if value < timezone.now().date():
            raise serializers.ValidationError('Booking date must be in the future.')
        return value

    def validate_booking_time(self, value):
        if not (time(9, 0) <= value <= time(18, 0)):
            raise serializers.ValidationError('Booking time must be between 9:00 AM and 6:00 PM.')
        return value

    def validate_car_id(self, value):
        from apps.cars.models import Car
        if not Car.objects.filter(id=value, is_available=True).exists():
            raise serializers.ValidationError('Car not found or not available.')
        return value
