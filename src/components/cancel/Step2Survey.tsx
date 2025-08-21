'use client';

import Image from 'next/image';
import { useState } from 'react';

interface Step2SurveyProps {
  onBack?: () => void;
  onClose?: () => void;
  onContinue?: () => void;
}

export default function Step2Survey({ onBack, onClose, onContinue }: Step2SurveyProps) {
  const [selectedAnswers, setSelectedAnswers] = useState({
    rolesApplied: '',
    companiesEmailed: '',
    companiesInterviewed: ''
  });

  const handleBack = () => {
    onBack?.();
  };

  const handleClose = () => {
    onClose?.();
  };

  const handleContinue = () => {
    onContinue?.();
  };

  const handleAnswerSelect = (question: keyof typeof selectedAnswers, answer: string) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [question]: answer
    }));
  };

  const canContinue = selectedAnswers.rolesApplied && selectedAnswers.companiesEmailed && selectedAnswers.companiesInterviewed;

  return (
    <div className="mx-auto w-full max-w-[1000px] h-[601px] rounded-2xl bg-white shadow-[0_20px_60px_-20px_rgba(0,0,0,0.35)] ring-1 ring-black/5 overflow-hidden">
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
          <span className="hidden md:inline text-[13px] text-neutral-500">Step 2 of 3</span>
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
      <div className="px-6 md:px-8 pt-6 pb-6 h-[calc(601px-56px)]">
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_400px] gap-8 items-start h-full">
          {/* Left Column */}
          <div className="flex flex-col h-full">
            <div className="flex-1 overflow-y-auto">
              <h1 className="text-[28px] md:text-[32px] leading-[1.1] tracking-tight font-bold text-neutral-900 max-w-[500px]">
                Help us understand how you were using Migrate Mate.
              </h1>

              {/* Question 1 */}
              <div className="mt-6">
                <p className="text-[16px] font-medium text-neutral-800 mb-3">
                  How many roles did you apply for through Migrate Mate?
                </p>
                <div className="grid grid-cols-4 gap-3">
                  {['0', '1 - 5', '6 - 20', '20+'].map((option) => (
                    <button
                      key={option}
                      onClick={() => handleAnswerSelect('rolesApplied', option)}
                      className={`h-11 px-3 rounded-xl border text-[14px] font-medium transition ${
                        selectedAnswers.rolesApplied === option
                          ? 'border-purple-600 bg-purple-600 text-white'
                          : 'border-neutral-200 bg-white text-neutral-800 hover:bg-neutral-50'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question 2 */}
              <div className="mt-6">
                <p className="text-[16px] font-medium text-neutral-800 mb-3">
                  How many companies did you email directly?
                </p>
                <div className="grid grid-cols-4 gap-3">
                  {['0', '1-5', '6-20', '20+'].map((option) => (
                    <button
                      key={option}
                      onClick={() => handleAnswerSelect('companiesEmailed', option)}
                      className={`h-11 px-3 rounded-xl border text-[14px] font-medium transition ${
                        selectedAnswers.companiesEmailed === option
                          ? 'border-purple-600 bg-purple-600 text-white'
                          : 'border-neutral-200 bg-white text-neutral-800 hover:bg-neutral-50'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question 3 */}
              <div className="mt-6">
                <p className="text-[16px] font-medium text-neutral-800 mb-3">
                  How many different companies did you interview with?
                </p>
                <div className="grid grid-cols-4 gap-3">
                  {['0', '1-2', '3-5', '5+'].map((option) => (
                    <button
                      key={option}
                      onClick={() => handleAnswerSelect('companiesInterviewed', option)}
                      className={`h-11 px-3 rounded-xl border text-[14px] font-medium transition ${
                        selectedAnswers.companiesInterviewed === option
                          ? 'border-purple-600 bg-purple-600 text-white'
                          : 'border-neutral-200 bg-white text-neutral-800 hover:bg-neutral-50'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Discount Offer Button */}
              <div className="mt-4">
                <button className="w-full h-12 bg-green-600 text-white text-[15px] font-semibold rounded-2xl hover:bg-green-700 transition mb-2">
                  Get 50% off | $12.50 <span className="line-through">$25</span>
                </button>
              </div>
            </div>

            {/* Bottom Section */}
            <div className="flex-shrink-0 mt-1 pt-1">
              <button
                disabled={!canContinue}
                onClick={handleContinue}
                className={`w-full h-12 rounded-2xl text-[15px] font-medium transition ${
                  canContinue
                    ? 'bg-red-600 text-white hover:bg-red-700'
                    : 'bg-neutral-200 text-neutral-500 cursor-not-allowed'
                }`}
              >
                Continue
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="md:mt-[6px]">
            <div className="relative w-full md:w-[400px] h-[240px] md:h-[501px] overflow-hidden rounded-2xl ring-1 ring-black/5 shadow-md">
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
