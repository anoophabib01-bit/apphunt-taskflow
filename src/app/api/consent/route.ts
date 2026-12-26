import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    consent: false,
    timestamp: new Date().toISOString(),
  })
}

export async function POST(request: Request) {
  const body = await request.json()
  
  // In production, store consent in a cookie or database
  const consent = body.consent || false
  
  return NextResponse.json({
    success: true,
    consent,
    timestamp: new Date().toISOString(),
  })
}
