'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import Link from 'next/link'

type Course = {
  id: string
  title: string
  description: string
  price: number
}

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([])

  useEffect(() => {
    supabase
      .from('courses')
      .select('id, title, description, price')
      .eq('published', true)
      .then(({ data }) => setCourses(data ?? []))
  }, [])

  return (
    <div style={{ padding: 40 }}>
      <h1>Courses</h1>

      {courses.map((course) => (
        <div key={course.id} style={{ border: '1px solid #ddd', padding: 16, marginBottom: 12 }}>
          <h3>{course.title}</h3>
          <p>{course.description}</p>
          <strong>₹{course.price}</strong>
          <br />
          <Link href={`/courses/${course.id}`}>View course</Link>
        </div>
      ))}
    </div>
  )
}
