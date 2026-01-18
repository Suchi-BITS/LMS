'use client'

import { useEffect } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function TestPage() {
  useEffect(() => {
    supabase.auth.getSession().then(console.log)
  }, [])

  return <h1>Supabase Connected</h1>
}
