'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'

export default function CourseDetailPage() {
  const { courseId } = useParams()
  const router = useRouter()
  const [course, setCourse] = useState<any>(null)
  const [lessons, setLessons] = useState<any[]>([])
  const [enrolled, setEnrolled] = useState(false)

  useEffect(() => {
    const load = async () => {
      const { data: course } = await supabase
        .from('courses')
        .select('*')
        .eq('id', courseId)
        .single()

      setCourse(course)

      const { data: lessons } = await supabase
        .from('lessons')
        .select('id, title, position')
        .eq('course_id', courseId)
        .eq('published', true)
        .order('position')

      setLessons(lessons ?? [])

      const { data: session } = await supabase.auth.getSession()
      if (session.session) {
        const { data: enrollment } = await supabase
          .from('enrollments')
          .select('id')
          .eq('course_id', courseId)
          .single()

        setEnrolled(!!enrollment)
      }
    }

    load()
  }, [])

  if (!course) return <p>Loading...</p>

  return (
    <div style={{ padding: 40 }}>
      <h1>{course.title}</h1>
      <p>{course.description}</p>

      {!enrolled && course.price > 0 && (
        <button onClick={() => router.push('/login')}>
          Login to enroll
        </button>
      )}

      <h2>Lessons</h2>

      {lessons.map((lesson) => (
        <div key={lesson.id}>
          {enrolled ? (
            <Link href={`/courses/${courseId}/lessons/${lesson.id}`}>
              {lesson.title}
            </Link>
          ) : (
            <span>{lesson.title} (locked)</span>
          )}
        </div>
      ))}
    </div>
  )
}
