from rest_framework import serializers
from .models import Favorite
from apps.cars.serializers import CarListSerializer


class FavoriteSerializer(serializers.ModelSerializer):
    car = CarListSerializer(read_only=True)
    car_id = serializers.IntegerField(write_only=True)

    class Meta:
        model = Favorite
        fields = ['id', 'car', 'car_id', 'created_at']
        read_only_fields = ['id', 'created_at']

    def validate_car_id(self, value):
        from apps.cars.models import Car
        if not Car.objects.filter(id=value).exists():
            raise serializers.ValidationError('Car not found.')
        return value

    def create(self, validated_data):
        user = self.context['request'].user
        car_id = validated_data['car_id']
        favorite, created = Favorite.objects.get_or_create(user=user, car_id=car_id)
        if not created:
            raise serializers.ValidationError('Car already in favorites.')
        return favorite
