import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  try {
    const supabase = createServerClient()
    
    // Get the access token from cookies
    const accessToken = request.cookies.get('sb-access-token')?.value
    
    if (!accessToken) {
      return NextResponse.json({ user: null })
    }

    // Get user from the access token
    const { data: { user }, error } = await supabase.auth.getUser(accessToken)
    
    if (error) {
      console.error('Get user error:', error)
      return NextResponse.json({ user: null })
    }

    return NextResponse.json({ user })
  } catch (error: any) {
    console.error('Get user error:', error)
    return NextResponse.json({ user: null })
  }
}
