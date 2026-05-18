from shop.models import Product


def product_to_dict(product, request):
    return {
        'id': product.id,
        'title': product.title,
        'category': product.category,
        'price': product.price,
        'thumbnail': request.build_absolute_uri(f'/api/products/{product.id}/image'),
        'description': product.description,
        'rating': float(product.rating),
        'stock': product.stock,
        'brand': product.brand,
    }


def list_products():
    return Product.objects.all()


def get_product(product_id):
    return Product.objects.get(id=product_id)


def list_categories():
    return list(Product.objects.values_list('category', flat=True).distinct())


def create_product(data):
    return Product.objects.create(
        title=data['title'],
        category=data['category'],
        price=data['price'],
        image=data.get('image') or 'iphone-15-pro.png',
        description=data['description'],
        rating=data.get('rating', 4.5),
        stock=data.get('stock', 1),
        brand=data['brand'],
    )


def update_product(product, data):
    fields = ['title', 'category', 'price', 'image', 'description', 'rating', 'stock', 'brand']

    for field in fields:
        if field in data:
            setattr(product, field, data[field])

    product.save()
    return product


def delete_product(product):
    product.delete()
