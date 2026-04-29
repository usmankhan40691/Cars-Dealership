from django.core.management.base import BaseCommand
from django.utils.text import slugify
from apps.cars.models import Car, Category


CAR_DATA = [
    # SUVs
    {'name': 'Apex Summit',     'brand': 'TerraDrive', 'cat': 'SUV',       'price': 42000, 'fuel': 'petrol',   'trans': 'automatic',    'mileage': '14 km/l',      'engine': '2.0L Turbo',    'seats': 7, 'year': 2024, 'featured': True},
    {'name': 'Terra Voyager',   'brand': 'Nova Motors','cat': 'SUV',       'price': 43800, 'fuel': 'petrol',   'trans': 'automatic',    'mileage': '14 km/l',      'engine': '2.0L Turbo',    'seats': 7, 'year': 2024, 'featured': False},
    {'name': 'Nova Ridge',      'brand': 'TerraDrive', 'cat': 'SUV',       'price': 45600, 'fuel': 'petrol',   'trans': 'automatic',    'mileage': '14 km/l',      'engine': '2.0L Turbo',    'seats': 7, 'year': 2024, 'featured': False},
    {'name': 'Orion Trail',     'brand': 'Nova Motors','cat': 'SUV',       'price': 47400, 'fuel': 'petrol',   'trans': 'automatic',    'mileage': '14 km/l',      'engine': '2.0L Turbo',    'seats': 7, 'year': 2024, 'featured': False},
    {'name': 'Atlas Pursuit',   'brand': 'TerraDrive', 'cat': 'SUV',       'price': 49200, 'fuel': 'petrol',   'trans': 'automatic',    'mileage': '14 km/l',      'engine': '2.0L Turbo',    'seats': 7, 'year': 2024, 'featured': True},
    {'name': 'Stratus Prime',   'brand': 'Nova Motors','cat': 'SUV',       'price': 51000, 'fuel': 'petrol',   'trans': 'automatic',    'mileage': '14 km/l',      'engine': '2.0L Turbo',    'seats': 7, 'year': 2024, 'featured': False},
    {'name': 'Cobalt Overland', 'brand': 'TerraDrive', 'cat': 'SUV',       'price': 52800, 'fuel': 'petrol',   'trans': 'automatic',    'mileage': '14 km/l',      'engine': '2.0L Turbo',    'seats': 7, 'year': 2024, 'featured': False},
    {'name': 'Pinnacle X',      'brand': 'Nova Motors','cat': 'SUV',       'price': 54600, 'fuel': 'petrol',   'trans': 'automatic',    'mileage': '14 km/l',      'engine': '2.0L Turbo',    'seats': 7, 'year': 2024, 'featured': False},
    {'name': 'Granite Ridge',   'brand': 'TerraDrive', 'cat': 'SUV',       'price': 56400, 'fuel': 'petrol',   'trans': 'automatic',    'mileage': '14 km/l',      'engine': '2.0L Turbo',    'seats': 7, 'year': 2024, 'featured': True},
    {'name': 'Sentinel LX',     'brand': 'Nova Motors','cat': 'SUV',       'price': 58200, 'fuel': 'petrol',   'trans': 'automatic',    'mileage': '14 km/l',      'engine': '2.0L Turbo',    'seats': 7, 'year': 2024, 'featured': False},
    # Sedans
    {'name': 'Regalia Sovereign','brand': 'Luxora',    'cat': 'Sedan',     'price': 31000, 'fuel': 'hybrid',   'trans': 'automatic',    'mileage': '19 km/l',      'engine': '1.8L Turbo',    'seats': 5, 'year': 2024, 'featured': True},
    {'name': 'Luxora Meridian', 'brand': 'Regalia',   'cat': 'Sedan',     'price': 32400, 'fuel': 'hybrid',   'trans': 'automatic',    'mileage': '19 km/l',      'engine': '1.8L Turbo',    'seats': 5, 'year': 2024, 'featured': False},
    {'name': 'Imperial Glide',  'brand': 'Luxora',    'cat': 'Sedan',     'price': 33800, 'fuel': 'hybrid',   'trans': 'automatic',    'mileage': '19 km/l',      'engine': '1.8L Turbo',    'seats': 5, 'year': 2024, 'featured': False},
    {'name': 'Velaris Executive','brand': 'Regalia',  'cat': 'Sedan',     'price': 35200, 'fuel': 'hybrid',   'trans': 'automatic',    'mileage': '19 km/l',      'engine': '1.8L Turbo',    'seats': 5, 'year': 2024, 'featured': False},
    {'name': 'Monarch Elite',   'brand': 'Luxora',    'cat': 'Sedan',     'price': 36600, 'fuel': 'hybrid',   'trans': 'automatic',    'mileage': '19 km/l',      'engine': '1.8L Turbo',    'seats': 5, 'year': 2024, 'featured': True},
    {'name': 'Aureus Classic',  'brand': 'Regalia',   'cat': 'Sedan',     'price': 38000, 'fuel': 'hybrid',   'trans': 'automatic',    'mileage': '19 km/l',      'engine': '1.8L Turbo',    'seats': 5, 'year': 2024, 'featured': False},
    {'name': 'Camber Luxe',     'brand': 'Luxora',    'cat': 'Sedan',     'price': 39400, 'fuel': 'hybrid',   'trans': 'automatic',    'mileage': '19 km/l',      'engine': '1.8L Turbo',    'seats': 5, 'year': 2024, 'featured': False},
    {'name': 'Sable Executive', 'brand': 'Regalia',   'cat': 'Sedan',     'price': 40800, 'fuel': 'hybrid',   'trans': 'automatic',    'mileage': '19 km/l',      'engine': '1.8L Turbo',    'seats': 5, 'year': 2024, 'featured': False},
    {'name': 'Helios Crest',    'brand': 'Luxora',    'cat': 'Sedan',     'price': 42200, 'fuel': 'hybrid',   'trans': 'automatic',    'mileage': '19 km/l',      'engine': '1.8L Turbo',    'seats': 5, 'year': 2024, 'featured': True},
    {'name': 'Crownline S',     'brand': 'Regalia',   'cat': 'Sedan',     'price': 43600, 'fuel': 'hybrid',   'trans': 'automatic',    'mileage': '19 km/l',      'engine': '1.8L Turbo',    'seats': 5, 'year': 2024, 'featured': False},
    # Hatchbacks
    {'name': 'Metro Swift',     'brand': 'Metroline', 'cat': 'Hatchback',  'price': 18000, 'fuel': 'petrol',  'trans': 'manual',       'mileage': '22 km/l',      'engine': '1.2L i-VTEC',   'seats': 5, 'year': 2024, 'featured': True},
    {'name': 'CitiQ Compact',   'brand': 'CityDrive', 'cat': 'Hatchback',  'price': 19000, 'fuel': 'petrol',  'trans': 'manual',       'mileage': '22 km/l',      'engine': '1.2L i-VTEC',   'seats': 5, 'year': 2024, 'featured': False},
    {'name': 'Urbanite One',    'brand': 'Metroline', 'cat': 'Hatchback',  'price': 20000, 'fuel': 'petrol',  'trans': 'manual',       'mileage': '22 km/l',      'engine': '1.2L i-VTEC',   'seats': 5, 'year': 2024, 'featured': False},
    {'name': 'Breeze Hatch',    'brand': 'CityDrive', 'cat': 'Hatchback',  'price': 21000, 'fuel': 'petrol',  'trans': 'manual',       'mileage': '22 km/l',      'engine': '1.2L i-VTEC',   'seats': 5, 'year': 2024, 'featured': False},
    {'name': 'Nimble GT',       'brand': 'Metroline', 'cat': 'Hatchback',  'price': 22000, 'fuel': 'petrol',  'trans': 'manual',       'mileage': '22 km/l',      'engine': '1.2L i-VTEC',   'seats': 5, 'year': 2024, 'featured': True},
    {'name': 'PocketRunner',    'brand': 'CityDrive', 'cat': 'Hatchback',  'price': 23000, 'fuel': 'petrol',  'trans': 'manual',       'mileage': '22 km/l',      'engine': '1.2L i-VTEC',   'seats': 5, 'year': 2024, 'featured': False},
    {'name': 'Vela Compact',    'brand': 'Metroline', 'cat': 'Hatchback',  'price': 24000, 'fuel': 'petrol',  'trans': 'manual',       'mileage': '22 km/l',      'engine': '1.2L i-VTEC',   'seats': 5, 'year': 2024, 'featured': False},
    {'name': 'Orbit Hatch',     'brand': 'CityDrive', 'cat': 'Hatchback',  'price': 25000, 'fuel': 'petrol',  'trans': 'manual',       'mileage': '22 km/l',      'engine': '1.2L i-VTEC',   'seats': 5, 'year': 2024, 'featured': False},
    {'name': 'Pulse Mini',      'brand': 'Metroline', 'cat': 'Hatchback',  'price': 26000, 'fuel': 'petrol',  'trans': 'manual',       'mileage': '22 km/l',      'engine': '1.2L i-VTEC',   'seats': 5, 'year': 2024, 'featured': True},
    {'name': 'Sprinter S',      'brand': 'CityDrive', 'cat': 'Hatchback',  'price': 27000, 'fuel': 'petrol',  'trans': 'manual',       'mileage': '22 km/l',      'engine': '1.2L i-VTEC',   'seats': 5, 'year': 2024, 'featured': False},
    # Electric
    {'name': 'Volt Prime',      'brand': 'NeoEV',     'cat': 'Electric',   'price': 50000, 'fuel': 'electric','trans': 'single-speed', 'mileage': '540 km range', 'engine': 'Dual Motor EV', 'seats': 5, 'year': 2024, 'featured': True},
    {'name': 'Electra Nova',    'brand': 'Electra',   'cat': 'Electric',   'price': 52200, 'fuel': 'electric','trans': 'single-speed', 'mileage': '540 km range', 'engine': 'Dual Motor EV', 'seats': 5, 'year': 2024, 'featured': False},
    {'name': 'Neo Glide',       'brand': 'NeoEV',     'cat': 'Electric',   'price': 54400, 'fuel': 'electric','trans': 'single-speed', 'mileage': '540 km range', 'engine': 'Dual Motor EV', 'seats': 5, 'year': 2024, 'featured': False},
    {'name': 'Aurora EV',       'brand': 'Electra',   'cat': 'Electric',   'price': 56600, 'fuel': 'electric','trans': 'single-speed', 'mileage': '540 km range', 'engine': 'Dual Motor EV', 'seats': 5, 'year': 2024, 'featured': False},
    {'name': 'Zenith Spark',    'brand': 'NeoEV',     'cat': 'Electric',   'price': 58800, 'fuel': 'electric','trans': 'single-speed', 'mileage': '540 km range', 'engine': 'Dual Motor EV', 'seats': 5, 'year': 2024, 'featured': True},
    {'name': 'Quantum Drive',   'brand': 'Electra',   'cat': 'Electric',   'price': 61000, 'fuel': 'electric','trans': 'single-speed', 'mileage': '540 km range', 'engine': 'Dual Motor EV', 'seats': 5, 'year': 2024, 'featured': False},
    {'name': 'Pulse EV',        'brand': 'NeoEV',     'cat': 'Electric',   'price': 63200, 'fuel': 'electric','trans': 'single-speed', 'mileage': '540 km range', 'engine': 'Dual Motor EV', 'seats': 5, 'year': 2024, 'featured': False},
    {'name': 'Eclipse R',       'brand': 'Electra',   'cat': 'Electric',   'price': 65400, 'fuel': 'electric','trans': 'single-speed', 'mileage': '540 km range', 'engine': 'Dual Motor EV', 'seats': 5, 'year': 2024, 'featured': False},
    {'name': 'Arc Vector',      'brand': 'NeoEV',     'cat': 'Electric',   'price': 67600, 'fuel': 'electric','trans': 'single-speed', 'mileage': '540 km range', 'engine': 'Dual Motor EV', 'seats': 5, 'year': 2024, 'featured': True},
    {'name': 'Helix EV',        'brand': 'Electra',   'cat': 'Electric',   'price': 69800, 'fuel': 'electric','trans': 'single-speed', 'mileage': '540 km range', 'engine': 'Dual Motor EV', 'seats': 5, 'year': 2024, 'featured': False},
]


