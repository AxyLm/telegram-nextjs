'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import React, { type ReactNode } from 'react'
import { NuqsAdapter } from 'nuqs/adapters/next/app'

import '@total-typescript/ts-reset';

const queryClient = new QueryClient()


function ContextProvider({ children, cookies }: { children: ReactNode; cookies: string | null }) {

  return (
    <QueryClientProvider client={queryClient}>
      <NuqsAdapter>{children}</NuqsAdapter>
    </QueryClientProvider>
  )
}

export default ContextProvider
