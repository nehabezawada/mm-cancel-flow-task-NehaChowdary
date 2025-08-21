'use client';

import React, { useState } from 'react';
import JobCheckCard from '@/components/cancel/JobCheckCard';
import FoundJobCard from '@/components/cancel/FoundJobCard';
import Step2Feedback from '@/components/cancel/Step2Feedback';
import Step2Survey from '@/components/cancel/Step2Survey';
import Step3Feedback from '@/components/cancel/Step3Feedback';
import Step3VisaSupport from '@/components/cancel/Step3VisaSupport';
import SuccessScreen from '@/components/cancel/SuccessScreen';
import CancellationConfirmation from '@/components/cancel/CancellationConfirmation';
import DiscountOffer from '@/components/cancel/DiscountOffer';
import AcceptanceScreen from '@/components/cancel/AcceptanceScreen';

type Step = 'job-question' | 'found-job-survey' | 'feedback' | 'visa-support' | 'success' | 'cancellation-confirmation' | 'discount-offer' | 'acceptance' | 'step2-survey' | 'step3-feedback';

export default function CancelPage() {
  const [currentStep, setCurrentStep] = useState<Step>('job-question');
  const [foundWithMM, setFoundWithMM] = useState<boolean | null>(null);
  const [feedback, setFeedback] = useState('');
  const [needsVisaHelp, setNeedsVisaHelp] = useState<boolean>(false);

  const handleFoundJob = () => {
    setCurrentStep('found-job-survey');
  };

  const handleStillLooking = () => {
    setCurrentStep('discount-offer');
  };

  const handleSurveyComplete = (foundWithMigrateMate: boolean) => {
    console.log('Survey complete, foundWithMigrateMate:', foundWithMigrateMate);
    setFoundWithMM(foundWithMigrateMate);
    // Both Yes and No should go to Step 2 (feedback)
    setCurrentStep('feedback');
  };

  const handleFeedbackComplete = () => {
    console.log('Feedback complete, foundWithMM value:', foundWithMM);
    // Both Yes and No should go to visa support
    setCurrentStep('visa-support');
  };

  const handleVisaComplete = (needsHelp: boolean) => {
    setNeedsVisaHelp(needsHelp);
    setCurrentStep('success');
  };

  const handleDiscountAccept = () => {
    setCurrentStep('acceptance');
  };

  const handleDiscountDecline = () => {
    setCurrentStep('step2-survey');
  };

  const handleAcceptanceComplete = () => {
    setCurrentStep('cancellation-confirmation');
  };

  const handleBack = () => {
    if (currentStep === 'found-job-survey') {
      setCurrentStep('job-question');
    } else if (currentStep === 'feedback') {
      setCurrentStep('found-job-survey');
    } else if (currentStep === 'visa-support') {
      setCurrentStep('feedback');
    } else if (currentStep === 'success') {
      setCurrentStep('visa-support');
    } else if (currentStep === 'cancellation-confirmation') {
      setCurrentStep('acceptance');
    } else if (currentStep === 'discount-offer') {
      setCurrentStep('job-question');
    } else if (currentStep === 'acceptance') {
      setCurrentStep('discount-offer');
    } else if (currentStep === 'step2-survey') {
      setCurrentStep('discount-offer');
    } else if (currentStep === 'step3-feedback') {
      setCurrentStep('step2-survey');
    }
  };

  // Job Question Modal (Initial Step)
  if (currentStep === 'job-question') {
    return (
      <main className="min-h-[100vh] bg-neutral-100 flex items-start md:items-center justify-center p-4 md:p-8">
        <JobCheckCard
          onFoundJob={handleFoundJob}
          onStillLooking={handleStillLooking}
        />
      </main>
    );
  }

  // Found Job Survey Step
  if (currentStep === 'found-job-survey') {
    return (
      <main className="min-h-[100vh] bg-neutral-100 flex items-start md:items-center justify-center p-4 md:p-8">
        <FoundJobCard
          onFoundJob={() => handleSurveyComplete(true)}
          onStillLooking={() => handleSurveyComplete(false)}
          onBack={() => setCurrentStep('job-question')}
          onClose={() => setCurrentStep('job-question')}
        />
      </main>
    );
  }

  // Feedback Step
  if (currentStep === 'feedback') {
    return (
      <main className="min-h-[100vh] bg-neutral-100 flex items-start md:items-center justify-center p-4 md:p-8">
        <Step2Feedback 
          onBack={handleBack}
          onClose={() => setCurrentStep('job-question')}
          onContinue={handleFeedbackComplete}
        />
      </main>
    );
  }

  // Step 2 Survey (from discount offer)
  if (currentStep === 'step2-survey') {
    return (
      <main className="min-h-[100vh] bg-neutral-100 flex items-start md:items-center justify-center p-4 md:p-8">
        <Step2Survey
          onBack={handleBack}
          onClose={() => setCurrentStep('job-question')}
          onContinue={() => setCurrentStep('step3-feedback')}
        />
      </main>
    );
  }

  // Step 3 Feedback (from Step 2)
  if (currentStep === 'step3-feedback') {
    return (
      <main className="min-h-[100vh] bg-neutral-100 flex items-start md:items-center justify-center p-4 md:p-8">
        <Step3Feedback
          onBack={handleBack}
          onClose={() => setCurrentStep('job-question')}
          onComplete={() => setCurrentStep('cancellation-confirmation')}
          onAcceptDiscount={() => setCurrentStep('acceptance')}
        />
      </main>
    );
  }

  // Visa Support Step (Step 3)
  if (currentStep === 'visa-support') {
    return (
      <main className="min-h-[100vh] bg-neutral-100 flex items-start md:items-center justify-center p-4 md:p-8">
        <Step3VisaSupport
          foundWithMM={foundWithMM || false}
          onBack={handleBack}
          onClose={() => setCurrentStep('job-question')}
          onComplete={handleVisaComplete}
        />
      </main>
    );
  }

  // Discount Offer Step
  if (currentStep === 'discount-offer') {
    return (
      <main className="min-h-[100vh] bg-neutral-100 flex items-start md:items-center justify-center p-4 md:p-8">
        <DiscountOffer
          onBack={handleBack}
          onClose={() => setCurrentStep('job-question')}
          onAccept={handleDiscountAccept}
          onDecline={handleDiscountDecline}
        />
      </main>
    );
  }

  // Acceptance Step
  if (currentStep === 'acceptance') {
    return (
      <main className="min-h-[100vh] bg-neutral-100 flex items-start md:items-center justify-center p-4 md:p-8">
        <AcceptanceScreen
          onClose={() => setCurrentStep('job-question')}
          onContinue={handleAcceptanceComplete}
        />
      </main>
    );
  }

  // Success Step (Job Flow)
  if (currentStep === 'success') {
    return (
      <main className="min-h-[100vh] bg-neutral-100 flex items-start md:items-center justify-center p-4 md:p-8">
        <SuccessScreen
          needsVisaHelp={needsVisaHelp}
          variant="job-success"
          onBack={() => setCurrentStep('visa-support')}
          onClose={() => setCurrentStep('job-question')}
          onFinish={() => setCurrentStep('job-question')}
        />
      </main>
    );
  }

  // Cancellation Confirmation Step (Discount Flow)
  if (currentStep === 'cancellation-confirmation') {
    return (
      <main className="min-h-[100vh] bg-neutral-100 flex items-start md:items-center justify-center p-4 md:p-8">
        <CancellationConfirmation
          onBack={() => setCurrentStep('acceptance')}
          onClose={() => setCurrentStep('job-question')}
          onFinish={() => setCurrentStep('job-question')}
        />
      </main>
    );
  }

  return null;
}

