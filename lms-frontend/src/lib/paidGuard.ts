import { supabase } from '@/lib/supabaseClient'

export async function requirePaidMember(): Promise<boolean> {
  const { data, error } = await supabase.auth.getSession()

  if (error || !data.session) {
    return false
  }

  const userId = data.session.user.id

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('role, membership_status, membership_expires_at')
    .eq('id', userId)
    .single()

  if (profileError || !profile) {
    return false
  }

  // Admin always allowed
  if (profile.role === 'admin') {
    return true
  }

  if (profile.membership_status !== 'paid') {
    return false
  }

  if (
    profile.membership_expires_at &&
    new Date(profile.membership_expires_at) < new Date()
  ) {
    return false
  }

  return true
}
