import { NextResponse } from 'next/server';
import { describeServerError } from '@/lib/participant-server';
import { db } from '@/lib/server/firebase-admin';

export const dynamic = 'force-dynamic';

/** One tiny read, used by the error page to explain *why* a page failed (e.g. the daily database limit). */
export async function GET() {
  try {
    await db().collection('meta').doc('counters').get();
    return NextResponse.json({ ok: true });
  } catch (err) {
    const [body, init] = describeServerError(err);
    return NextResponse.json({ ok: false, code: body.code, error: body.error }, init);
  }
}
