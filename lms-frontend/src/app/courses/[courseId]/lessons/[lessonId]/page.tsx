'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useParams, useRouter } from 'next/navigation'

export default function LessonPage() {
  const { courseId, lessonId } = useParams()
  const router = useRouter()
  const [lesson, setLesson] = useState<any>(null)

  useEffect(() => {
    const load = async () => {
      const { data: session } = await supabase.auth.getSession()
      if (!session.session) {
        router.replace('/login')
        return
      }

      const { data: enrollment } = await supabase
        .from('enrollments')
        .select('id')
        .eq('course_id', courseId)
        .single()

      if (!enrollment) {
        router.replace(`/courses/${courseId}`)
        return
      }

      const { data: lesson } = await supabase
        .from('lessons')
        .select('*')
        .eq('id', lessonId)
        .single()

      setLesson(lesson)
    }

    load()
  }, [])

  if (!lesson) return <p>Loading...</p>

  return (
    <div style={{ padding: 40 }}>
      <h1>{lesson.title}</h1>
      <p>{lesson.description}</p>

      {/* Replace later with video/pdf */}
      <div style={{ marginTop: 20 }}>
        Lesson content goes here
      </div>
    </div>
  )
}
