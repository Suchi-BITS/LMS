'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { requireAdmin } from '@/lib/adminGuard'

export default function AdminGuard({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const [allowed, setAllowed] = useState(false)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    requireAdmin().then((ok) => {
      if (!ok) {
        router.replace('/dashboard')
      } else {
        setAllowed(true)
      }
      setChecking(false)
    })
  }, [router])

  if (checking) {
    return <p>Checking admin access…</p>
  }

  if (!allowed) {
    return null
  }

  return <>{children}</>
}
