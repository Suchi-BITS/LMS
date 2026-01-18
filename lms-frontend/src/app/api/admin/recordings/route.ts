import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(req: Request) {
  const formData = await req.formData()

  const file = formData.get('file') as File
  const batch_id = formData.get('batch_id') as string
  const lesson_id = formData.get('lesson_id') as string
  const title = formData.get('title') as string

  const path = `batch-${batch_id}/lesson-${lesson_id}/${Date.now()}-${file.name}`

  const { error: uploadError } = await supabase.storage
    .from('class-recordings')
    .upload(path, file)

  if (uploadError) {
    return NextResponse.json({ error: uploadError.message }, { status: 400 })
  }

  const { error: dbError } = await supabase.from('sessions').insert({
    batch_id,
    lesson_id,
    title,
    recording_path: path
  })

  if (dbError) {
    return NextResponse.json({ error: dbError.message }, { status: 400 })
  }

  return NextResponse.json({ success: true })
}
