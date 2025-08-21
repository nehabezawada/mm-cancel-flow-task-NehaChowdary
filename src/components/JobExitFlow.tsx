'use client';

import Image from 'next/image';
import React, { useMemo, useState } from 'react';
import clsx from 'clsx';

type Step = 1 | 2 | 3;

export default function JobExitFlow({ onDone }: { onDone?: () => void }) {
  const [step, setStep] = useState<Step>(1);
  const [foundWithMM, setFoundWithMM] = useState<null | boolean>(null);
  const [freeText, setFreeText] = useState('');
  const [visaSupport, setVisaSupport] = useState<null | boolean>(null);

  const canContinueStep1 = foundWithMM !== null;
  const canContinueStep2 = freeText.trim().length >= 25;
  const canFinish = visaSupport !== null;

  const imageHeightClass = useMemo(() => {
    if (step === 1) return 'h-[512px]';
    if (step === 2) return 'h-[377px]';
    return 'h-[335px]';
  }, [step]);

  return (
    <div
      className={clsx(
        'w-full max-w-[1000px] rounded-2xl bg-white ring-1 ring-black/5',
        'shadow-[0_20px_60px_-20px_rgba(0,0,0,0.35)] overflow-hidden'
      )}
    >
      <TopBar step={step} onBack={() => setStep((s) => (s > 1 ? ((s - 1) as Step) : s))} />

      <div className="px-6 md:px-8 pt-6 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_400px] gap-8 items-start">
          {/* Left */}
          <div>
            {step === 1 && (
              <Step1
                foundWithMM={foundWithMM}
                onChoose={setFoundWithMM}
              />
            )}

            {step === 2 && (
              <Step2 value={freeText} onChange={setFreeText} />
            )}

            {step === 3 && (
              <Step3
                foundWithMM={!!foundWithMM}
                visaSupport={visaSupport}
                onChoose={setVisaSupport}
              />
            )}

            {/* Divider */}
            <div className="mt-6 md:mt-8 h-px bg-neutral-200" />

            {/* Footer button */}
            <div className="mt-4">
              {step < 3 ? (
                <button
                  type="button"
                  disabled={step === 1 ? !canContinueStep1 : !canContinueStep2}
                  onClick={() => setStep((s) => ((s + 1) as Step))}
                  className={clsx(
                    'w-full h-14 rounded-xl text-[17px] font-medium',
                    'transition disabled:opacity-60 disabled:cursor-not-allowed',
                    'bg-neutral-900 text-white hover:bg-neutral-800 active:bg-neutral-800',
                    (step === 1 ? !canContinueStep1 : !canContinueStep2) && 'bg-neutral-200 text-neutral-500 hover:none active:none'
                  )}
                >
                  Continue
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!canFinish}
                  onClick={() => onDone?.()}
                  className={clsx(
                    'w-full h-14 rounded-xl text-[17px] font-medium',
                    'transition disabled:opacity-60 disabled:cursor-not-allowed',
                    'bg-neutral-900 text-white hover:bg-neutral-800 active:bg-neutral-800',
                    !canFinish && 'bg-neutral-200 text-neutral-500 hover:none active:none'
                  )}
                >
                  Complete cancellation
                </button>
              )}
            </div>
          </div>

          {/* Right image */}
          <div className="md:mt-[6px]">
            <div className={clsx('relative w-full overflow-hidden rounded-2xl ring-1 ring-black/5 shadow-md', imageHeightClass)}>
              <Image
                src="/empire-state-compressed.jpg"
                alt="Empire State Building, New York City"
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── subcomponents ───────────────────────── */

function TopBar({ step, onBack }: { step: Step; onBack: () => void }) {
  return (
    <div className="flex items-center justify-between px-4 md:px-6 h-[56px] border-b border-neutral-200">
      <button
        className="inline-flex items-center gap-2 text-[15px] text-neutral-600 hover:text-neutral-800"
        onClick={onBack}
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
              className={clsx(
                'h-2 w-10 rounded-full',
                i <= step ? 'bg-emerald-500' : 'bg-neutral-300'
              )}
            />
          ))}
        </div>
        <span className="hidden md:inline text-[13px] text-neutral-500">Step {step} of 3</span>
      </div>
    </div>
  );
}

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[18px] md:text-[18px] leading-7 text-neutral-800 mb-3">
      {children}
    </p>
  );
}

function Pill({
  active,
  children,
  onClick,
}: {
  active?: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={clsx(
        'h-12 px-6 rounded-xl border text-[16px] font-medium',
        'transition shadow-sm',
        active
          ? 'border-neutral-900 bg-neutral-900 text-white'
          : 'border-neutral-200 bg-white text-neutral-800 hover:bg-neutral-50'
      )}
    >
      {children}
    </button>
  );
}

