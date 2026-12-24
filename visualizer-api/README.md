# Room visualizer API

FastAPI server behind `/virtual-staging/room-visualizer`. How it works: [docs/room-visualizer.md](../docs/room-visualizer.md).

## Run it

Needs Python 3.11 or newer. From this folder:

```bash
python3 -m venv .venv
```

```bash
.venv/bin/pip install -r requirements-dev.txt
```

```bash
cp .env.example .env   # then set FAL_KEY
```

```bash
.venv/bin/uvicorn main:app --reload --port 8000
```

Interactive API docs are at http://localhost:8000/docs. In a second terminal, run `npm run dev` from the repo root and open http://localhost:3000/virtual-staging/room-visualizer. If the API runs elsewhere, set `VISUALIZER_API_URL` in the root `.env.local` and `PUBLIC_BASE_URL` here.

## Endpoints

| | Send | Get |
| --- | --- | --- |
| `POST /api/segment-room` | Form data: an `image` file **or** an `image_url`, and optionally a `room_type`: `living-room` (default), `bedroom`, `kitchen`, `dining-room`, `home-office` or `patio` | URLs of the stored photo and the `floor`, `furniture` and `locked_background` masks |
| `POST /api/generate-variation` | JSON: `image_url`, `floor_mask_url`, `furniture_mask_url`, `tile_prompt`, `furniture_prompt`, optional `seed` | URL of the final image, aligned with the original |
| `GET /health` | | Whether a provider key is set |

Errors are always `{"code": "...", "detail": "..."}`.

## Tests

```bash
.venv/bin/python -m pytest
```

They need no key or network: fal.ai is replaced by a stand-in that repaints every pixel. `test_locked_background_is_identical_to_the_original` proves the locked ones come back unchanged.

## Sample rooms

```bash
.venv/bin/python scripts/build_demo.py            # all rooms, about two minutes
.venv/bin/python scripts/build_demo.py kitchen    # one room
```

Rebuilds the pre-generated pictures in `public/visualizer/` from the photos in `public/trick/`. No key needed. The rooms are described in `scripts/demo_rooms.py`; to add one, you need photos of it empty and furnished from the same camera position. Then list it in `lib/data/roomVisualizerData.ts`.
