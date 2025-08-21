'use client';

import Image from 'next/image';

interface CancellationConfirmationProps {
  onBack?: () => void;
  onClose?: () => void;
  onFinish?: () => void;
}

export default function CancellationConfirmation({ onBack, onClose, onFinish }: CancellationConfirmationProps) {
  const handleBack = () => {
    onBack?.();
  };

  const handleClose = () => {
    onClose?.();
  };

  const handleFinish = () => {
    onFinish?.();
  };

  return (
    <div className="mx-auto w-full max-w-[1000px] h-[404px] rounded-2xl bg-white shadow-[0_20px_60px_-20px_rgba(0,0,0,0.35)] ring-1 ring-black/5 overflow-hidden">
      {/* Header Bar */}
      <div className="flex items-center justify-between px-4 md:px-6 h-[56px] border-b border-neutral-200">
        <button className="inline-flex items-center gap-2 text-[15px] text-neutral-600 hover:text-neutral-800" onClick={handleBack}>
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M15 18l-6-6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back
        </button>
        
        <div className="text-[15px] font-medium text-neutral-700">Subscription Cancelled</div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-10 rounded-full bg-emerald-600" />
            <span className="h-2 w-10 rounded-full bg-emerald-600" />
            <span className="h-2 w-10 rounded-full bg-emerald-600" />
            <span className="h-2 w-10 rounded-full bg-neutral-200" />
          </div>
          <span className="text-[13px] text-neutral-500">Completed</span>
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
      <div className="px-6 md:px-8 pt-6 pb-6 h-[calc(404px-56px)]">
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_400px] gap-8 items-start h-full">
          {/* Left Column */}
          <div className="flex flex-col h-full">
            <div className="flex-1">
              <h1 className="text-[32px] md:text-[36px] leading-[1.1] tracking-tight font-bold text-neutral-900">
                Sorry to see you go, mate.
              </h1>
              
              <h2 className="text-[32px] md:text-[36px] leading-[1.1] tracking-tight font-bold text-neutral-900 mt-2">
                Thanks for being with us, and you're always welcome back.
              </h2>
              
              <div className="mt-6 space-y-3">
                <p className="text-[15px] leading-6 text-neutral-800">
                  Your subscription is set to end on XX date. You'll still have full access until then. No further charges after that.
                </p>
                
                <p className="text-[15px] leading-6 text-neutral-800">
                  Changed your mind? You can reactivate anytime before your end date.
                </p>
              </div>
            </div>

            {/* Bottom Section */}
            <div className="flex-shrink-0 mt-6">
              <button
                onClick={handleFinish}
                className="w-full h-14 rounded-2xl bg-purple-600 text-white text-[16px] font-semibold hover:bg-purple-700 transition"
              >
                Back to Jobs
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="md:mt-[6px]">
            <div className="relative w-full md:w-[400px] h-[240px] md:h-[304px] overflow-hidden rounded-2xl ring-1 ring-black/5 shadow-md">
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
