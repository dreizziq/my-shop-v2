from shop.models import Order


def order_to_dict(order):
    return {
        'id': order.id,
        'date': order.created_at.strftime('%d.%m.%Y, %H:%M:%S'),
        'total': order.total,
        'items': order.items,
        'customer': {
            'name': order.customer_name,
            'email': order.customer_email,
        },
    }


def list_orders():
    return Order.objects.all()


def create_order(data, user=None):
    customer = data.get('customer') or {}
    items = data.get('items') or []
    total = data.get('total')

    if not items or total is None:
        raise ValueError('Некорректные данные заказа')

    email = customer.get('email') or getattr(user, 'email', '')
    name = customer.get('name') or getattr(user, 'username', 'Покупатель')

    if not email:
        raise ValueError('Email покупателя обязателен')

    return Order.objects.create(
        customer_name=name,
        customer_email=email,
        total=total,
        items=items,
    )
