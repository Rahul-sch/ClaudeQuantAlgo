import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json(
    {
      status: 'started',
      message: 'Arena simulation started',
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
