import { NextRequest } from "next/server"

const BLOB_URL =
  process.env.JDAWGINATOR_SET_BLOB_URL ??
  "https://9uqry14qjeuih8ft.private.blob.vercel-storage.com/jdawginator_set_zeroshot_fullsong.mp3"

async function proxyAudio(request: NextRequest, method: "GET" | "HEAD") {
  const token = process.env.BLOB_READ_WRITE_TOKEN
  if (!token) {
    return new Response(null, {
      status: 307,
      headers: { location: "/jdawginator/set.mp3" },
    })
  }

  const upstreamHeaders = new Headers({
    Authorization: `Bearer ${token}`,
  })
  const range = request.headers.get("range")
  if (range) upstreamHeaders.set("range", range)
  const ifNoneMatch = request.headers.get("if-none-match")
  if (ifNoneMatch) upstreamHeaders.set("if-none-match", ifNoneMatch)

  const upstream = await fetch(BLOB_URL, {
    method,
    headers: upstreamHeaders,
    cache: "no-store",
  })

  if (upstream.status === 304) {
    return new Response(null, { status: 304 })
  }

  if (!upstream.ok && upstream.status !== 206) {
    return new Response("Unable to load audio stream", { status: upstream.status })
  }

  const responseHeaders = new Headers()
  for (const key of [
    "content-type",
    "content-length",
    "content-range",
    "accept-ranges",
    "etag",
    "last-modified",
  ]) {
    const val = upstream.headers.get(key)
    if (val) responseHeaders.set(key, val)
  }
  if (!responseHeaders.has("content-type")) {
    responseHeaders.set("content-type", "audio/mpeg")
  }
  if (!responseHeaders.has("accept-ranges")) {
    responseHeaders.set("accept-ranges", "bytes")
  }
  responseHeaders.set("cache-control", "public, max-age=3600")

  return new Response(method === "HEAD" ? null : upstream.body, {
    status: upstream.status,
    headers: responseHeaders,
  })
}

export function GET(request: NextRequest) {
  return proxyAudio(request, "GET")
}

export function HEAD(request: NextRequest) {
  return proxyAudio(request, "HEAD")
}
