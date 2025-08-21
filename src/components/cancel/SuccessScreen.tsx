'use client';

import Image from 'next/image';

interface SuccessScreenProps {
  needsVisaHelp?: boolean;
  variant?: 'job-success' | 'discount-success' | 'cancellation';
  onBack?: () => void;
  onClose?: () => void;
  onFinish?: () => void;
}

export default function SuccessScreen({ needsVisaHelp = false, variant = 'cancellation', onBack, onClose, onFinish }: SuccessScreenProps) {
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
            <div className="flex-1 overflow-y-auto">
              {variant === 'cancellation' ? (
                /* Variant C: Discount flow cancellation */
                <div>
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
              ) : needsVisaHelp ? (
                /* Variant B: Job flow - Needs visa help */
                <div>
                  <h1 className="text-[24px] md:text-[28px] leading-[1.1] tracking-tight font-bold text-neutral-900">
                    Your cancellation's all sorted, mate, no more charges.
                  </h1>
                  
                  {/* Contact Information Block */}
                  <div className="mt-2 p-2 bg-neutral-100 rounded-xl border border-neutral-200 shadow-sm">
                    <div className="flex items-start gap-2">
                      <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                        <Image
                          src="/mihailo-profile.jpeg"
                          alt="Mihailo Bozic"
                          width={32}
                          height={32}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-neutral-900 text-[13px]">Mihailo Bozic</div>
                        <div className="text-xs text-neutral-600 mb-1">&lt;mihailo@migratemate.co&gt;</div>
                        
                        {/* Message Content */}
                        <div className="space-y-1">
                          <p className="text-[12px] leading-4 text-neutral-800">
                            I'll be reaching out soon to help with the visa side of things.
                          </p>
                          <p className="text-[12px] leading-4 text-neutral-800">
                            We've got your back, whether it's questions, paperwork, or just figuring out your options.
                          </p>
                          <p className="text-[12px] leading-4 text-neutral-800">
                            Keep an eye on your inbox, I'll be in touch <span className="underline">shortly</span>.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* Variant A: Job flow - No visa help needed */
                <div>
                  <h1 className="text-[32px] md:text-[36px] leading-[1.1] tracking-tight font-bold text-neutral-900">
                    All done, your cancellation's been processed.
                  </h1>
                  
                  <p className="mt-3 text-[15px] leading-6 text-neutral-800">
                    We're stoked to hear you've landed a job and sorted your visa.
                  </p>
                  
                  <p className="mt-2 text-[15px] leading-6 text-neutral-800">
                    Big congrats from the team. 👋
                  </p>
                </div>
              )}
            </div>

            {/* Bottom Section */}
            <div className="flex-shrink-0 mt-4">
              <button
                onClick={handleFinish}
                className="w-full h-12 rounded-2xl bg-purple-600 text-white text-[15px] font-semibold hover:bg-purple-700 transition"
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
