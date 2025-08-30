import Link from 'next/link'

export default function ErrorPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 text-center">
        <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        </div>
        
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Error de Autenticación
        </h1>
        
        <div className="space-y-4 mb-6">
          <p className="text-gray-600 dark:text-gray-300">
            Hubo un problema con el inicio de sesión o registro.
          </p>
          
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 text-left">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
              Posibles causas:
            </h3>
            <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
              <li>• Credenciales incorrectas</li>
              <li>• Email ya registrado</li>
              <li>• Contraseña muy débil</li>
              <li>• Problemas de conexión</li>
              <li>• Configuración de Supabase</li>
            </ul>
          </div>
          
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Revisa la consola del navegador para más detalles del error.
          </p>
        </div>
        
        <div className="space-y-3">
          <Link
            href="/login"
            className="block w-full bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            Volver al Login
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
