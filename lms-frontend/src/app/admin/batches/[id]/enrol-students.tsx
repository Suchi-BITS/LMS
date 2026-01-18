'use client'

import { useParams } from 'next/navigation'

export default function EnrollStudents() {
  const { id: batch_id } = useParams()

  async function enrollStudent(user_id: string) {
    const res = await fetch('/api/admin/enrollments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        user_id,
        batch_id
      })
    })

    if (!res.ok) {
      alert('Enrollment failed')
    } else {
      alert('Student enrolled')
    }
  }

  return (
    <div>
      <h2>Enroll Student</h2>

      {/* TEMP UI for testing */}
      <button onClick={() => enrollStudent('test-user-id')}>
        Enroll Test User
      </button>
    </div>
  )
}
