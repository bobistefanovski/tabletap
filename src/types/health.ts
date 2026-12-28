// The shape of the data that GET /api/health returns.
// The Route Handler and the frontend both use this type, so they always agree.
export interface HealthResponse {
  status: 'ok'
  time: string
}
