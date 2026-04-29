from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/', include('apps.users.urls')),
    path('api/cars/', include('apps.cars.urls')),
    path('api/cart/', include('apps.cart.urls')),
    path('api/orders/', include('apps.orders.urls')),
    path('api/bookings/', include('apps.bookings.urls')),
    path('api/reviews/', include('apps.reviews.urls')),
    path('api/contact/', include('apps.contact.urls')),
    path('api/favorites/', include('apps.favorites.urls')),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