/* Step 1 */
function Step1({
  foundWithMM,
  onChoose,
}: {
  foundWithMM: boolean | null;
  onChoose: (v: boolean) => void;
}) {
  return (
    <div>
      <h1 className="text-[44px] md:text-[48px] leading-[1.06] tracking-tight text-neutral-900">
        Congrats on the new role! <span className="align-middle">🎉</span>
      </h1>

      <div className="mt-6 space-y-8">
        <div>
          <GroupLabel>Did you find this job with MigrateMate?*</GroupLabel>
          <div className="grid grid-cols-2 gap-4 max-w-[620px]">
            <Pill active={foundWithMM === true} onClick={() => onChoose(true)}>Yes</Pill>
            <Pill active={foundWithMM === false} onClick={() => onChoose(false)}>No</Pill>
          </div>
        </div>

        <div>
          <GroupLabel>How many roles did you <span className="underline underline-offset-[6px] decoration-neutral-300">apply</span> for through Migrate Mate?*</GroupLabel>
          <div className="grid grid-cols-4 gap-4 max-w-[740px]">
            {['0', '1 – 5', '6 – 20', '20+'].map((t, i) => (
              <Pill key={i} onClick={() => {}}>{t}</Pill>
            ))}
          </div>
        </div>

        <div>
          <GroupLabel>How many companies did you <span className="underline underline-offset-[6px] decoration-neutral-300">email</span> directly?*</GroupLabel>
          <div className="grid grid-cols-4 gap-4 max-w-[740px]">
            {['0', '1–5', '6–20', '20+'].map((t, i) => (
              <Pill key={i} onClick={() => {}}>{t}</Pill>
            ))}
          </div>
        </div>

        <div>
          <GroupLabel>How many different companies did you <span className="underline underline-offset-[6px] decoration-neutral-300">interview</span> with?*</GroupLabel>
          <div className="grid grid-cols-4 gap-4 max-w-[740px]">
            {['0', '1–2', '3–5', '5+'].map((t, i) => (
              <Pill key={i} onClick={() => {}}>{t}</Pill>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* Step 2 */
function Step2({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const len = value.trim().length;

  return (
    <div>
      <h1 className="text-[44px] md:text-[48px] leading-[1.05] tracking-tight text-neutral-900">
        What's one thing you wish we could've helped you with?
      </h1>

      <p className="mt-4 max-w-[640px] text-[16px] leading-7 text-neutral-600">
        We're always looking to improve, your thoughts can help us make Migrate Mate
        more useful for others.*
      </p>

      <div className="mt-4 relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Share your thoughts…"
          className={clsx(
            'w-full max-w-[680px] h-[200px] resize-none rounded-xl',
            'border border-neutral-200 bg-white p-4 pr-28 shadow-sm',
            'text-[16px] leading-6 text-neutral-800 placeholder:text-neutral-400',
            'focus:outline-none focus:ring-2 focus:ring-black/10'
          )}
        />
        <span className="pointer-events-none absolute right-4 bottom-3 text-[13px] text-neutral-500">
          Min 25 characters ({len}/25)
        </span>
      </div>
    </div>
  );
}

/* Step 3 */
function Step3({
  foundWithMM,
  visaSupport,
  onChoose,
}: {
  foundWithMM: boolean;
  visaSupport: boolean | null;
  onChoose: (v: boolean) => void;
}) {
  return (
    <div>
      {foundWithMM ? (
        <h1 className="text-[44px] md:text-[48px] leading-[1.05] tracking-tight text-neutral-900 max-w-[760px]">
          We helped you land the job, now let's help you secure your visa.
        </h1>
      ) : (
        <div className="max-w-[760px]">
          <div className="text-[44px] md:text-[48px] leading-[1.05] tracking-tight text-neutral-900">
            You landed the job!
          </div>
          <div className="text-[44px] md:text-[48px] italic leading-[1.05] tracking-tight text-neutral-900">
            That's what we live for.
          </div>
          <p className="mt-4 text-[16px] leading-7 text-neutral-700">
            Even if it wasn't through Migrate Mate, let us help get your visa sorted.
          </p>
        </div>
      )}

      <div className="mt-6">
        <GroupLabel>
          Is your company providing an immigration lawyer to help with your visa?
        </GroupLabel>
        <div className="flex gap-4">
          <Pill active={visaSupport === true} onClick={() => onChoose(true)}>Yes</Pill>
          <Pill active={visaSupport === false} onClick={() => onChoose(false)}>No</Pill>
        </div>
      </div>
    </div>
  );
}
