from rest_framework import serializers
from .models import Review


class ReviewSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(source='user.full_name', read_only=True)
    user_email = serializers.CharField(source='user.email', read_only=True)

    class Meta:
        model = Review
        fields = ['id', 'user_name', 'user_email', 'car', 'rating',
                  'comment', 'created_at', 'updated_at']
        read_only_fields = ['id', 'user_name', 'user_email', 'created_at', 'updated_at']

    def validate_rating(self, value):
        if not 1 <= value <= 5:
            raise serializers.ValidationError('Rating must be between 1 and 5.')
        return value

    def validate(self, attrs):
        request = self.context.get('request')
        car = attrs.get('car')
        if request and car:
            if self.instance is None:  # Creating new review
                if Review.objects.filter(user=request.user, car=car).exists():
                    raise serializers.ValidationError('You have already reviewed this car.')
        return attrs