class Command(BaseCommand):
    help = 'Seed the database with 40 sample cars'

    def handle(self, *args, **kwargs):
        # Create categories
        cat_names = ['SUV', 'Sedan', 'Hatchback', 'Electric']
        categories = {}
        for name in cat_names:
            cat, created = Category.objects.get_or_create(
                name=name,
                defaults={'slug': slugify(name), 'description': f'{name} vehicles'}
            )
            categories[name] = cat
            if created:
                self.stdout.write(f'  Created category: {name}')

        # Create cars
        created_count = 0
        for d in CAR_DATA:
            car, created = Car.objects.get_or_create(
                name=d['name'],
                brand=d['brand'],
                defaults={
                    'category': categories[d['cat']],
                    'price': d['price'],
                    'description': f"Premium {d['cat']} with modern features and exceptional performance.",
                    'year': d['year'],
                    'mileage': d['mileage'],
                    'fuel_type': d['fuel'],
                    'transmission': d['trans'],
                    'engine': d['engine'],
                    'seats': d['seats'],
                    'color': 'Midnight Black',
                    'condition': 'new',
                    'is_available': True,
                    'is_featured': d['featured'],
                }
            )
            if created:
                created_count += 1

        self.stdout.write(self.style.SUCCESS(
            f'\n✅ Done! Created {created_count} cars and {len(cat_names)} categories.'
        ))
