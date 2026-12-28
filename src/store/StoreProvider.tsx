'use client'

import { type ReactNode, useState } from 'react'
import { Provider } from 'react-redux'
import { makeStore } from './store'

interface StoreProviderProps {
  children: ReactNode
}

// Makes the Redux store available to every component inside it. It is used once, in src/app/layout.tsx.
export function StoreProvider({ children }: StoreProviderProps) {
  // useState calls makeStore only on the first render, so the store stays the same afterwards.
  const [store] = useState(makeStore)

  return <Provider store={store}>{children}</Provider>
}
