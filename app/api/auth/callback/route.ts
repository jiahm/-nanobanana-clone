import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  try {
    const { searchParams, origin } = new URL(request.url)
    const code = searchParams.get('code')
    const redirectTo = searchParams.get('redirectTo') || '/'
    
    if (code) {
      const supabase = createServerClient()
      
      // Exchange the code for a session
      const { data, error } = await supabase.auth.exchangeCodeForSession(code)
      
      if (error) {
        console.error('Auth callback error:', error)
        return NextResponse.redirect(`${origin}/?error=${encodeURIComponent(error.message)}`)
      }

      if (data.session) {
        // Create response with redirect
        const response = NextResponse.redirect(`${origin}${redirectTo}`)
        
        // Set the session cookies
        const { access_token, refresh_token } = data.session
        response.cookies.set('sb-access-token', access_token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          maxAge: 60 * 60 * 24 * 7 // 7 days
        })
        
        response.cookies.set('sb-refresh-token', refresh_token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          maxAge: 60 * 60 * 24 * 30 // 30 days
        })
        
        return response
      }
    }

    return NextResponse.redirect(`${origin}/?error=No session created`)
  } catch (error: any) {
    console.error('Auth callback error:', error)
    return NextResponse.redirect(`${request.nextUrl.origin}/?error=${encodeURIComponent('Authentication failed')}`)
  }
}
