import { Suspense } from 'react';
import TryOnContent from '@/app/try-on/TryOnContent';

export default function TryOnPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-gray-500">Loading...</div>}>
      <TryOnContent />
    </Suspense>
  );
}