"""Entry point: `uvicorn main:app --reload --port 8000`, or `python main.py`."""

import uvicorn
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

from app.config import Settings, get_settings
from app.errors import register_error_handlers
from app.provider import FalProvider
from app.routes import router
from app.storage import FILES_ROUTE, ImageStore


def create_app(settings: Settings) -> FastAPI:
    app = FastAPI(title="Room Visualizer API", version="1.0.0")
    store = ImageStore(
        settings.storage_dir, settings.public_base_url, settings.max_upload_bytes, settings.max_image_side
    )
    store.purge_older_than(settings.storage_ttl_hours)
    app.state.store = store
    app.state.provider = FalProvider(
        settings.fal_key.get_secret_value() if settings.fal_key else None, settings.provider_timeout_seconds
    )
    register_error_handlers(app)
    app.include_router(router)
    app.mount(FILES_ROUTE, StaticFiles(directory=settings.storage_dir), name="files")
    return app


app = create_app(get_settings())

if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8000)
