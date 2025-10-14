"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function DebugPage() {
  const [config, setConfig] = useState<any>(null)

  const checkConfig = async () => {
    try {
      const response = await fetch('/api/auth/user')
      const data = await response.json()
      setConfig({
        supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ? 'Set' : 'Missing',
        supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? 'Set' : 'Missing',
        serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY ? 'Set' : 'Missing',
        user: data.user
      })
    } catch (error) {
      setConfig({ error: error.message })
    }
  }

  return (
    <div className="container py-8">
      <h1 className="text-2xl font-bold mb-4">Supabase Configuration Debug</h1>
      
      <Card className="p-6 mb-4">
        <h2 className="text-lg font-semibold mb-2">Environment Variables</h2>
        <div className="space-y-2">
          <p>NEXT_PUBLIC_SUPABASE_URL: {process.env.NEXT_PUBLIC_SUPABASE_URL ? '✅ Set' : '❌ Missing'}</p>
          <p>NEXT_PUBLIC_SUPABASE_ANON_KEY: {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? '✅ Set' : '❌ Missing'}</p>
          <p>SUPABASE_SERVICE_ROLE_KEY: {process.env.SUPABASE_SERVICE_ROLE_KEY ? '✅ Set' : '❌ Missing'}</p>
        </div>
      </Card>

      <Card className="p-6 mb-4">
        <h2 className="text-lg font-semibold mb-2">Test Authentication</h2>
        <div className="space-y-2">
          <Button onClick={checkConfig}>Check Configuration</Button>
          <Button onClick={() => window.location.href = '/api/auth/github'}>
            Test GitHub OAuth
          </Button>
          <Button onClick={() => window.location.href = '/api/auth/github-simple'}>
            Test Simple OAuth
          </Button>
        </div>
      </Card>

      {config && (
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-2">Configuration Status</h2>
          <pre className="bg-gray-100 p-4 rounded text-sm overflow-auto">
            {JSON.stringify(config, null, 2)}
          </pre>
        </Card>
      )}

      <Card className="p-6 mt-4">
        <h2 className="text-lg font-semibold mb-2">Setup Instructions</h2>
        <div className="space-y-2 text-sm">
          <p>1. 确保在 Supabase Dashboard 中配置了 GitHub OAuth</p>
          <p>2. 在 GitHub 中创建 OAuth App，回调 URL 设置为：</p>
          <code className="bg-gray-100 p-1 rounded">http://localhost:3001/api/auth/callback</code>
          <p>3. 在 Supabase 中设置 Site URL 为：</p>
          <code className="bg-gray-100 p-1 rounded">http://localhost:3001</code>
          <p>4. 在 Supabase 中设置 Redirect URLs 为：</p>
          <code className="bg-gray-100 p-1 rounded">http://localhost:3001/api/auth/callback</code>
        </div>
      </Card>
    </div>
  )
}
