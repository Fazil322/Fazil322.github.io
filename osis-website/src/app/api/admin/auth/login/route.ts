import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { SignJWT } from 'jose'
import bcrypt from 'bcryptjs'

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'your-secret-key-change-this'
)

export async function POST(request: NextRequest) {
  try {
    const { code } = await request.json()

    if (!code) {
      return NextResponse.json(
        { error: 'Kode admin diperlukan' },
        { status: 400 }
      )
    }

    // Get admin codes from database
    const supabase = createServerSupabaseClient()
    const { data: adminCodes, error } = await supabase
      .from('admin_codes')
      .select('hashed_code')
      .eq('is_active', true)

    if (error || !adminCodes || adminCodes.length === 0) {
      console.error('Database error:', error)
      return NextResponse.json(
        { error: 'Kode admin tidak valid' },
        { status: 401 }
      )
    }

    // Check if provided code matches any hashed code
    let isValid = false
    for (const record of adminCodes) {
      try {
        if (await bcrypt.compare(code, record.hashed_code)) {
          isValid = true
          break
        }
      } catch (err) {
        console.error('Bcrypt compare error:', err)
      }
    }

    if (!isValid) {
      return NextResponse.json(
        { error: 'Kode admin salah' },
        { status: 401 }
      )
    }

    // Generate JWT token (expires in 15 minutes)
    const token = await new SignJWT({ role: 'admin' })
      .setProtectedHeader({ alg: 'HS256' })
      .setIssuedAt()
      .setExpirationTime('15m')
      .sign(JWT_SECRET)

    // Set httpOnly cookie
    const response = NextResponse.json({
      success: true,
      message: 'Login berhasil',
    })

    response.cookies.set('admin_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 900, // 15 minutes
      path: '/',
    })

    return response
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
