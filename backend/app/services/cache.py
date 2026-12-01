import json
import logging
import redis
from redis.exceptions import RedisError
from app.config import settings

log = logging.getLogger(__name__)
_client = None

def client():
    global _client
    if _client is None:
        _client = redis.Redis.from_url(settings.redis_url, decode_responses=True, socket_connect_timeout=1)
    return _client

def get_cached_url(code: str):
    try:
        raw = client().get(f"shortly:{code}")
        return json.loads(raw) if raw else None
    except (RedisError, ValueError) as exc:
        log.warning("Redis cache read failed: %s", exc)
        return None

def cache_url(code: str, url_id: int, original_url: str):
    try:
        value = json.dumps({"url_id": url_id, "original_url": original_url})
        client().setex(f"shortly:{code}", settings.cache_ttl_seconds, value)
    except RedisError as exc:
        log.warning("Redis cache write failed: %s", exc)

def delete_cached_url(code: str):
    try:
        client().delete(f"shortly:{code}")
    except RedisError as exc:
        log.warning("Redis cache invalidation failed: %s", exc)

def ping_redis() -> bool:
    try:
        return bool(client().ping())
    except RedisError:
        return False
