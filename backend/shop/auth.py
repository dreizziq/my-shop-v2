import json

from django.http import JsonResponse

from shop.services.auth_service import get_user_by_token


def read_json(request):
    try:
        return json.loads(request.body.decode('utf-8') or '{}')
    except json.JSONDecodeError:
        raise ValueError('Некорректный JSON')


def get_request_user(request):
    header = request.headers.get('Authorization', '')
    prefix = 'Token '

    if not header.startswith(prefix):
        return None

    return get_user_by_token(header.removeprefix(prefix).strip())


def require_auth(view):
    def wrapper(request, *args, **kwargs):
        user = get_request_user(request)

        if user is None:
            return JsonResponse({'message': 'Требуется авторизация'}, status=401)

        request.shop_user = user
        return view(request, *args, **kwargs)

    return wrapper
