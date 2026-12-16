import { randomUUID } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { readDataJson, writeDataJsonAtomic } from '@/lib/local-json';

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  submittedAt: string;
}

const ALLOWED_TOPICS = new Set([
  'Clue correction',
  'Missing definition',
  'Editorial feedback',
  'General inquiry',
]);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_SUBMISSIONS = 500;

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: 'Please send valid JSON form data.' },
      { status: 400 }
    );
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json(
      { error: 'Invalid submission payload.' },
      { status: 400 }
    );
  }

  const record = body as Record<string, unknown>;
  const name = typeof record.name === 'string' ? record.name.trim() : '';
  const email = typeof record.email === 'string' ? record.email.trim() : '';
  const topic = typeof record.topic === 'string' ? record.topic.trim() : '';
  const message = typeof record.message === 'string' ? record.message.trim() : '';

  if (!name || name.length > 120) {
    return NextResponse.json(
      { error: 'Please enter your name (up to 120 characters).' },
      { status: 400 }
    );
  }
  if (!email || email.length > 180 || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: 'Please enter a valid email address.' },
      { status: 400 }
    );
  }
  if (!ALLOWED_TOPICS.has(topic)) {
    return NextResponse.json(
      { error: 'Please select a valid topic.' },
      { status: 400 }
    );
  }
  if (!message || message.length < 5 || message.length > 3000) {
    return NextResponse.json(
      { error: 'Please enter a message between 5 and 3,000 characters.' },
      { status: 400 }
    );
  }

  const entry: ContactSubmission = {
    id: randomUUID(),
    name,
    email,
    topic,
    message,
    submittedAt: new Date().toISOString(),
  };

  try {
    const existing = await readDataJson<ContactSubmission[]>(
      'submissions.json',
      []
    );
    const list = Array.isArray(existing) ? existing : [];
    const nextList = [entry, ...list].slice(0, MAX_SUBMISSIONS);
    await writeDataJsonAtomic('submissions.json', nextList);
    return NextResponse.json(
      { ok: true, id: entry.id, savedToFile: true },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        error:
          'This environment could not write to local JSON storage. Please use the Download JSON button below to keep a copy of your note.',
      },
      { status: 503 }
    );
  }
}
