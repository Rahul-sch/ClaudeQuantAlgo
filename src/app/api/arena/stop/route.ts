import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json(
    {
      status: 'stopped',
      message: 'Arena simulation stopped',
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
