from django.conf import settings
from django.core.exceptions import ObjectDoesNotExist
from django.http import FileResponse, JsonResponse
from django.shortcuts import get_object_or_404
from django.views.decorators.csrf import csrf_exempt

from shop.auth import get_request_user, read_json, require_auth
from shop.services.auth_service import login_user, register_user, serialize_user
from shop.services.order_service import create_order, list_orders, order_to_dict
from shop.services.product_service import (
    create_product,
    delete_product,
    get_product,
    list_categories,
    list_products,
    product_to_dict,
    update_product,
)


def health(request):
    return JsonResponse({'status': 'ok'})


@csrf_exempt
def register(request):
    if request.method != 'POST':
        return JsonResponse({'message': 'Метод не поддерживается'}, status=405)

    try:
        data = read_json(request)
        user, token = register_user(data['username'], data['email'], data['password'])
    except (KeyError, ValueError) as error:
        return JsonResponse({'message': str(error)}, status=400)

    return JsonResponse({'token': token, 'user': serialize_user(user)}, status=201)


@csrf_exempt
def login(request):
    if request.method != 'POST':
        return JsonResponse({'message': 'Метод не поддерживается'}, status=405)

    try:
        data = read_json(request)
        user, token = login_user(data['username'], data['password'])
    except (KeyError, ValueError) as error:
        return JsonResponse({'message': str(error)}, status=400)

    return JsonResponse({'token': token, 'user': serialize_user(user)})


@require_auth
def me(request):
    return JsonResponse({'user': serialize_user(request.shop_user)})


@csrf_exempt
def products(request):
    if request.method == 'GET':
        return JsonResponse([product_to_dict(product, request) for product in list_products()], safe=False)

    if request.method == 'POST':
        user = get_request_user(request)
        if user is None:
            return JsonResponse({'message': 'Требуется авторизация'}, status=401)

        try:
            product = create_product(read_json(request))
        except (KeyError, ValueError) as error:
            return JsonResponse({'message': str(error)}, status=400)

        return JsonResponse(product_to_dict(product, request), status=201)

    return JsonResponse({'message': 'Метод не поддерживается'}, status=405)


@csrf_exempt
def product_detail(request, product_id):
    product = get_object_or_404(list_products(), id=product_id)

    if request.method == 'GET':
        return JsonResponse(product_to_dict(product, request))

    user = get_request_user(request)
    if user is None:
        return JsonResponse({'message': 'Требуется авторизация'}, status=401)

    if request.method in ['PATCH', 'PUT']:
        try:
            updated_product = update_product(product, read_json(request))
        except ValueError as error:
            return JsonResponse({'message': str(error)}, status=400)

        return JsonResponse(product_to_dict(updated_product, request))

    if request.method == 'DELETE':
        delete_product(product)
        return JsonResponse({'status': 'deleted'})

    return JsonResponse({'message': 'Метод не поддерживается'}, status=405)


def product_image(request, product_id):
    try:
        product = get_product(product_id)
    except ObjectDoesNotExist:
        return JsonResponse({'message': 'Товар не найден'}, status=404)

    image_path = settings.BASE_DIR.parent / 'frontend' / 'src' / 'assets' / 'products' / product.image
    return FileResponse(open(image_path, 'rb'), content_type='image/png')


def categories(request):
    return JsonResponse(list_categories(), safe=False)


@csrf_exempt
def orders(request):
    if request.method == 'GET':
        return JsonResponse([order_to_dict(order) for order in list_orders()], safe=False)

    if request.method == 'POST':
        user = get_request_user(request)
        if user is None:
            return JsonResponse({'message': 'Требуется авторизация'}, status=401)

        try:
            order = create_order(read_json(request), user)
        except ValueError as error:
            return JsonResponse({'message': str(error)}, status=400)

        return JsonResponse(order_to_dict(order), status=201)

    return JsonResponse({'message': 'Метод не поддерживается'}, status=405)
