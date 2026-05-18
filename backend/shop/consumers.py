import json

from channels.generic.websocket import AsyncWebsocketConsumer


class NotificationConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        user = self.scope.get('user')

        if not user or not user.is_authenticated:
            await self.close(code=4401)
            return

        await self.accept()
        await self.send(text_data=json.dumps({
            'type': 'connected',
            'message': f'WebSocket подключен для {user.username}',
        }))

    async def receive(self, text_data=None, bytes_data=None):
        payload = json.loads(text_data or '{}')
        message = payload.get('message', 'Событие получено')

        await self.send(text_data=json.dumps({
            'type': 'notification',
            'message': message,
        }))
