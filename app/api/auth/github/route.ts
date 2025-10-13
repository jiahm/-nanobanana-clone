import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  try {
    const supabase = createServerClient()
    
    // Get the redirect URL from query params or use default
    const redirectTo = request.nextUrl.searchParams.get('redirectTo') || '/'
    
    // Create GitHub OAuth URL
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'github',
      options: {
        redirectTo: `${request.nextUrl.origin}/api/auth/callback?redirectTo=${encodeURIComponent(redirectTo)}`
      }
    })

    if (error) {
      console.error('GitHub OAuth error:', error)
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    if (data.url) {
      return NextResponse.redirect(data.url)
    }

    return NextResponse.json({ error: 'Failed to create OAuth URL' }, { status: 500 })
  } catch (error: any) {
    console.error('GitHub auth error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
