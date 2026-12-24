"""Settings, read from the environment or `visualizer-api/.env`."""

from functools import lru_cache
from pathlib import Path

from pydantic import Field, SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict

API_ROOT = Path(__file__).resolve().parent.parent


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=API_ROOT / ".env", extra="ignore", env_ignore_empty=True)

    fal_key: SecretStr | None = None
    public_base_url: str = "http://localhost:8000"
    storage_dir: Path = API_ROOT / "storage"
    storage_ttl_hours: int = Field(default=72, ge=1)
    max_upload_mb: int = Field(default=8, ge=1, le=50)
    max_image_side: int = Field(default=4096, ge=512)
    provider_timeout_seconds: int = Field(default=180, ge=10)

    @property
    def max_upload_bytes(self) -> int:
        return self.max_upload_mb * 1024 * 1024


@lru_cache
def get_settings() -> Settings:
    return Settings()
