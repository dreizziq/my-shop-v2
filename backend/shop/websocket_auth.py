from urllib.parse import parse_qs

from channels.db import database_sync_to_async
from django.contrib.auth.models import AnonymousUser

from shop.services.auth_service import get_user_by_token


@database_sync_to_async
def get_user(token):
    return get_user_by_token(token) or AnonymousUser()


class TokenAuthMiddleware:
    def __init__(self, inner):
        self.inner = inner

    async def __call__(self, scope, receive, send):
        query = parse_qs(scope.get('query_string', b'').decode())
        token = (query.get('token') or [''])[0]
        scope['user'] = await get_user(token)
        return await self.inner(scope, receive, send)
