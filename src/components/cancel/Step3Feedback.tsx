'use client';

import Image from 'next/image';
import { useState } from 'react';

interface Step3FeedbackProps {
  onBack?: () => void;
  onClose?: () => void;
  onComplete?: () => void;
  onAcceptDiscount?: () => void;
}

type ReasonType = 'too-expensive' | 'platform-not-helpful' | 'not-enough-jobs' | 'decided-not-to-move' | 'other' | null;

export default function Step3Feedback({ onBack, onClose, onComplete, onAcceptDiscount }: Step3FeedbackProps) {
  const [selectedReason, setSelectedReason] = useState<ReasonType>(null);
  const [feedback, setFeedback] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [discountAccepted, setDiscountAccepted] = useState(false);

  const handleBack = () => {
    onBack?.();
  };

  const handleClose = () => {
    onClose?.();
  };

  const handleComplete = () => {
    onComplete?.();
  };

  const handleAcceptDiscount = () => {
    setDiscountAccepted(true);
    onAcceptDiscount?.();
  };

  const handleReasonSelect = (reason: ReasonType) => {
    setSelectedReason(reason);
    setFeedback('');
    setMaxPrice('');
  };

  const canComplete = selectedReason && (
    selectedReason === 'too-expensive' ? maxPrice.trim() : 
    selectedReason === 'platform-not-helpful' || selectedReason === 'decided-not-to-move' || selectedReason === 'other' ? 
    feedback.trim().length >= 25 : 
    selectedReason === 'not-enough-jobs' ? true : true
  );

  if (discountAccepted) {
    return (
      <div className="mx-auto w-full max-w-[1000px] h-[552px] rounded-2xl bg-white shadow-[0_20px_60px_-20px_rgba(0,0,0,0.35)] ring-1 ring-black/5 overflow-hidden">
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
              <span className="h-2 w-10 rounded-full bg-emerald-600" />
              <span className="h-2 w-10 rounded-full bg-emerald-600" />
              <span className="h-2 w-10 rounded-full bg-emerald-600" />
            </div>
            <span className="hidden md:inline text-[13px] text-neutral-500">Step 3 of 3</span>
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
        <div className="px-6 md:px-8 pt-6 pb-6 h-[calc(552px-56px)]">
          <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_400px] gap-8 items-start h-full">
            {/* Left Column */}
            <div className="flex flex-col h-full">
              <div className="flex-1">
                <h1 className="text-[32px] md:text-[36px] leading-[1.1] tracking-tight font-bold text-neutral-900">
                  Great choice, mate!
                </h1>
                
                <p className="mt-4 text-[16px] leading-6 text-neutral-800">
                  You're still on the path to your dream role. <span className="text-purple-600 font-bold">Let's make it happen together!</span>
                </p>

                {/* Subscription Details */}
                <div className="mt-6 space-y-2">
                  <p className="text-[15px] leading-6 text-neutral-800">
                    You've got <span className="font-semibold">XX days</span> left on your current plan.
                  </p>
                  <p className="text-[15px] leading-6 text-neutral-800">
                    Starting from <span className="font-semibold">XX date</span>, your monthly payment will be <span className="font-semibold text-purple-600">$12.50</span>.
                  </p>
                  <p className="text-[15px] leading-6 text-neutral-800">
                    You can cancel anytime before then.
                  </p>
                </div>
              </div>

              {/* Bottom Section */}
              <div className="flex-shrink-0 mt-6">
                <button
                  onClick={handleComplete}
                  className="w-full h-14 bg-purple-600 text-white text-[16px] font-semibold rounded-2xl hover:bg-purple-700 transition"
                >
                  Land your dream role
                </button>
              </div>
            </div>

            {/* Right Image */}
            <div className="md:mt-[6px]">
              <div className="relative w-full md:w-[400px] h-[240px] md:h-[422px] overflow-hidden rounded-2xl ring-1 ring-black/5 shadow-md">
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

  return (
    <div className="mx-auto w-full max-w-[1000px] h-[580px] rounded-2xl bg-white shadow-[0_20px_60px_-20px_rgba(0,0,0,0.35)] ring-1 ring-black/5 overflow-hidden">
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
            <span className="h-2 w-10 rounded-full bg-emerald-600" />
            <span className="h-2 w-10 rounded-full bg-emerald-600" />
            <span className="h-2 w-10 rounded-full bg-neutral-200" />
          </div>
          <span className="hidden md:inline text-[13px] text-neutral-500">Step 3 of 3</span>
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
      <div className="px-6 md:px-8 pt-4 pb-4 h-[calc(580px-56px)]">
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_400px] gap-8 items-stretch h-full">
          {/* Left Column */}
          <div className="flex flex-col h-full max-w-[560px]">
            <div className="flex-1">
              <h1 className="text-[22px] md:text-[26px] leading-[1.1] tracking-tight font-bold text-neutral-900">
                What's the main reason for cancelling?
              </h1>
              
              <p className="mt-1 text-[13px] leading-5 text-neutral-700">
                Please take a minute to let us know why:
              </p>

              {/* Error Message */}
              {!selectedReason && (
                <p className="mt-1 text-[11px] text-red-600">
                  To help us understand your experience, please select a reason for cancelling*
                </p>
              )}

              {/* Reason Selection */}
              {!selectedReason && (
                <div className="mt-4 space-y-3">
                  {[
                    { id: 'too-expensive', label: 'Too expensive' },
                    { id: 'platform-not-helpful', label: 'Platform not helpful' },
                    { id: 'not-enough-jobs', label: 'Not enough relevant jobs' },
                    { id: 'decided-not-to-move', label: 'Decided not to move' },
                    { id: 'other', label: 'Other' }
                  ].map((reason) => (
                    <label key={reason.id} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="reason"
                        value={reason.id}
                        checked={selectedReason === reason.id}
                        onChange={() => handleReasonSelect(reason.id as ReasonType)}
                        className="w-4 h-4 text-neutral-900 border-neutral-300 focus:ring-neutral-500 accent-neutral-900"
                      />
                      <span className="text-[15px] text-neutral-800">{reason.label}</span>
                    </label>
                  ))}
                </div>
              )}

              {/* Show selected reason only */}
              {selectedReason && (
                <div className="mt-5">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="reason"
                      value={selectedReason}
                      checked={true}
                      onChange={() => {}}
                      className="w-4 h-4 text-neutral-900 border-neutral-300 focus:ring-neutral-500 accent-neutral-900"
                    />
                    <span className="text-[15px] text-neutral-800">
                      {selectedReason === 'too-expensive' && 'Too expensive'}
                      {selectedReason === 'platform-not-helpful' && 'Platform not helpful'}
                      {selectedReason === 'not-enough-jobs' && 'Not enough relevant jobs'}
                      {selectedReason === 'decided-not-to-move' && 'Decided not to move'}
                      {selectedReason === 'other' && 'Other'}
                    </span>
                  </label>
                </div>
              )}

              {/* Conditional Content Based on Selection */}
              {selectedReason === 'too-expensive' && (
                <div className="mt-2">
                  <p className="text-[13px] font-medium text-neutral-800 mb-2">
                    What would be the maximum you would be willing to pay?*
                  </p>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500">$</span>
                    <input
                      type="text"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      className="w-full h-10 pl-8 pr-3 rounded-xl border border-neutral-200 bg-white text-[13px] text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-black/20"
                      placeholder="Enter amount"
                    />
                  </div>
                </div>
              )}

              {(selectedReason === 'platform-not-helpful' || selectedReason === 'decided-not-to-move' || selectedReason === 'other' || selectedReason === 'not-enough-jobs') && (
                <div className="mt-2">
                  <p className="text-[13px] font-medium text-neutral-800 mb-2">
                    {selectedReason === 'platform-not-helpful' && "What can we change to make the platform more helpful?*"}
                    {selectedReason === 'decided-not-to-move' && "What changed for you to decide to not move?*"}
                    {selectedReason === 'other' && "What would have helped you the most?*"}
                    {selectedReason === 'not-enough-jobs' && "In which way can we make the jobs more relevant?*"}
                  </p>
                  <div className="relative">
                    <textarea
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                      placeholder="Share your thoughts..."
                      className="w-full h-[70px] px-4 py-3 rounded-xl border border-neutral-200 bg-white text-[13px] text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-black/20 resize-none"
                    />
                    <span className="absolute bottom-2 right-3 text-[10px] text-neutral-400">
                      Min 25 characters ({feedback.trim().length}/25)
                    </span>
                  </div>
                  {feedback.trim().length > 0 && feedback.trim().length < 25 && (
                    <p className="mt-1 text-[11px] text-red-600">
                      Please enter at least 25 characters so we can understand your feedback*
                    </p>
                  )}
                </div>
              )}

              {/* Discount Offer Button */}
              <div className="mt-2">
                <button
                  onClick={handleAcceptDiscount}
                  className="w-full h-10 bg-green-600 text-white text-[14px] font-semibold rounded-2xl hover:bg-green-700 transition mb-1"
                >
                  Get 50% off | $12.50 <span className="line-through">$25</span>
                </button>
              </div>
            </div>

            {/* Bottom Section */}
            <div className="flex-shrink-0 mt-6">
              <button
                disabled={!canComplete}
                onClick={handleComplete}
                className={`w-full h-14 rounded-2xl text-[16px] font-semibold transition
                  ${canComplete
                    ? 'bg-neutral-900 text-white hover:bg-black'
                    : 'bg-neutral-100 text-neutral-500 border border-neutral-200 cursor-not-allowed'}`}
              >
                Complete cancellation
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="md:mt-0 h-full flex items-stretch">
            <div className="relative w-full md:w-[400px] h-[220px] md:h-full overflow-hidden rounded-2xl ring-1 ring-black/5 shadow-md">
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
