import { NextRequest, NextResponse } from 'next/server'
import { Redis } from '@upstash/redis'

const redis = Redis.fromEnv()

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address' },
        { status: 400 }
      )
    }

    const siteId = process.env.SITE_ID || 'sage-sessions'
    
    // Check if email already exists
    const existingEmails = await redis.lrange(`email_signups:${siteId}`, 0, -1)
    if (existingEmails.includes(email)) {
      return NextResponse.json(
        { error: 'This email is already registered' },
        { status: 409 }
      )
    }

    // Add email to list and increment counter
    await Promise.all([
      redis.rpush(`email_signups:${siteId}`, email),
      redis.incr(`email_signups_count:${siteId}`),
      // Add timestamp for analytics
      redis.hset(`email_signup_meta:${siteId}:${email}`, {
        timestamp: Date.now(),
        ip: request.ip || 'unknown',
        userAgent: request.headers.get('user-agent') || 'unknown'
      })
    ])

    return NextResponse.json(
      { success: true },
      { status: 200 }
    )
  } catch (error) {
    console.error('Signup error:', error)
    return NextResponse.json(
      { error: 'Internal server error. Please try again later.' },
      { status: 500 }
    )
  }
}