import secrets

from django.contrib.auth import authenticate
from django.contrib.auth.models import User

from shop.models import AuthToken


def serialize_user(user):
    return {
        'id': user.id,
        'username': user.username,
        'email': user.email,
    }


def get_user_by_token(token):
    if not token:
        return None

    try:
        return AuthToken.objects.select_related('user').get(key=token).user
    except AuthToken.DoesNotExist:
        return None


def create_token(user):
    token, _ = AuthToken.objects.get_or_create(
        user=user,
        defaults={'key': secrets.token_hex(32)},
    )
    return token.key


def register_user(username, email, password):
    if User.objects.filter(username=username).exists():
        raise ValueError('Пользователь с таким именем уже существует')

    if User.objects.filter(email=email).exists():
        raise ValueError('Пользователь с таким email уже существует')

    user = User.objects.create_user(username=username, email=email, password=password)
    return user, create_token(user)


def login_user(username, password):
    user = authenticate(username=username, password=password)

    if user is None:
        raise ValueError('Неверный логин или пароль')

    return user, create_token(user)
