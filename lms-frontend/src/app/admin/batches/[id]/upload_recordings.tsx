'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'

export default function UploadRecordings() {
  const { id: batch_id } = useParams()
  const [file, setFile] = useState<File | null>(null)
  const [lessonId, setLessonId] = useState('')
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleUpload() {
    if (!file || !lessonId || !title) {
      alert('Missing fields')
      return
    }

    const formData = new FormData()
    formData.append('file', file)
    formData.append('batch_id', batch_id as string)
    formData.append('lesson_id', lessonId)
    formData.append('title', title)

    setLoading(true)

    const res = await fetch('/api/admin/recordings', {
      method: 'POST',
      body: formData
    })

    setLoading(false)

    if (!res.ok) {
      alert('Upload failed')
    } else {
      alert('Recording uploaded successfully')
    }
  }

  return (
    <div>
      <h2>Upload Recording</h2>

      <input
        type="text"
        placeholder="Lesson ID"
        value={lessonId}
        onChange={e => setLessonId(e.target.value)}
      />

      <input
        type="text"
        placeholder="Recording Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <input
        type="file"
        accept="video/*"
        onChange={e => setFile(e.target.files?.[0] || null)}
      />

      <button onClick={handleUpload} disabled={loading}>
        {loading ? 'Uploading...' : 'Upload'}
      </button>
    </div>
  )
}
