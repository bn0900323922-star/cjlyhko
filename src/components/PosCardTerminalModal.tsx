import React from 'react';
import { Check, ReceiptText } from 'lucide-react';

interface PosCardTerminalStageProps {
  amount: number;
  phase?: 'tapping' | 'success';
  cardLabel?: string;
}

/**
 * Pure white minimal contactless card with a centered, filling faceless puppy silhouette.
 * Deliberately clean and uncluttered.
 */
export const WhitePuppyContactlessCard: React.FC<{
  className?: string;
}> = ({ className = '' }) => {
  return (
    <div
      className={`relative rounded-[14px] bg-white border border-zinc-200 shadow-[0_14px_30px_rgba(0,0,0,0.28)] overflow-hidden flex items-center justify-center ${className}`}
    >
      {/* Centered, filling faceless puppy silhouette (no eyes, nose, or mouth) */}
      <svg
        viewBox="0 0 180 120"
        className="w-[88%] h-[88%]"
        aria-hidden="true"
      >
        {/* Left floppy ear */}
        <path
          d="M64 28 C44 26 28 45 27 69 C26 84 34 94 44 92 C53 90 57 77 60 63 Z"
          fill="#27272A"
        />
        {/* Right floppy ear */}
        <path
          d="M116 28 C136 26 152 45 153 69 C154 84 146 94 136 92 C127 90 123 77 120 63 Z"
          fill="#27272A"
        />
        {/* Sitting body / neck base */}
        <path
          d="M57 86 C52 100 50 112 52 119 L128 119 C130 112 128 100 123 86 Z"
          fill="#27272A"
        />
        {/* Rounded head silhouette (completely faceless) */}
        <path
          d="M90 14 C65 14 48 33 48 59 C48 82 65 98 90 98 C115 98 132 82 132 59 C132 33 115 14 90 14 Z"
          fill="#27272A"
        />
      </svg>
    </div>
  );
};

const KEYPAD_ROWS: Array<Array<{ num: string; sub?: string; isReceipt?: boolean }>> = [
  [
    { num: '1', sub: 'QZ' },
    { num: '2', sub: 'ABC' },
    { num: '3', sub: 'DEF' },
  ],
  [
    { num: '4', sub: 'GHI' },
    { num: '5', sub: 'JKL' },
    { num: '6', sub: 'MNO' },
  ],
  [
    { num: '7', sub: 'PRS' },
    { num: '8', sub: 'TUV' },
    { num: '9', sub: 'WXY' },
  ],
  [
    { num: '', isReceipt: true },
    { num: '0', sub: '—' },
    { num: '·' },
  ],
];

/**
 * Countertop angled black contactless POS card terminal inspired by real tap-to-pay reader:
 * white backlit screen displaying amount + contactless hand-wave emblem, 4 function keys,
 * dark numeric keypad, red/yellow/green physical buttons, and the pure-white faceless puppy
 * card tapping cleanly onto the upper-right NFC edge.
 */
