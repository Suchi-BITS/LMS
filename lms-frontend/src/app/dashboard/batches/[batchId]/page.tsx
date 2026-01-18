'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import Link from 'next/link'
import PaidGuard from '../../PaidGuard'

export default function BatchDetailPage({
  params,
}: {
  params: Promise<{ batchid: string }>
}) {
  const [sessions, setSessions] = useState<any[]>([])

  useEffect(() => {
    const load = async () => {
      const { batchid } = await params

      const { data } = await supabase
        .from('sessions')
        .select('id, title, session_date')
        .eq('batch_id', batchid)
        .order('session_date')

      setSessions(data ?? [])
    }

    load()
  }, [params])

  return (
    <PaidGuard>
      <div style={{ padding: 40 }}>
        <h1>Class Recordings</h1>

        {sessions.map((s) => (
          <div key={s.id} style={{ marginBottom: 12 }}>
            <strong>{s.title}</strong> — {s.session_date}
            <br />
            <Link
              href={`/dashboard/batches/${s.batch_id}/sessions/${s.id}`}
            >
              Watch recording
            </Link>
          </div>
        ))}
      </div>
    </PaidGuard>
  )
}
