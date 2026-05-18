from django.db import models
from django.contrib.auth.models import User


class Product(models.Model):
    title = models.CharField(max_length=120)
    category = models.CharField(max_length=60)
    price = models.PositiveIntegerField()
    image = models.CharField(max_length=120)
    description = models.TextField()
    rating = models.DecimalField(max_digits=3, decimal_places=1)
    stock = models.PositiveIntegerField()
    brand = models.CharField(max_length=80)

    def __str__(self):
        return self.title


class Order(models.Model):
    customer_name = models.CharField(max_length=120)
    customer_email = models.EmailField()
    total = models.PositiveIntegerField()
    items = models.JSONField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'Order #{self.id}'


class AuthToken(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='shop_token')
    key = models.CharField(max_length=64, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f'Token for {self.user.username}'
