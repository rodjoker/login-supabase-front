'use client'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'

export default function ConfirmEmailPage() {
  const searchParams = useSearchParams()
  const email = searchParams.get('email')

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 text-center">
        <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          ¡Registro Exitoso!
        </h1>
        
        <div className="space-y-4 mb-8">
          <p className="text-gray-600 dark:text-gray-300">
            Tu cuenta ha sido creada. Ahora necesitas confirmar tu email:
          </p>
          
          {email && (
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
              <span className="font-medium text-gray-900 dark:text-white">
                {email}
              </span>
            </div>
          )}
          
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 text-left">
            <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
              Pasos para completar tu registro:
            </h3>
            <ol className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
              <li>1. 📧 Revisa tu bandeja de entrada</li>
              <li>2. 🔍 Busca el email de confirmación</li>
              <li>3. ✅ Haz clic en el enlace de confirmación</li>
              <li>4. 🔄 Regresa aquí para iniciar sesión</li>
            </ol>
          </div>
          
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-3">
            <p className="text-sm text-yellow-800 dark:text-yellow-200">
              💡 <strong>Consejo:</strong> Si no recibes el email, revisa tu carpeta de spam o solicita un nuevo enlace.
            </p>
          </div>
        </div>
        
        <div className="space-y-3">
          <Link
            href="/login"
            className="block w-full bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            Ir al Login
          </Link>
          
          <Link
            href="/"
            className="block w-full border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold py-3 px-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
          >
            Ir al Inicio
          </Link>
        </div>
      </div>
    </div>
  )
}
