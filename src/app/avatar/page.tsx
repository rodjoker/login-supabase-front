import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import AvatarUpload from './avatar-upload'

export default async function AvatarPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Si no hay usuario autenticado, redirigir al login
  if (!user) {
    redirect('/login')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Configura tu Avatar
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Sube una foto de perfil para personalizar tu cuenta
          </p>
        </div>

        <div className="space-y-6">
          <AvatarUpload user={user} />
          
          <div className="text-center space-y-4">
            <a
              href="/account"
              className="inline-block bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              Continuar al Perfil
            </a>
            
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Puedes saltar este paso y configurar tu avatar más tarde
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
