'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useRouter } from 'next/navigation'

export default function DashboardPage() {
  const router = useRouter()
  const [email, setEmail] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

useEffect(() => {
  supabase.auth.getSession().then(({ data }) => {
    if (!data.session) {
      router.replace('/login')
    } else {
      setEmail(data.session.user.email ?? '')
      setLoading(false)
    }
  })
}, [])


  if (loading) return <p>Loading...</p>

  return (
    <div style={{ padding: 40 }}>
      <h1>Dashboard</h1>
      <p>Logged in as {email}</p>
    </div>
  )
}