export const PosCardTerminalStage: React.FC<PosCardTerminalStageProps> = ({
  amount,
  phase = 'tapping',
}) => {
  const isSuccess = phase === 'success';

  return (
    <div className="relative w-full h-[252px] rounded-2xl bg-gradient-to-br from-[#F3F1ED] via-[#ECEAE4] to-[#E1DED6] border border-zinc-200 overflow-hidden flex items-center justify-center select-none">
      {/* Subtle marble countertop sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 25%, rgba(255,255,255,0.85) 0%, transparent 45%), radial-gradient(circle at 82% 78%, rgba(212,210,202,0.7) 0%, transparent 50%)',
        }}
      />

      {/* Soft table drop shadow beneath terminal */}
      <div
        aria-hidden="true"
        className="absolute bottom-6 left-1/2 -translate-x-[58%] w-48 h-10 rounded-full bg-black/28 blur-lg rotate-[-12deg]"
      />

      {/* Angled 3D Black POS Terminal */}
      <div
        style={{
          transform: 'perspective(680px) rotateX(24deg) rotateZ(-21deg) translate(-18px, 14px)',
          transformStyle: 'preserve-3d',
        }}
        className="relative w-[170px] rounded-[18px] bg-gradient-to-b from-[#2A2B2E] via-[#1C1D20] to-[#121315] p-[10px] pb-[12px] shadow-[10px_18px_24px_rgba(0,0,0,0.42),inset_0_1px_1px_rgba(255,255,255,0.16)] border border-zinc-700/70"
      >
        {/* Right-side angled printer/NFC body thickness */}
        <div
          aria-hidden="true"
          className="absolute top-[10px] -right-[14px] bottom-[10px] w-[14px] rounded-r-[12px] bg-gradient-to-b from-[#3A3B3F] via-[#2B2C30] to-[#1A1B1E] border-y border-r border-zinc-700/60"
          style={{ transform: 'skewY(-34deg)', transformOrigin: 'left top' }}
        />

        {/* Top paper-roll/NFC reader lip */}
        <div className="mx-auto mb-1.5 h-[5px] w-[72%] rounded-full bg-zinc-800 border-t border-zinc-600/50" />

        {/* Bright White LCD Screen */}
        <div className="relative rounded-[8px] bg-black p-[4px] shadow-inner">
          <div className="relative rounded-[5px] bg-white px-2.5 py-2 text-center text-zinc-900 overflow-hidden min-h-[78px] flex flex-col justify-between">
            {/* Micro status row */}
            <div className="flex items-center justify-between text-[7px] font-bold text-zinc-400">
              <span>NFC</span>
              <span className="tabular-nums">100%</span>
            </div>

            {isSuccess ? (
              <div className="my-auto py-1 flex flex-col items-center gap-0.5 animate-bubble-pop">
                <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                  <Check className="w-4 h-4 stroke-[3]" />
                </div>
                <div className="text-[11px] font-black text-emerald-700 tabular-nums">
                  ¥{amount.toFixed(2)}
                </div>
              </div>
            ) : (
              <div className="my-auto flex flex-col items-center">
                <div className="text-[13px] font-black tracking-tight text-zinc-900 tabular-nums leading-tight">
                  ¥{amount.toFixed(2)}
                </div>
                {/* Contactless wave oval emblem matching reference terminal */}
                <div className="mt-1 w-12 h-7 rounded-full border border-zinc-500/80 flex items-center justify-center relative">
                  <svg viewBox="0 0 36 22" className="w-8 h-5 text-zinc-800" fill="none">
                    <path
                      d="M11 8.2a4.2 4.2 0 0 1 0 5.6"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M14 6.2a7 7 0 0 1 0 9.6"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      className="animate-pulse"
                    />
                    <path
                      d="M17 4.2a9.8 9.8 0 0 1 0 13.6"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      className="animate-pulse"
                    />
                    <rect
                      x="21.5"
                      y="6.5"
                      width="8.5"
                      height="6"
                      rx="1"
                      transform="rotate(14 21.5 6.5)"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    />
                  </svg>
                </div>
              </div>
            )}

            {/* Tiny progress dots */}
            <div className="flex items-center justify-center gap-1 pt-0.5">
              {[0, 1, 2, 3].map((dot) => (
                <span
                  key={dot}
                  className={`w-1 h-1 rounded-full ${
                    isSuccess
                      ? 'bg-emerald-500'
                      : dot === 0 || dot === 1
                      ? 'bg-zinc-700 animate-pulse'
                      : 'bg-zinc-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* 4 Thin Function Keys + Small Menu Key */}
        <div className="grid grid-cols-5 gap-[4px] mt-[6px]">
          {['—', '▲', '▼', '—'].map((sym, i) => (
            <div
              key={i}
              className="h-[11px] rounded-[2px] bg-[#242529] border-t border-zinc-600/50 text-[6px] text-zinc-300 flex items-center justify-center font-bold"
            >
              {sym}
            </div>
          ))}
          <div className="h-[11px] rounded-[2px] bg-zinc-200 border border-zinc-400 flex items-center justify-center">
            <span className="w-[5px] h-[5px] rounded-full border border-zinc-800" />
          </div>
        </div>

        {/* Tactile 3x4 Numeric Keypad */}
        <div className="grid grid-cols-3 gap-[4px] mt-[6px]">
          {KEYPAD_ROWS.flat().map((key, idx) => (
            <div
              key={idx}
              className="h-[17px] rounded-[3px] bg-gradient-to-b from-[#2B2C30] to-[#1F2023] border-t border-zinc-600/45 shadow-[0_1px_1px_rgba(0,0,0,0.65)] px-1 flex items-center justify-center gap-0.5 text-white"
            >
              {key.isReceipt ? (
                <ReceiptText className="w-2.5 h-2.5 text-zinc-300" />
              ) : (
                <>
                  <span className="text-[9.5px] font-bold leading-none tabular-nums">
                    {key.num}
                  </span>
                  {key.sub && (
                    <span className="text-[4.5px] text-zinc-400 font-semibold leading-none tracking-tighter">
                      {key.sub}
                    </span>
                  )}
                </>
              )}
            </div>
          ))}
        </div>

        {/* Bottom Physical Action Keys: Red / Yellow / Green */}
        <div className="grid grid-cols-3 gap-[5px] mt-[6px]">
          <div className="h-[18px] rounded-[4px] bg-gradient-to-b from-[#E5483F] to-[#B82D26] border-t border-red-300/45 shadow-[0_2px_2px_rgba(0,0,0,0.55)]" />
          <div className="h-[18px] rounded-[4px] bg-gradient-to-b from-[#E9C43C] to-[#C29E1C] border-t border-yellow-200/50 shadow-[0_2px_2px_rgba(0,0,0,0.55)]" />
          <div className="h-[18px] rounded-[4px] bg-gradient-to-b from-[#39B54A] to-[#248A32] border-t border-emerald-200/50 shadow-[0_2px_2px_rgba(0,0,0,0.55)]" />
        </div>
      </div>

      {/* Glowing ripple at top-right NFC tap edge */}
      {!isSuccess && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[54px] right-[74px] w-11 h-11 rounded-full border-2 border-zinc-900/20 animate-ping"
        />
      )}

      {/* Minimal Pure-White Faceless Puppy Card tapping upper-right reader edge */}
      <div
        className={`absolute top-[16px] right-[10px] z-20 will-change-transform ${
          isSuccess ? 'pos-card-tapped' : 'pos-card-tap-anim'
        }`}
      >
        <WhitePuppyContactlessCard className="w-[118px] h-[76px]" />
      </div>
    </div>
  );
};
