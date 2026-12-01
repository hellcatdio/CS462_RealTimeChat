from __future__ import annotations

from datetime import datetime, timezone
from typing import Any
from fastapi import FastAPI, WebSocket, WebSocketDisconnect


app = FastAPI(title="CS 462 Real-Time Chat Server")


class ConnectionManager:
    """Tracks active WebSocket connections, organized by chat room."""

    def __init__(self) -> None:
        self.rooms: dict[str, dict[WebSocket, str]] = {}

    async def connect(self, websocket: WebSocket, username: str, room: str) -> None:
        await websocket.accept()
        self.rooms.setdefault(room, {})[websocket] = username

    def disconnect(self, websocket: WebSocket, room: str) -> str | None:
        room_connections = self.rooms.get(room)
        if not room_connections:
            return None

        username = room_connections.pop(websocket, None)
        if not room_connections:
            self.rooms.pop(room, None)
        return username

    def get_users(self, room: str) -> list[str]:
        return sorted(self.rooms.get(room, {}).values(), key=str.lower)

    async def send_to_room(self, room: str, message: dict[str, Any]) -> None:
        connections = list(self.rooms.get(room, {}).keys())
        disconnected: list[WebSocket] = []

        for connection in connections:
            try:
                await connection.send_json(message)
            except Exception:
                disconnected.append(connection)

        # Remove sockets that could no longer receive data.
        for connection in disconnected:
            self.disconnect(connection, room)


manager = ConnectionManager()


async def broadcast_users(room: str) -> None:
    await manager.send_to_room(
        room,
        {
            "type": "users",
            "room": room,
            "users": manager.get_users(room),
        },
    )


@app.get("/")
async def home() -> dict[str, str]:
    return {
        "application": "CS 462 Real-Time Network Chat",
        "status": "running",
        "websocket": "/ws/{username}/{room}",
    }


@app.websocket("/ws/{username}/{room}")
async def chat_endpoint(websocket: WebSocket, username: str, room: str) -> None:
    # Keep the initial version simple and prevent blank/oversized identifiers.
    username = username.strip()[:24]
    room = room.strip().lower()[:24]

    if not username or not room:
        await websocket.close(code=1008, reason="Username and room are required")
        return

    await manager.connect(websocket, username, room)

    await manager.send_to_room(
        room,
        {
            "type": "system",
            "text": f"{username} joined #{room}.",
            "timestamp": datetime.now(timezone.utc).isoformat(),
        },
    )
    await broadcast_users(room)

    try:
        while True:
            payload = await websocket.receive_json()

            if not isinstance(payload, dict) or payload.get("type") != "message":
                continue

            text = str(payload.get("text", "")).strip()
            if not text:
                continue

            # Limit message size for this initial classroom implementation.
            text = text[:2000]

            await manager.send_to_room(
                room,
                {
                    "type": "message",
                    "username": username,
                    "room": room,
                    "text": text,
                    "timestamp": datetime.now(timezone.utc).isoformat(),
                },
            )

    except WebSocketDisconnect:
        pass
    except Exception as error:
        # Log unexpected connection errors in the server terminal.
        print(f"Connection error for {username} in #{room}: {error}")
    finally:
        departed_username = manager.disconnect(websocket, room)
        if departed_username is not None:
            await manager.send_to_room(
                room,
                {
                    "type": "system",
                    "text": f"{departed_username} left #{room}.",
                    "timestamp": datetime.now(timezone.utc).isoformat(),
                },
            )
            await broadcast_users(room)
