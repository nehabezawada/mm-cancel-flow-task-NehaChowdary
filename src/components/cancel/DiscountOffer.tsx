'use client';

import Image from 'next/image';

interface DiscountOfferProps {
  onBack?: () => void;
  onClose?: () => void;
  onAccept?: () => void;
  onDecline?: () => void;
}

export default function DiscountOffer({ onBack, onClose, onAccept, onDecline }: DiscountOfferProps) {
  const handleBack = () => {
    onBack?.();
  };

  const handleClose = () => {
    onClose?.();
  };

  const handleAccept = () => {
    onAccept?.();
  };

  const handleDecline = () => {
    onDecline?.();
  };

  return (
    <div className="mx-auto w-full max-w-[1000px] h-[520px] rounded-2xl bg-white shadow-[0_20px_60px_-20px_rgba(0,0,0,0.35)] ring-1 ring-black/5 overflow-hidden">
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
            <span className="h-2 w-10 rounded-full bg-neutral-900" />
            <span className="h-2 w-10 rounded-full bg-neutral-200" />
            <span className="h-2 w-10 rounded-full bg-neutral-200" />
          </div>
          <span className="hidden md:inline text-[13px] text-neutral-500">Step 1 of 3</span>
        </div>

        <button
          onClick={handleClose}
          className="text-neutral-600 hover:text-neutral-800"
          aria-label="Close"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M6 18L18 6M6 6l12 12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="px-6 md:px-8 pt-6 pb-6 h-[calc(520px-56px)]">
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_400px] gap-8 items-start h-full">
          {/* Left Column */}
          <div className="flex flex-col h-full">
            <div className="flex-1">
              <h1 className="text-[28px] md:text-[32px] leading-[1.1] tracking-tight font-bold text-neutral-900 max-w-[500px]">
                We built this to help you land the job, this makes it a little easier.
              </h1>
              
              <p className="mt-4 text-[15px] leading-6 text-neutral-700">
                We've been there and we're here to help you.
              </p>

              {/* Discount Offer Box */}
              <div className="mt-5 p-4 bg-purple-50 border border-purple-200 rounded-2xl">
                <h2 className="text-[20px] font-bold text-neutral-900 mb-3">
                  Here's <span className="underline">50% off</span> until you find a job.
                </h2>
                
                <div className="flex items-baseline gap-3 mb-4">
                  <span className="text-[26px] font-bold text-purple-600">$12.50/month</span>
                  <span className="text-[16px] text-neutral-500 line-through">$25/month</span>
                </div>

                <button
                  onClick={handleAccept}
                  className="w-full h-12 bg-green-600 text-white text-[16px] font-semibold rounded-2xl hover:bg-green-700 transition mb-3"
                >
                  Get 50% off
                </button>

                <p className="text-[12px] text-neutral-500 italic">
                  You won't be charged until your next billing date.
                </p>
              </div>
            </div>

            {/* Bottom Section */}
            <div className="flex-shrink-0 mt-6">
              <button
                onClick={handleDecline}
                className="w-full h-12 rounded-2xl border border-neutral-300 bg-white text-[15px] font-medium text-neutral-800 hover:bg-neutral-50 transition"
              >
                No thanks
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="md:mt-[6px]">
            <div className="relative w-full md:w-[400px] h-[240px] md:h-[381px] overflow-hidden rounded-2xl ring-1 ring-black/5 shadow-md">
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
