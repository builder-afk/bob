# Room & Flooring Visualizer: architecture

Page: `/virtual-staging/room-visualizer`. One room photo, in which the floor and furniture change while the walls, ceiling, windows and light stay **identical, pixel for pixel**.

There are two ways to get a picture:

| | Sample rooms | Visitor's own photo |
| --- | --- | --- |
| Made by | `visualizer-api/scripts/build_demo.py`, in advance | The live pipeline below |
| Needs an API key | No | Yes (`FAL_KEY`) |
| Speed | Instant | Several model calls |

## Pipeline

```mermaid
flowchart TD
    U["Room photo<br/>(upload or URL)"] --> S

    subgraph seg ["POST /api/segment-room"]
        S["EVF-SAM2<br/>text prompts: floor, furniture, rug, decor"] --> C["Clean up: furniture wins overlaps,<br/>grows slightly, specks dropped"]
        C --> MF["floor mask"]
        C --> MU["furniture mask"]
        C --> ML["locked_background =<br/>everything in neither mask"]
    end

    subgraph gen ["POST /api/generate-variation"]
        D["Depth Anything V2"] --> E["Take the furniture out of the depth map:<br/>extend the floor plane beneath it"]
        E --> P1["Pass 1, floor<br/>FLUX.1 dev inpainting + Depth ControlNet<br/>mask: floor + furniture"]
        P1 --> K1["Lock background"]
        K1 --> P2["Pass 2, furniture<br/>FLUX.1 Fill pro<br/>mask: furniture + a strip of floor for shadows"]
        P2 --> K2["Lock background again"]
    end

    U --> D
    MF --> P1
    MU --> P1
    MU --> P2
    U -- original pixels --> K1
    U -- original pixels --> K2
    ML --> K2
    K2 --> R["Final PNG, same size as the original"]
```

## Which models, and why

All run on [fal.ai](https://fal.ai). IDs and inputs were checked against fal's OpenAPI schemas on 2026-12-23.

| Step | Model | Note |
| --- | --- | --- |
| Segmentation | `fal-ai/evf-sam` | SAM 2 driven by text prompts. fal does not host Grounded-SAM 2 or Mask2Former; this does the same job in one call. |
| Depth | `fal-ai/image-preprocessors/depth-anything/v2` | Relative inverse depth. |
| Pass 1 | `fal-ai/flux-general/inpainting` with `Shakker-Labs/FLUX.1-dev-ControlNet-Depth` | See below. |
| Pass 2 | `fal-ai/flux-pro/v1/fill` | Flux.1 Fill [pro]. |

**Flux.1 Fill [pro] cannot take a depth ControlNet.** Its inputs are a prompt, an image, a mask and output settings, with no control image. So pass 1, where the perspective of the tiles matters, runs on FLUX.1 [dev] inpainting, which does accept one. Pass 2 uses Fill [pro]: by then the floor is in the picture and is the model's own perspective reference.

## Data flow, step by step

1. **Upload.** The browser posts the photo to `/api/visualizer/segment-room` on the Next.js server, which rate-limits it and passes it to FastAPI. The Python server is never exposed, and the browser needs no extra CSP or CORS rules.
2. **Fix the original.** The photo is decoded once, turned upright and stored as a lossless PNG. "The original" means these pixels from here on.
3. **Segment.** Text prompts run in parallel, chosen by `room_type`: in a kitchen the fitted cabinets and island are not furniture, so "all furniture" is not asked for. Their masks are merged into `floor` and `furniture`, which never overlap. What is left is `locked_background`.
4. **Depth, with the furniture removed.** A raw depth map still contains the old sofa, and the ControlNet would draw it again. On a flat plane, inverse depth is linear in pixel coordinates, so a plane is fitted to the visible floor and extended beneath the furniture. Walls are filled in from around it.
5. **Pass 1.** The combined `floor + furniture` area is repainted as an empty room with the new tile, guided by that depth map.
6. **Pass 2.** Furniture is painted onto the pass 1 result. The mask includes a strip of floor around the furniture, so contact shadows have somewhere to fall.
7. **Background lock.** `lock_background` in `app/imaging.py` takes generated pixels inside the mask and original pixels outside it. The mask has a hard edge: feathering would blend generated colour into locked pixels. The seam is hidden from the other side instead, by cancelling the model's slight colour shift just inside the mask.
8. **Return.** A lossless PNG. Lossy output would alter locked pixels again.

Results are stored under names derived from their inputs. Trying new furniture on the same floor pays only for pass 2, and asking for the same pair again is free.

## Sample rooms

Living room, bedroom, kitchen, dining room, home office and covered patio. Each has photos from one fixed camera, empty and furnished, so only the floors are drawn. `demo_rooms.py` holds each room's camera, floor outline and rough hand traces; `build_demo.py` finds the bare floor by matching its grain against the empty photo, snaps the traces to real edges, compares each edge pixel with the floor and furniture colours beside it so that no strip of the old floor is left, then lays the tiles in perspective and relights them. The dining room has no "Empty room" choice, because its empty photo has built-in cabinets that the furnished ones lack.

## On screen

`RoomViewport` stacks every picture in one fixed-ratio frame. A new picture is decoded first, then fades in over the old one, which stays opaque beneath it, so the room never dips or flashes. Compare is a CSS clip of the original on top, positioned in percent so that the site's `html { zoom: 0.9 }` cannot shift it.

The sample rooms go one step further: their variations are transparent wherever the background is locked, so there the browser shows the base photo itself.

## Limits

- The lock is only as good as the masks. A lamp that segmentation misses stays in the picture, locked.
- With no furniture in the photo there is nowhere to place any, so only the floor changes (`furniture_applied: false`).
- A generation keeps one HTTP request open. The Next.js route allows 300 seconds, and a reverse proxy in front must allow as much.
- Stored images are deleted by age only when the API starts. Storage and the rate limit are per server, so running several needs shared storage.
- Image URLs are checked to be public before fetching. DNS that changes between the check and the fetch is not covered; restrict the server's outbound network if that matters.
