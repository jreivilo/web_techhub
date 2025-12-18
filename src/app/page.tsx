'use client';

import dynamic from 'next/dynamic';

const SwissMap = dynamic(() => import('@/components/SwissMap'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-screen bg-swiss-gray">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-swiss-blue mx-auto mb-4"></div>
        <p className="text-xl text-swiss-dark">Loading Swiss Tech Map...</p>
      </div>
    </div>
  ),
});

export default function Home() {
  return (
    <main className="h-screen w-screen overflow-hidden">
      <SwissMap />
    </main>
  );
}
