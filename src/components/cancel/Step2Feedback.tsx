'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';

function ProgressPips({ step }: { step: 1 | 2 | 3 }) {
  const pills = useMemo(() => [1, 2, 3], []);
  return (
    <div className="flex items-center gap-2">
      {pills.map((n) => (
        <span
          key={n}
          className={[
            'h-2 w-9 rounded-full transition-colors', // Adjusted width
            n <= step ? 'bg-emerald-600' : 'bg-neutral-200', // Adjusted colors
          ].join(' ')}
        />
      ))}
    </div>
  );
}

interface Step2FeedbackProps {
  onBack?: () => void;
  onClose?: () => void;
  onContinue?: () => void;
}

export default function Step2Feedback({ onBack, onClose, onContinue }: Step2FeedbackProps) {
  const [value, setValue] = useState('');
  const canContinue = value.trim().length >= 25;

  const handleBack = () => {
    onBack?.();
  };

  const handleClose = () => {
    onClose?.();
  };

  const handleContinue = () => {
    if (canContinue) {
      onContinue?.();
    }
  };

  return (
    <div className="mx-auto w-full max-w-[1000px] h-[477px] rounded-2xl bg-white shadow-[0_20px_60px_-20px_rgba(0,0,0,0.35)] ring-1 ring-black/5 overflow-hidden">
      {/* Title bar */}
      <div className="flex items-center justify-between px-5 py-3 md:px-6 md:py-3.5 border-b border-neutral-200">
        <button 
          onClick={handleBack}
          className="text-sm text-neutral-600 -ml-1 px-2 py-1 rounded-md hover:bg-neutral-100"
        >
          ← Back
        </button>
        <div className="flex items-center gap-4">
          <h2 className="text-[15px] font-medium text-neutral-800">
            Subscription Cancellation
          </h2>
          <ProgressPips step={2} />
          <span className="text-xs text-neutral-500">Step 2 of 3</span>
        </div>
        <button 
          onClick={handleClose}
          aria-label="Close" 
          className="px-2 py-1 rounded-md hover:bg-neutral-100 text-neutral-600"
        >
          ✕
        </button>
      </div>

      {/* Body */}
      <div className="px-6 py-4 md:px-8 md:py-5 h-[calc(477px-60px)]">
        <div className="grid md:grid-cols-[minmax(0,1fr)_400px] gap-6 md:gap-8 items-start h-full">
          {/* Left column */}
          <div className="flex flex-col h-full">
            <div className="flex-1 overflow-y-auto">
              {/* Heading */}
              <h1 className="text-[26px] md:text-[32px] leading-[1.1] tracking-tight font-semibold text-neutral-900">
                <span className="block">What's one thing you wish</span>
                <span className="block">we could've helped you</span>
                <span className="block">with?</span>
              </h1>

              {/* Sub text */}
              <p className="mt-2 max-w-[560px] text-[16px] leading-6 text-neutral-600">
                We're always looking to improve, your thoughts can help us make
                Migrate Mate more useful for others.*
              </p>

              {/* Input + counter */}
              <div className="relative mt-2 max-w-[560px]">
                <textarea
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  placeholder="Share your thoughts…"
                  className="h-[120px] w-full resize-none rounded-xl border border-neutral-200 bg-white px-4 py-3 text-[14px] leading-5 text-neutral-900 shadow-sm placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-black/20"
                />
                <span className="pointer-events-none absolute bottom-2 right-3 text-[11px] text-neutral-400">
                  Min 25 characters ({value.trim().length}/25)
                </span>
              </div>
            </div>

            {/* Bottom section - fixed */}
            <div className="flex-shrink-0 pt-3">
              {/* Divider */}
              <div className="h-px w-full bg-neutral-200 max-w-[560px]" />

              {/* Continue */}
              <button
                disabled={!canContinue}
                onClick={handleContinue}
                className={`mt-3 h-12 w-full max-w-[560px] rounded-xl border text-[15px] font-medium transition ${
                  canContinue
                    ? 'border-neutral-200 bg-neutral-900 text-white hover:bg-neutral-800 cursor-pointer'
                    : 'border-neutral-200 bg-neutral-100 text-neutral-500 cursor-not-allowed opacity-40'
                }`}
              >
                Continue
              </button>
            </div>
          </div>

          {/* Right image */}
          <div className="md:mt-[2px]">
            <div className="relative h-[220px] w-full md:h-[377px] md:w-[400px] overflow-hidden rounded-2xl ring-1 ring-black/5 shadow-md">
              <Image
                src="/empire-state-compressed.jpg"
                alt="Empire State Building, New York City"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 400px"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
