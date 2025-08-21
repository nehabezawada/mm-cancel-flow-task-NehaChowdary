'use client';

import { useState } from 'react';
import Image from 'next/image';

type Choice = number | null;

interface FoundJobCardProps {
  onFoundJob?: () => void;
  onStillLooking?: () => void;
  onBack?: () => void;
  onClose?: () => void;
}

type PillProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
  selected?: boolean;
};

function Pill(props: PillProps) {
  const { children, className = '', selected, ...rest } = props;
  return (
    <button
      type="button"
      {...rest}
      className={[
        // size & shape
        'h-10 w-full rounded-2xl',
        // base look to match the light grey pills in the screenshot
        selected
          ? 'border border-blue-500 bg-blue-50 text-neutral-800 ring-1 ring-blue-500'
          : 'border border-neutral-200 bg-neutral-100 text-neutral-800',
        // subtle depth + hover
        'shadow-sm hover:bg-neutral-50 active:bg-neutral-100',
        // typography
        'text-[14px] font-medium',
        // focus
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20',
        className,
      ].join(' ')}
    >
      {children}
    </button>
  );
}

export default function FoundJobCard({ onFoundJob, onStillLooking, onBack, onClose }: FoundJobCardProps = {}) {
  // Four answers (indexes 0..3 for each row)
  const [a1, setA1] = useState<Choice>(null);
  const [a2, setA2] = useState<Choice>(null);
  const [a3, setA3] = useState<Choice>(null);
  const [a4, setA4] = useState<Choice>(null);
  const allAnswered = [a1, a2, a3, a4].every((x) => x !== null);

  const handleBack = () => {
    onBack?.();
  };

  const handleClose = () => {
    onClose?.();
  };

  return (
    <div className="mx-auto w-full max-w-[1000px] h-[612px] overflow-hidden rounded-2xl bg-white shadow-[0_20px_60px_-20px_rgba(0,0,0,0.35)] ring-1 ring-black/5">
      {/* Header */}
      <div className="relative border-b border-black/10 py-3">
        {/* Back */}
        <button
          onClick={handleBack}
          className="absolute left-3 top-1/2 -translate-y-1/2 rounded-md p-2 hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20"
          aria-label="Back"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-neutral-500">
            <path d="M15 18l-6-6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Center group: title + progress + step label */}
        <div className="flex items-center justify-center gap-4">
          <h2 className="text-sm font-medium text-neutral-800">Subscription Cancellation</h2>
          <div className="flex items-center gap-2" aria-hidden>
            <span className="block h-2 w-9 rounded-full bg-neutral-900" />
            <span className="block h-2 w-9 rounded-full bg-neutral-200" />
            <span className="block h-2 w-9 rounded-full bg-neutral-200" />
          </div>
          <span className="text-xs text-neutral-500">Step 1 of 3</span>
        </div>

        {/* Close */}
        <button
          onClick={handleClose}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-2 hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20"
          aria-label="Close"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-neutral-500">
            <path d="M6 18L18 6M6 6l12 12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Body */}
      <div className="px-6 py-5 md:px-8 md:py-6 h-[calc(612px-44px)]">
        <div className="grid h-full grid-cols-1 md:grid-cols-[minmax(0,560px)_400px] md:gap-10 items-start">
          {/* Left column */}
          <div className="flex flex-col h-full">
            <div className="flex-1 overflow-y-auto max-w-[560px] pb-4">
              {/* Title */}
              <h1 className="text-[32px] leading-[1.05] tracking-[-0.02em] font-extrabold text-neutral-900">
                Congrats on the new role! <span aria-hidden>🎉</span>
              </h1>

              {/* Q1 */}
              <div className="mt-5">
                <p className="text-[16px] leading-6 font-medium text-neutral-800">
                  Did you find this job with MigrateMate?*
                </p>
                <div className="mt-2 grid grid-cols-2 gap-3">
                  <Pill selected={a1 === 0} onClick={() => setA1(0)}>Yes</Pill>
                  <Pill selected={a1 === 1} onClick={() => setA1(1)}>No</Pill>
                </div>
              </div>

              {/* Q2 */}
              <div className="mt-5">
                <p className="text-[16px] leading-6 font-medium text-neutral-800">
                  How many roles did you <span className="italic">apply</span> for through Migrate Mate?*
                </p>
                <div className="mt-2 grid grid-cols-4 gap-3">
                  <Pill selected={a2 === 0} onClick={() => setA2(0)}>0</Pill>
                  <Pill selected={a2 === 1} onClick={() => setA2(1)}>1 – 5</Pill>
                  <Pill selected={a2 === 2} onClick={() => setA2(2)}>6 – 20</Pill>
                  <Pill selected={a2 === 3} onClick={() => setA2(3)}>20+</Pill>
                </div>
              </div>

              {/* Q3 */}
              <div className="mt-5">
                <p className="text-[16px] leading-6 font-medium text-neutral-800">
                  How many companies did you <span className="italic">email</span> directly?*
                </p>
                <div className="mt-2 grid grid-cols-4 gap-3">
                  <Pill selected={a3 === 0} onClick={() => setA3(0)}>0</Pill>
                  <Pill selected={a3 === 1} onClick={() => setA3(1)}>1–5</Pill>
                  <Pill selected={a3 === 2} onClick={() => setA3(2)}>6–20</Pill>
                  <Pill selected={a3 === 3} onClick={() => setA3(3)}>20+</Pill>
                </div>
              </div>

              {/* Q4 */}
              <div className="mt-5">
                <p className="text-[16px] leading-6 font-medium text-neutral-800">
                  How many different companies did you <span className="italic">interview</span> with?*
                </p>
                <div className="mt-2 grid grid-cols-4 gap-3">
                  <Pill selected={a4 === 0} onClick={() => setA4(0)}>0</Pill>
                  <Pill selected={a4 === 1} onClick={() => setA4(1)}>1–2</Pill>
                  <Pill selected={a4 === 2} onClick={() => setA4(2)}>3–5</Pill>
                  <Pill selected={a4 === 3} onClick={() => setA4(3)}>5+</Pill>
                </div>
              </div>
            </div>

            {/* Divider + Continue - Fixed at bottom */}
            <div className="flex-shrink-0 max-w-[560px]">
              <div className="border-t border-neutral-200" />
              <button
                disabled={!allAnswered}
                onClick={() => {
                  if (allAnswered) {
                    // Based on the first question (Yes = found job, No = still looking)
                    if (a1 === 0) {
                      onFoundJob?.();
                    } else {
                      onStillLooking?.();
                    }
                  }
                }}
                className="mt-4 h-12 w-full rounded-2xl text-[14px] font-medium
                           disabled:bg-neutral-200 disabled:text-neutral-500 disabled:cursor-not-allowed disabled:border disabled:border-neutral-300
                           enabled:bg-neutral-900 enabled:text-white enabled:hover:bg-neutral-800
                           shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20"
              >
                Continue
              </button>
            </div>
          </div>

          {/* Right image */}
          <div className="hidden md:block pt-1">
            <div className="relative w-[400px] h-[512px]">
              <Image
                src="/empire-state-compressed.jpg"
                alt="Empire State Building, New York City"
                fill
                priority
                className="rounded-2xl object-cover ring-1 ring-black/5 shadow-md"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
