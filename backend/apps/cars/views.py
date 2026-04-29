from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticatedOrReadOnly, IsAdminUser, AllowAny
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter
from .models import Car, Category, CarImage
from .serializers import (
    CarListSerializer, CarDetailSerializer, CarCreateSerializer,
    CategorySerializer, CarImageSerializer
)
from .filters import CarFilter


class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [AllowAny]
    lookup_field = 'slug'


class CarViewSet(viewsets.ModelViewSet):
    queryset = Car.objects.filter(is_available=True).select_related('category').prefetch_related('images', 'reviews')
    permission_classes = [IsAuthenticatedOrReadOnly]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_class = CarFilter
    search_fields = ['name', 'brand', 'description', 'category__name']
    ordering_fields = ['price', 'created_at', 'year', 'name']
    ordering = ['-created_at']

    def get_serializer_class(self):
        if self.action == 'list':
            return CarListSerializer
        if self.action in ['create', 'update', 'partial_update']:
            return CarCreateSerializer
        return CarDetailSerializer

    def get_permissions(self):
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [IsAdminUser()]
        return [AllowAny()]

    def get_serializer_context(self):
        context = super().get_serializer_context()
        context['request'] = self.request
        return context

    @action(detail=False, methods=['get'])
    def featured(self, request):
        featured = Car.objects.filter(is_featured=True, is_available=True)[:8]
        serializer = CarListSerializer(featured, many=True, context={'request': request})
        return Response(serializer.data)

    @action(detail=True, methods=['post'], permission_classes=[IsAdminUser])
    def upload_image(self, request, pk=None):
        car = self.get_object()
        image = request.FILES.get('image')
        if not image:
            return Response({'error': 'No image provided.'}, status=status.HTTP_400_BAD_REQUEST)
        is_primary = request.data.get('is_primary', False)
        if is_primary:
            car.images.update(is_primary=False)
        car_image = CarImage.objects.create(car=car, image=image, is_primary=is_primary)
        return Response(CarImageSerializer(car_image, context={'request': request}).data,
                        status=status.HTTP_201_CREATED)
