// src/lib/adminGuard.ts
import { supabase } from '@/lib/supabaseClient'

export async function requireAdmin(): Promise<boolean> {
  const { data, error } = await supabase.auth.getSession()

  if (error || !data.session) {
    return false
  }

  const userId = data.session.user.id

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', userId)
    .single()

  if (profileError || !profile) {
    return false
  }

  return profile.role === 'admin'
}
