from django.urls import path

from . import views

urlpatterns = [
    path('health', views.health),
    path('auth/register', views.register),
    path('auth/login', views.login),
    path('auth/me', views.me),
    path('products', views.products),
    path('products/<int:product_id>/image', views.product_image),
    path('products/<int:product_id>', views.product_detail),
    path('categories', views.categories),
    path('orders', views.orders),
]
