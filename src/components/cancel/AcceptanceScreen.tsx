'use client';

import Image from 'next/image';

interface AcceptanceScreenProps {
  onClose?: () => void;
  onContinue?: () => void;
}

export default function AcceptanceScreen({ onClose, onContinue }: AcceptanceScreenProps) {
  const handleClose = () => {
    onClose?.();
  };

  const handleContinue = () => {
    onContinue?.();
  };

  return (
    <div className="mx-auto w-full max-w-[1000px] h-[418px] rounded-2xl bg-white shadow-[0_20px_60px_-20px_rgba(0,0,0,0.35)] ring-1 ring-black/5 overflow-hidden">
      {/* Header Bar */}
      <div className="flex items-center justify-between px-4 md:px-6 h-[56px] border-b border-neutral-200">
        <div className="text-[15px] font-medium text-neutral-700">Subscription</div>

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
      <div className="px-6 md:px-8 pt-6 pb-6 h-[calc(418px-56px)]">
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_400px] gap-8 items-start h-full">
          {/* Left Column */}
          <div className="flex flex-col h-full">
            <div className="flex-1">
              <h1 className="text-[40px] md:text-[44px] leading-[1.1] tracking-tight font-bold text-neutral-900">
                Great choice, mate!
              </h1>
              
              <div className="mt-4">
                <p className="text-[18px] leading-7 text-neutral-800">
                  You're still on the path to your dream role. <span className="text-purple-600 font-bold">Let's make it happen together!</span>
                </p>
              </div>

              {/* Subscription Details */}
              <div className="mt-6 space-y-1">
                <p className="text-[16px] leading-6 text-neutral-800">
                  You've got <span className="font-semibold">XX days</span> left on your current plan.
                </p>
                <p className="text-[16px] leading-6 text-neutral-800">
                  Starting from <span className="font-semibold">XX date</span>, your monthly payment will be <span className="font-semibold">$12.50</span>.
                </p>
              </div>

              <p className="mt-4 text-[16px] leading-6 text-neutral-600 italic">
                You can cancel anytime before then.
              </p>
            </div>

            {/* Bottom Section */}
            <div className="flex-shrink-0 mt-6">
              <button
                onClick={handleContinue}
                className="w-full h-14 bg-purple-600 text-white text-[18px] font-semibold rounded-2xl hover:bg-purple-700 transition"
              >
                Land your dream role
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="md:mt-[6px]">
            <div className="relative w-full md:w-[400px] h-[240px] md:h-[318px] overflow-hidden rounded-2xl ring-1 ring-black/5 shadow-md">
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
