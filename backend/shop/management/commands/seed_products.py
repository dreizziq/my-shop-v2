from django.core.management.base import BaseCommand

from shop.data import PRODUCTS
from shop.models import Product


class Command(BaseCommand):
    help = 'Load demo products into the database'

    def handle(self, *args, **options):
        for item in PRODUCTS:
            Product.objects.update_or_create(
                title=item['title'],
                defaults=item,
            )

        self.stdout.write(self.style.SUCCESS(f'Seeded {len(PRODUCTS)} products'))
