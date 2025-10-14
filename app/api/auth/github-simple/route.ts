import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const redirectTo = request.nextUrl.searchParams.get('redirectTo') || '/'
    
    // Use Supabase's built-in OAuth URL generation
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    
    if (!supabaseUrl || !supabaseAnonKey) {
      return NextResponse.json({ error: 'Supabase not configured' }, { status: 500 })
    }
    
    // Create the OAuth URL manually
    const redirectUrl = `${request.nextUrl.origin}/api/auth/callback?redirectTo=${encodeURIComponent(redirectTo)}`
    const oauthUrl = `${supabaseUrl}/auth/v1/authorize?provider=github&redirect_to=${encodeURIComponent(redirectUrl)}`
    
    console.log('Manual OAuth URL:', oauthUrl)
    
    return NextResponse.redirect(oauthUrl)
  } catch (error: any) {
    console.error('GitHub auth error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
