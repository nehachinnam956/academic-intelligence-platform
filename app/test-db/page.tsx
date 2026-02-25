import { supabase } from '../lib/supabaseClient'

export default async function TestDB() {
  const { data, error } = await supabase
    .from('users')
    .select(`
      id,
      name,
      email,
      role,
      student_profile (
        department,
        semester,
        year
      )
    `)
    .eq('email', 'neha@test.com')
    .single()

  if (error) {
    return <pre>Error: {error.message}</pre>
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Student Data Fetched ✅</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  )
}
