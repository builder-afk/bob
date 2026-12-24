import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, createRateLimitResponse, getClientIp } from "@/lib/security/rateLimiter";

/**
 * Same-origin door to the Python visualizer API (`visualizer-api/`). It keeps that
 * server off the public internet, and needs no CORS or extra CSP hosts.
 */
const API_URL = process.env.VISUALIZER_API_URL || "http://localhost:8000";

/** A variation is two image-model calls and can sit in a queue. */
export const maxDuration = 300;

const ACTIONS = new Set(["segment-room", "generate-variation"]);
const FILE_NAME = /^[a-f0-9]{40}\.png$/;

async function forward(url: string, init: RequestInit): Promise<Response> {
  try {
    const response = await fetch(url, { ...init, cache: "no-store" });
    const headers = new Headers();
    const type = response.headers.get("content-type");
    if (type) headers.set("content-type", type);
    return new Response(response.body, { status: response.status, headers });
  } catch {
    return NextResponse.json(
      { code: "api_offline", detail: "The visualizer API is not running." },
      { status: 503 }
    );
  }
}

const notFound = () => NextResponse.json({ code: "not_found", detail: "Not found." }, { status: 404 });

export async function GET(request: NextRequest, { params }: RouteContext<"/api/visualizer/[...path]">) {
  const [folder, name, ...rest] = (await params).path;
  if (folder !== "files" || rest.length > 0 || !FILE_NAME.test(name ?? "")) return notFound();
  const response = await forward(`${API_URL}/files/${name}`, { signal: request.signal });
  // The name is a hash of the contents, so the picture never changes. It can show someone's home,
  // so only their own browser may keep it, not a shared cache.
  if (response.ok) response.headers.set("Cache-Control", "private, max-age=31536000, immutable");
  return response;
}

export async function POST(request: NextRequest, { params }: RouteContext<"/api/visualizer/[...path]">) {
  const [action, ...rest] = (await params).path;
  if (!ACTIONS.has(action) || rest.length > 0) return notFound();

  // Each call costs money at the image provider.
  const limit = checkRateLimit(`visualizer:${getClientIp(request)}`, { limit: 12 });
  if (!limit.allowed) return createRateLimitResponse(limit.resetSeconds);

  return forward(`${API_URL}/api/${action}`, {
    method: "POST",
    headers: { "content-type": request.headers.get("content-type") ?? "application/json" },
    body: await request.arrayBuffer(),
    signal: request.signal,
  });
}
