'use client';

import Image from 'next/image';
import { useState } from 'react';

interface Step3VisaSupportProps {
  foundWithMM: boolean;
  onBack?: () => void;
  onClose?: () => void;
  onComplete?: (needsVisaHelp: boolean) => void;
}

export default function Step3VisaSupport({ 
  foundWithMM, 
  onBack, 
  onClose, 
  onComplete 
}: Step3VisaSupportProps) {
  const [lawyerSupport, setLawyerSupport] = useState<boolean | null>(null);

  const handleBack = () => {
    onBack?.();
  };

  const handleClose = () => {
    onClose?.();
  };

  const handleComplete = () => {
    if (lawyerSupport !== null) {
      // If they selected "No" for lawyer, they need visa help
      const needsHelp = lawyerSupport === false;
      onComplete?.(needsHelp);
    }
  };

  return (
    <div className="mx-auto w-full max-w-[1000px] h-[480px] rounded-2xl bg-white shadow-[0_20px_60px_-20px_rgba(0,0,0,0.35)] ring-1 ring-black/5 overflow-hidden">
      {/* Header Bar */}
      <div className="flex items-center justify-between px-4 md:px-6 h-[56px] border-b border-neutral-200">
        <button
          className="inline-flex items-center gap-2 text-[15px] text-neutral-600 hover:text-neutral-800"
          onClick={handleBack}
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M15 18l-6-6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back
        </button>

        <div className="text-[15px] font-medium text-neutral-700">Subscription Cancellation</div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            {[1, 2, 3].map((i) => (
              <span
                key={i}
                className="h-2 w-10 rounded-full bg-emerald-500"
              />
            ))}
          </div>
          <span className="hidden md:inline text-[13px] text-neutral-500">Step 3 of 3</span>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 md:px-8 pt-6 pb-6 h-[calc(480px-56px)]">
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_400px] gap-8 items-start h-full">
          {/* Left Column */}
          <div className="flex flex-col h-full">
            <div className="flex-1">
              {/* Variant A: Found job WITH MigrateMate */}
              {foundWithMM ? (
                <h1 className="text-[28px] md:text-[32px] leading-[1.05] tracking-tight font-bold text-neutral-900">
                  We helped you land the job, now let's help you secure your visa.
                </h1>
              ) : (
                /* Variant B: Found job WITHOUT MigrateMate */
                <div>
                  <h1 className="text-[28px] md:text-[32px] leading-[1.05] tracking-tight font-bold text-neutral-900">
                    <div>You landed the job!</div>
                    <div className="italic">That's what we live for.</div>
                  </h1>
                  <p className="mt-2 text-[13px] leading-5 text-neutral-700">
                    Even if it wasn't through Migrate Mate, let us help get your visa sorted.
                  </p>
                </div>
              )}

              {/* Question Section */}
              <div className="mt-3">
                <p className="text-[15px] leading-5 text-neutral-800 mb-2">
                  Is your company providing an immigration lawyer to help with your visa?
                </p>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="lawyerSupport"
                      value="yes"
                      checked={lawyerSupport === true}
                      onChange={() => setLawyerSupport(true)}
                      className="w-4 h-4 text-neutral-900 border-neutral-300 focus:ring-neutral-500 accent-neutral-900"
                    />
                    <span className="text-[15px] text-neutral-800">Yes</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="lawyerSupport"
                      value="no"
                      checked={lawyerSupport === false}
                      onChange={() => setLawyerSupport(false)}
                      className="w-4 h-4 text-neutral-900 border-neutral-300 focus:ring-neutral-500 accent-neutral-900"
                    />
                    <span className="text-[15px] text-neutral-800">No</span>
                  </label>
                </div>

                {/* Additional content based on selection */}
                {lawyerSupport === false && (
                  <div className="mt-2">
                    <p className="text-[13px] leading-4 text-neutral-800 mb-1">
                      We can connect you with one of our trusted partners.
                    </p>
                    <p className="text-[13px] leading-4 text-neutral-800 mb-2">
                      Which visa would you like to apply for?*
                    </p>
                    <input
                      type="text"
                      className="w-full h-10 px-3 rounded-xl border border-neutral-200 bg-white text-[13px] text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-black/20"
                      placeholder="Enter visa type"
                    />
                  </div>
                )}

                {lawyerSupport === true && (
                  <div className="mt-2">
                    <p className="text-[13px] leading-4 text-neutral-800 mb-2">
                      What visa will you be applying for?*
                    </p>
                    <input
                      type="text"
                      className="w-full h-10 px-3 rounded-xl border border-neutral-200 bg-white text-[13px] text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-black/20"
                      placeholder="Enter visa type"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Section */}
            <div className="flex-shrink-0 mt-4">
              <div className="h-px bg-neutral-200" />
              <button
                disabled={lawyerSupport === null}
                onClick={handleComplete}
                className={`mt-3 w-full h-12 rounded-xl text-[15px] font-medium transition ${
                  lawyerSupport !== null
                    ? 'bg-neutral-900 text-white hover:bg-neutral-800'
                    : 'bg-neutral-200 text-neutral-500 cursor-not-allowed'
                }`}
              >
                Complete cancellation
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="md:mt-[6px]">
            <div className="relative w-full md:w-[400px] h-[240px] md:h-[380px] overflow-hidden rounded-2xl ring-1 ring-black/5 shadow-md">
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
