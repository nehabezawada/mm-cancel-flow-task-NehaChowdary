'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface JobCheckCardProps {
  onFoundJob?: () => void;
  onStillLooking?: () => void;
}

export default function JobCheckCard({ onFoundJob, onStillLooking }: JobCheckCardProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleFoundJob = () => {
    setIsLoading(true);
    onFoundJob?.();
    setTimeout(() => setIsLoading(false), 300);
  };

  const handleStillLooking = () => {
    setIsLoading(true);
    onStillLooking?.();
    setTimeout(() => setIsLoading(false), 300);
  };

  const handleClose = () => window.history.back();

  return (
    <div className="mx-auto w-full max-w-[1000px] md:h-[433px] rounded-2xl bg-white overflow-hidden shadow-[0_20px_60px_-20px_rgba(0,0,0,0.30)] ring-1 ring-black/5">
      {/* Title bar */}
      <div className="relative flex items-center justify-center py-3.5 border-b border-black/10">
        <h2 className="text-sm font-medium text-neutral-700">Subscription Cancellation</h2>
        <button
          onClick={handleClose}
          aria-label="Close"
          disabled={isLoading}
          className="absolute right-4 p-1 rounded-md hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20"
        >
          <svg className="h-4 w-4 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* MOBILE-first content (stacked). On desktop we switch to a grid. */}
      <div className="px-5 pt-4 pb-6 md:px-8 md:pt-5">
        {/* Mobile hero image */}
        <div className="relative w-full h-[180px] sm:h-[200px] md:hidden overflow-hidden">
          <Image
            src="/empire-state-compressed.jpg"
            alt="Empire State Building, New York City"
            fill
            priority
            className="rounded-2xl object-cover ring-1 ring-black/5"
          />
        </div>

        {/* Headline & body (mobile) */}
        <div className="mt-4 md:mt-0 w-full md:hidden">
          <h1 className="space-y-0.5">
            <div className="text-[28px] font-semibold leading-[1.18] tracking-tight text-neutral-800">
              Hey mate,
            </div>
            <div className="text-[28px] font-semibold leading-[1.18] tracking-tight text-neutral-800 underline decoration-dotted decoration-neutral-400/60 decoration-[1.5px] underline-offset-[8px]">
              Quick one before you go.
            </div>
            <div className="text-[28px] font-semibold leading-[1.18] tracking-tight text-neutral-800">
              <span className="italic font-semibold">Have you found a job yet?</span>
            </div>
          </h1>

          <p className="mt-4 text-[15px] leading-6 text-neutral-600">
            Whatever your answer, we just want to help you take the next step.
            <br />
            With visa support, or by hearing how we can do better.
          </p>

          <div className="my-5 h-px w-full bg-neutral-200" />

          <div className="space-y-3">
            <button
              onClick={handleFoundJob}
              disabled={isLoading}
              data-state={isLoading ? 'loading' : undefined}
              data-testid="btn-found"
              className="h-12 w-full rounded-xl border border-neutral-300 bg-white text-[15px] font-medium text-neutral-900 transition hover:bg-neutral-50 active:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/15"
            >
              Yes, I've found a job
            </button>
            <button
              onClick={handleStillLooking}
              disabled={isLoading}
              data-state={isLoading ? 'loading' : undefined}
              data-testid="btn-looking"
              className="h-12 w-full whitespace-nowrap break-keep hyphens-none rounded-xl border border-neutral-300 bg-white text-[15px] font-medium text-neutral-900 transition hover:bg-neutral-50 active:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/15"
            >
              Not yet – I'm still looking
            </button>
          </div>
        </div>

        {/* DESKTOP layout */}
        <div className="hidden md:grid md:grid-cols-[minmax(0,560px)_400px] md:gap-10 md:items-start">
          {/* Left column */}
          <div className="w-full max-w-[560px]">
            <h1 className="space-y-0.5">
              <div className="text-[38px] font-semibold leading-[1.12] tracking-tight text-neutral-800">
                Hey mate,
              </div>
              <div className="text-[38px] font-semibold leading-[1.12] tracking-tight text-neutral-800">
                Quick one before you go.
              </div>
              <div className="text-[38px] font-semibold leading-[1.12] tracking-tight text-neutral-800">
                <span className="italic font-semibold">Have you found a job yet?</span>
              </div>
            </h1>

            <p className="mt-4 text-base leading-6 text-neutral-600">
              Whatever your answer, we just want to help you take the next step.
              <br className="hidden md:block" />
              With visa support, or by hearing how we can do better.
            </p>

            <div className="my-5 h-px w-full bg-neutral-200" />

            <div className="space-y-3">
              <button
                onClick={handleFoundJob}
                disabled={isLoading}
                data-state={isLoading ? 'loading' : undefined}
                data-testid="btn-found"
                className="h-12 w-full whitespace-nowrap rounded-xl border border-neutral-300 bg-white text-[15px] font-medium text-neutral-900 transition hover:bg-neutral-50 active:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/15"
              >
                Yes, I've found a job
              </button>
              <button
                onClick={handleStillLooking}
                disabled={isLoading}
                data-state={isLoading ? 'loading' : undefined}
                data-testid="btn-looking"
                className="h-12 w-full whitespace-nowrap break-keep hyphens-none rounded-xl border border-neutral-300 bg-white text-[15px] font-medium text-neutral-900 transition hover:bg-neutral-50 active:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/15"
              >
                Not yet – I'm still looking
              </button>
            </div>
          </div>

          {/* Right image */}
          <div className="mt-6 md:mt-0">
            <div className="relative w-[400px] h-[333px] overflow-hidden">
              <Image
                src="/empire-state-compressed.jpg"
                alt="Empire State Building, New York City"
                fill
                priority
                className="rounded-2xl object-cover ring-1 ring-black/5"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
