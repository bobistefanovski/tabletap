import { configureStore } from '@reduxjs/toolkit'
import { api } from './api'

// A function that creates the store, not one shared store: on the server, every request needs its own,
// otherwise one user could see the data of another user.
export const makeStore = () =>
  configureStore({
    reducer: {
      // The place where RTK Query keeps the data it has fetched.
      [api.reducerPath]: api.reducer,
    },
    // The middleware does the RTK Query work: fetching, caching and refetching.
    middleware: getDefaultMiddleware => getDefaultMiddleware().concat(api.middleware),
  })
