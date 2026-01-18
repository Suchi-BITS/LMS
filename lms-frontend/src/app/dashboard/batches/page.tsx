'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import Link from 'next/link'

type Batch = {
  id: string
  name: string
  start_date: string | null
  end_date: string | null
}

type BatchEnrollmentRow = {
  batches: Batch[] | null
}

export default function MyBatchesPage() {
  const [batches, setBatches] = useState<Batch[]>([])

  useEffect(() => {
    const load = async () => {
      const { data: sessionData } = await supabase.auth.getSession()
      const session = sessionData.session
      if (!session) return

      const { data, error } = await supabase
        .from('batch_enrollments')
        .select(`
          batches (
            id,
            name,
            start_date,
            end_date
          )
        `)
        .eq('user_id', session.user.id)

      if (error || !data) return

      const enrolledBatches = (data as BatchEnrollmentRow[])
        .flatMap((row) => row.batches ?? [])

      setBatches(enrolledBatches)
    }

    load()
  }, [])

  return (
    <div style={{ padding: 40 }}>
      <h1>My Batches</h1>

      {batches.map((batch) => (
        <div
          key={batch.id}
          style={{ border: '1px solid #ddd', padding: 16, marginBottom: 12 }}
        >
          <h3>{batch.name}</h3>
          <p>
            {batch.start_date} → {batch.end_date}
          </p>
          <Link href={`/dashboard/batches/${batch.id}`}>
            View recordings
          </Link>
        </div>
      ))}
    </div>
  )
}
