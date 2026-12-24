"""Errors the API reports to its callers, always as `{"code", "detail"}`."""

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse


class VisualizerError(Exception):
    status_code = 500
    code = "internal_error"

    def __init__(self, detail: str) -> None:
        super().__init__(detail)
        self.detail = detail


class InvalidImage(VisualizerError):
    status_code = 422
    code = "invalid_image"


class FileTooLarge(VisualizerError):
    status_code = 413
    code = "file_too_large"


class NoFloorFound(VisualizerError):
    status_code = 422
    code = "no_floor_found"


class ContentRejected(VisualizerError):
    status_code = 422
    code = "content_rejected"


class ProviderNotConfigured(VisualizerError):
    status_code = 503
    code = "provider_not_configured"


class ProviderFailed(VisualizerError):
    status_code = 502
    code = "provider_failed"


class ProviderTimeout(VisualizerError):
    status_code = 504
    code = "provider_timeout"


def register_error_handlers(app: FastAPI) -> None:
    @app.exception_handler(VisualizerError)
    async def handle_visualizer_error(_: Request, error: VisualizerError) -> JSONResponse:
        return JSONResponse({"code": error.code, "detail": error.detail}, status_code=error.status_code)

    @app.exception_handler(RequestValidationError)
    async def handle_validation_error(_: Request, error: RequestValidationError) -> JSONResponse:
        problems = "; ".join(
            f"{'.'.join(str(part) for part in item['loc'][1:]) or 'body'}: {item['msg']}" for item in error.errors()
        )
        return JSONResponse({"code": "invalid_request", "detail": problems}, status_code=422)
