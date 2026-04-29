from rest_framework import serializers
from .models import Car, Category, CarImage


class CategorySerializer(serializers.ModelSerializer):
    car_count = serializers.SerializerMethodField()

    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'description', 'icon', 'car_count']

    def get_car_count(self, obj):
        return obj.cars.filter(is_available=True).count()


class CarImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = CarImage
        fields = ['id', 'image', 'is_primary', 'order']


class CarListSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    average_rating = serializers.ReadOnlyField()
    review_count = serializers.ReadOnlyField()
    primary_image = serializers.SerializerMethodField()

    class Meta:
        model = Car
        fields = [
            'id', 'name', 'brand', 'category', 'category_name',
            'price', 'year', 'mileage', 'fuel_type', 'transmission',
            'color', 'engine', 'seats', 'condition', 'is_available',
            'is_featured', 'average_rating', 'review_count',
            'primary_image', 'created_at'
        ]

    def get_primary_image(self, obj):
        request = self.context.get('request')
        primary = obj.images.filter(is_primary=True).first() or obj.images.first()
        if primary and request:
            return request.build_absolute_uri(primary.image.url)
        return None


class CarDetailSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    images = CarImageSerializer(many=True, read_only=True)
    average_rating = serializers.ReadOnlyField()
    review_count = serializers.ReadOnlyField()

    class Meta:
        model = Car
        fields = [
            'id', 'name', 'brand', 'category', 'price', 'description',
            'year', 'mileage', 'fuel_type', 'transmission', 'color',
            'engine', 'seats', 'condition', 'is_available', 'is_featured',
            'average_rating', 'review_count', 'images', 'created_at', 'updated_at'
        ]


class CarCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Car
        fields = [
            'name', 'brand', 'category', 'price', 'description',
            'year', 'mileage', 'fuel_type', 'transmission', 'color',
            'engine', 'seats', 'condition', 'is_available', 'is_featured'
        ]
