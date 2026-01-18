'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useRouter } from 'next/navigation'

export default function NewCoursePage() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const router = useRouter()

  const createCourse = async () => {
    await supabase.from('courses').insert({
      title,
      description
    })

    router.push('/admin/courses')
  }

  return (
    <>
      <h1>Create Course</h1>
      <input placeholder="Title" onChange={(e) => setTitle(e.target.value)} />
      <br />
      <textarea placeholder="Description" onChange={(e) => setDescription(e.target.value)} />
      <br />
      <button onClick={createCourse}>Create</button>
    </>
  )
}
