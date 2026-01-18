'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { requirePaidMember } from '@/lib/paidGuard'

export default function PaidGuard({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const [allowed, setAllowed] = useState(false)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    requirePaidMember().then((ok) => {
      if (!ok) {
        router.replace('/pricing')
      } else {
        setAllowed(true)
      }
      setChecking(false)
    })
  }, [router])

  if (checking) {
    return <p>Checking membership…</p>
  }

  if (!allowed) {
    return null
  }

  return <>{children}</>
}
