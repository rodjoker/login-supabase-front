export default function DebugPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Debug Information</h1>
        
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Environment Variables</h2>
          <div className="space-y-2">
            <div>
              <strong>NEXT_PUBLIC_SUPABASE_URL:</strong> 
              <span className="ml-2 text-gray-600">
                {process.env.NEXT_PUBLIC_SUPABASE_URL || 'NOT SET'}
              </span>
            </div>
            <div>
              <strong>NEXT_PUBLIC_SUPABASE_ANON_KEY:</strong> 
              <span className="ml-2 text-gray-600">
                {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? 
                  `${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY.substring(0, 20)}...` : 
                  'NOT SET'
                }
              </span>
            </div>
            <div>
              <strong>NEXT_PUBLIC_SITE_URL:</strong> 
              <span className="ml-2 text-gray-600">
                {process.env.NEXT_PUBLIC_SITE_URL || 'NOT SET'}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Instructions</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-red-600">If variables are NOT SET:</h3>
              <ol className="list-decimal list-inside space-y-1 text-sm">
                <li>Create a file called <code>.env.local</code> in your project root</li>
                <li>Add the following content:</li>
                <li><code>NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co</code></li>
                <li><code>NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here</code></li>
                <li><code>NEXT_PUBLIC_SITE_URL=http://localhost:3000</code></li>
                <li>Restart your development server</li>
              </ol>
            </div>
            
            <div>
              <h3 className="font-semibold text-green-600">To get your Supabase credentials:</h3>
              <ol className="list-decimal list-inside space-y-1 text-sm">
                <li>Go to your Supabase project dashboard</li>
                <li>Click on Settings → API</li>
                <li>Copy the Project URL and anon/public key</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
