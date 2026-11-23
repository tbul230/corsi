'use client';

import { useEffect, useState } from 'react';
import { Card, Container } from '@/components/ui';

/** Shown when a page fails to load on the server. Asks /api/status for the reason so it can say something useful. */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const [reason, setReason] = useState<string | null>(null);
  useEffect(() => {
    fetch('/api/status', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d: { ok?: boolean; error?: string }) => setReason(d.ok ? null : (d.error ?? null)))
      .catch(() => setReason(null));
  }, []);
  return (
    <Container className="flex flex-1 items-center justify-center py-12">
      <div className="w-full max-w-md text-center">
        <Card>
          <p className="text-xl font-semibold">This page could not load</p>
          <p className="mt-2 text-sm muted" data-testid="error-reason">
            {reason ?? 'The study server had a problem while preparing this page. Your saved results are safe.'}
            {!reason && error.digest ? ` Reference: ${error.digest}.` : ''}
          </p>
          <button className="btn btn-primary mt-6" onClick={reset}>Try again</button>
        </Card>
      </div>
    </Container>
  );
}
