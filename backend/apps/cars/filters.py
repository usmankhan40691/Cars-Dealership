import django_filters
from .models import Car


class CarFilter(django_filters.FilterSet):
    min_price = django_filters.NumberFilter(field_name='price', lookup_expr='gte')
    max_price = django_filters.NumberFilter(field_name='price', lookup_expr='lte')
    brand = django_filters.CharFilter(field_name='brand', lookup_expr='icontains')
    category = django_filters.CharFilter(field_name='category__slug')
    fuel_type = django_filters.CharFilter(field_name='fuel_type')
    transmission = django_filters.CharFilter(field_name='transmission')
    year_min = django_filters.NumberFilter(field_name='year', lookup_expr='gte')
    year_max = django_filters.NumberFilter(field_name='year', lookup_expr='lte')
    condition = django_filters.CharFilter(field_name='condition')
    is_featured = django_filters.BooleanFilter(field_name='is_featured')

    class Meta:
        model = Car
        fields = ['brand', 'category', 'fuel_type', 'transmission', 'condition', 'is_featured']
