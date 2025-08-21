'use client';

import { useRouter } from 'next/navigation';
import FoundJobCard from '@/components/cancel/FoundJobCard';

export default function Step1Page() {
  const router = useRouter();

  const handleFoundJob = () => {
    // Navigate to Step 2 (feedback form)
    router.push('/cancel/step-2');
  };

  const handleStillLooking = () => {
    // Navigate to Step 2 (feedback form) - same as found job for now
    router.push('/cancel/step-2');
  };

  return (
    <main className="min-h-[100vh] bg-neutral-100 flex items-start md:items-center justify-center p-4 md:p-8">
      <FoundJobCard 
        onFoundJob={handleFoundJob}
        onStillLooking={handleStillLooking}
      />
    </main>
  );
}
