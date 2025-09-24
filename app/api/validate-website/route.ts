import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const url = searchParams.get("url")

  if (!url) {
    return NextResponse.json({ exists: false, error: "URL parameter is required" }, { status: 400 })
  }

  try {
    // Try to fetch the website with a timeout
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 5000) // 5 second timeout

    const response = await fetch(url, {
      method: "HEAD", // Use HEAD to avoid downloading the full page
      signal: controller.signal,
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; WebsiteValidator/1.0)",
      },
    })

    clearTimeout(timeoutId)

    // Consider the website as existing if we get any response (even 4xx/5xx)
    // because it means the domain resolves and there's a server
    const exists = response.status < 500

    return NextResponse.json({
      exists,
      status: response.status,
      statusText: response.statusText,
    })
  } catch (error) {
    // If fetch fails (network error, timeout, etc.), assume website doesn't exist
    return NextResponse.json({
      exists: false,
      error: error instanceof Error ? error.message : "Unknown error",
    })
  }
}
