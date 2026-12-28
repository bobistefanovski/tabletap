import type { HealthResponse } from '@/types/health'

// This is a Route Handler: code that runs on the server, never in the browser.
// The folder path is the URL, and the function name is the HTTP method, so this answers GET /api/health.
export async function GET() {
  const body: HealthResponse = {
    status: 'ok',
    time: new Date().toISOString(),
  }

  return Response.json(body)
}
