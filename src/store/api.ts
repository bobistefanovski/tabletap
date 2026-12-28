import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { HealthResponse } from '@/types/health'

// The one RTK Query API of the app. Add every new endpoint here instead of calling createApi again.
export const api = createApi({
  reducerPath: 'api',
  // Every endpoint URL below starts with /api, which is where our Route Handlers live.
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  // Tags are labels for data in the cache. A query "provides" a tag. When a mutation "invalidates"
  // the same tag, RTK Query fetches that query again, so the page shows the new data.
  tagTypes: ['Health'],
  endpoints: builder => ({
    // <what the server returns, what the hook takes as its argument>
    getHealth: builder.query<HealthResponse, void>({
      query: () => '/health',
      providesTags: ['Health'],
    }),
  }),
})

// RTK Query creates one hook per endpoint: getHealth becomes useGetHealthQuery.
export const { useGetHealthQuery } = api
