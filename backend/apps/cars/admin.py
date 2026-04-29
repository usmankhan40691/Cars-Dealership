from django.contrib import admin
from .models import Car, Category, CarImage


class CarImageInline(admin.TabularInline):
    model = CarImage
    extra = 1


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'slug']
    prepopulated_fields = {'slug': ('name',)}


@admin.register(Car)
class CarAdmin(admin.ModelAdmin):
    list_display = ['name', 'brand', 'category', 'price', 'year', 'fuel_type',
                    'transmission', 'is_available', 'is_featured', 'created_at']
    list_filter = ['category', 'fuel_type', 'transmission', 'condition', 'is_available', 'is_featured']
    search_fields = ['name', 'brand', 'description']
    list_editable = ['is_available', 'is_featured']
    inlines = [CarImageInline]
    ordering = ['-created_at']
