from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    app_name: str = "Shortly API"
    database_url: str = "postgresql+psycopg2://postgres:postgres@localhost:5432/url_shortener"
    redis_url: str = "redis://localhost:6379/0"
    secret_key: str = "CHANGE-ME-IN-ENVIRONMENT"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 1440
    frontend_origin: str = "http://localhost:5173"
    public_base_url: str = "http://localhost:8000"
    short_code_length: int = 6
    cache_ttl_seconds: int = 3600
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

settings = Settings()
