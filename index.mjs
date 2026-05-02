import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://jrsdjmhiknfalsjqambw.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Impyc2RqbWhpa25mYWxzanFhbWJ3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU5NDYwMTAsImV4cCI6MjA5MTUyMjAxMH0.CFeuODIrNksw2gwL_cLDUdNXK3pjP7hedDFZJCZw3lk'

const supabase = createClient(supabaseUrl, supabaseKey)

async function obtenerEstudiantes() {
  const { data, error } = await supabase
    .from('estudiantes')
    .select('*')

  if (error) {
    console.log('Error:', error)
  } else {
    console.log('Datos:', data)
  }
}

obtenerEstudiantes()

