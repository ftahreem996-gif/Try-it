export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { neon } from '@neondatabase/serverless';
import { auth } from '@/lib/auth/server';

const sql = neon(process.env.DATABASE_URL!);

export async function GET() {
  try {
    const { data: session } = await auth.getSession();
    if (!session?.user) {
      return NextResponse.json({ error: 'Pehle login karein' }, { status: 401 });
    }

    const creations = await sql`
      SELECT id, result_image, created_at
      FROM creations
      WHERE user_id = ${session.user.id}
      ORDER BY created_at DESC
    `;

    return NextResponse.json({ creations });
  } catch (error) {
    console.error('Creations fetch error:', error);
    return NextResponse.json({ error: 'Creations load nahi ho sakin' }, { status: 500 });
  }
}