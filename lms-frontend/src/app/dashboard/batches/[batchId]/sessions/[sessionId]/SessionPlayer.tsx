'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useRouter } from 'next/navigation'

type Props = {
  batchId: string
  sessionId: string
}

export default function SessionPlayer({ batchId, sessionId }: Props) {
  const router = useRouter()

  const [videoUrl, setVideoUrl] = useState<string | null>(null)
  const [title, setTitle] = useState<string>('')

  useEffect(() => {
    const load = async () => {
      // 1️⃣ Auth check
      const { data: auth } = await supabase.auth.getSession()
      if (!auth.session) {
        router.replace('/login')
        return
      }

      // 2️⃣ Batch enrollment check
      const { data: enrollment } = await supabase
        .from('batch_enrollments')
        .select('id')
        .eq('batch_id', batchId)
        .eq('user_id', auth.session.user.id)
        .single()

      if (!enrollment) {
        router.replace('/dashboard/batches')
        return
      }

      // 3️⃣ Load session metadata
      const { data: sessionRow, error } = await supabase
        .from('sessions')
        .select('title, recording_path')
        .eq('id', sessionId)
        .single()

      if (error || !sessionRow) {
        router.replace('/dashboard/batches')
        return
      }

      setTitle(sessionRow.title)

      // 4️⃣ Generate signed video URL
      const { data: signed } = await supabase.storage
        .from('class-recordings')
        .createSignedUrl(sessionRow.recording_path, 3600)

      if (signed?.signedUrl) {
        setVideoUrl(signed.signedUrl)
      }
    }

    load()
  }, [batchId, sessionId, router])

  if (!videoUrl) {
    return <p>Loading recording…</p>
  }

  return (
    <div style={{ padding: 40 }}>
      <h1>{title}</h1>

      <video
        controls
        controlsList="nodownload"
        style={{ width: '100%', maxWidth: 900 }}
      >
        <source src={videoUrl} type="video/mp4" />
      </video>
    </div>
  )
}
