export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { neon } from '@neondatabase/serverless';
import { auth } from '@/lib/auth/server';

const sql = neon(process.env.DATABASE_URL!);

export async function GET() {
  const { data: session } = await auth.getSession();
  if (!session?.user) return NextResponse.json({ credits: 0 });

  const userId = session.user.id;
  const rows = await sql`SELECT credits FROM user_credits WHERE user_id = ${userId}`;

  if (rows.length === 0) {
    await sql`INSERT INTO user_credits (user_id, credits) VALUES (${userId}, 5)`;
    return NextResponse.json({ credits: 5 });
  }

  return NextResponse.json({ credits: rows[0].credits });
}