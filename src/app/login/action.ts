'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

import { createClient } from '@/utils/supabase/server'

export async function login(formData: FormData) {
  // Validar variables de entorno
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    console.error('Missing Supabase environment variables')
    redirect('/error')
  }

  const supabase = await createClient()

  // type-casting here for convenience
  // in practice, you should validate your inputs
  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }

  // Validar datos de entrada
  if (!data.email || !data.password) {
    console.error('Missing email or password')
    redirect('/error')
  }

  console.log('Attempting login with email:', data.email)

  const { data: authData, error } = await supabase.auth.signInWithPassword(data)

  if (error) {
    console.error('Login error:', error.message)
    console.error('Login error details:', error)
    redirect('/error')
  }

  console.log('Login successful for user:', authData.user?.email)
  revalidatePath('/', 'layout')
  redirect('/dashboard')
}

export async function signup(formData: FormData) {
  // Validar variables de entorno
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    console.error('Missing Supabase environment variables')
    redirect('/error')
  }

  const supabase = await createClient()

  // type-casting here for convenience
  // in practice, you should validate your inputs
  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }

  // Validar datos de entrada
  if (!data.email || !data.password) {
    console.error('Missing email or password')
    redirect('/error')
  }

  console.log('Attempting signup with email:', data.email)

  const { data: signUpData, error: signUpError } = await supabase.auth.signUp(data)

  if (signUpError) {
    console.error('Signup error:', signUpError.message)
    console.error('Signup error details:', signUpError)
    redirect('/error')
  }

  console.log('Signup successful, user created:', signUpData.user?.email)

  // Redirigir a la página de confirmación en lugar de hacer login automático
  redirect('/confirm-email?email=' + encodeURIComponent(data.email))
}