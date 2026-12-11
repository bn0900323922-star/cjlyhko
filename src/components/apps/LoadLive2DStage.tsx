import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CompanionDecor, LoadAction, LoadEmotion } from '../../types';
import {
  LOAD_DEFAULT_SPRITE_SRC,
  LOAD_SPRITE_ASPECT_RATIO,
  pickLoadDifferentialSprite,
  preloadCoreLoadDiffSprites,
} from '../../data/loadExpressions';

export type TouchInteractionZone = 'pet_head' | 'poke_cheek' | 'caught_peek' | 'touch_outfit';

export const DECOR_OPTIONS: Array<{ id: CompanionDecor; label: string }> = [
  { id: 'pure_black', label: '浅灰白渐变' },
];

export function normalizeCompanionDecor(_decor?: CompanionDecor | string): CompanionDecor {
  return 'pure_black';
}

export interface LoadDifferentialFigureProps {
  emotion: LoadEmotion;
  action?: LoadAction;
  actionSeq?: number;
  isCharacterSpeaking?: boolean;
  characterName: string;
  replyText?: string;
  userText?: string;
  speechKey?: string;
  headAnchorRef?: React.RefObject<HTMLDivElement | null>;
  disableMotion?: boolean;
}

/**
 * Unified 2D differential sprite renderer shared by both Companion (陪伴) and Video Call (视讯)
 * so Load has the exact same uniform scale, alignment, breathing motion, and zero-flicker expression switching.
 */
export const LoadDifferentialFigure: React.FC<LoadDifferentialFigureProps> = ({
  emotion,
  action = 'none',
  actionSeq = 0,
  isCharacterSpeaking = false,
  characterName,
  replyText = '',
  userText = '',
  speechKey = '',
  headAnchorRef,
  disableMotion = false,
}) => {
  const [mouthOpenPhase, setMouthOpenPhase] = useState(false);
  const rigRef = useRef<HTMLDivElement>(null);
  const isSpeakingRef = useRef(isCharacterSpeaking);
  isSpeakingRef.current = isCharacterSpeaking;

  const actionPulseRef = useRef<{ kind: LoadAction; at: number }>({ kind: 'none', at: 0 });
  useEffect(() => {
    if (action && action !== 'none') {
      actionPulseRef.current = { kind: action, at: performance.now() };
    }
  }, [action, actionSeq]);

  useEffect(() => {
    preloadCoreLoadDiffSprites();
  }, []);

  // Keep expression calm and steady while speaking — never rapidly toggle full-body drawings every 185ms
  useEffect(() => {
    setMouthOpenPhase(isCharacterSpeaking);
  }, [isCharacterSpeaking]);

  const stableSeedKey = useMemo(() => {
    const base = (speechKey || '').split('_seg_')[0];
    return `${emotion}::${base}`;
  }, [emotion, speechKey]);

  const lockedReplyTextRef = useRef<{ key: string; text: string }>({ key: '', text: '' });
  if (lockedReplyTextRef.current.key !== stableSeedKey) {
    lockedReplyTextRef.current = { key: stableSeedKey, text: replyText };
  }

  const targetSprite = useMemo(
    () =>
      pickLoadDifferentialSprite({
        emotion,
        isSpeaking: isCharacterSpeaking,
        mouthOpenPhase,
        replyText: lockedReplyTextRef.current.text,
        userText,
        seedKey: stableSeedKey,
      }),
    [emotion, isCharacterSpeaking, mouthOpenPhase, userText, stableSeedKey]
  );

  // Zero-flicker solid-base crossfade: wait until target WebP is decoded, then dissolve smoothly over the prior frame
  const [displayedSrc, setDisplayedSrc] = useState<string>(
    () => targetSprite.src || LOAD_DEFAULT_SPRITE_SRC
  );
  const [prevSrc, setPrevSrc] = useState<string | null>(null);
  const [incomingVisible, setIncomingVisible] = useState(true);
  const displayedSrcRef = useRef(displayedSrc);
  displayedSrcRef.current = displayedSrc;
  const crossfadeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (crossfadeTimerRef.current) {
        window.clearTimeout(crossfadeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (targetSprite.src === displayedSrcRef.current) return;
    let cancelled = false;
    const commitSrc = (nextSrc: string) => {
      if (cancelled || nextSrc === displayedSrcRef.current) return;
      const oldSrc = displayedSrcRef.current;
      if (crossfadeTimerRef.current) {
        window.clearTimeout(crossfadeTimerRef.current);
      }
      setPrevSrc(oldSrc);
      setIncomingVisible(false);
      setDisplayedSrc(nextSrc);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          if (!cancelled) setIncomingVisible(true);
        });
      });
      crossfadeTimerRef.current = window.setTimeout(() => {
        if (!cancelled) setPrevSrc(null);
        crossfadeTimerRef.current = null;
      }, 210);
    };
    const loader = new Image();
    loader.onload = () => commitSrc(targetSprite.src);
    loader.onerror = () => commitSrc(LOAD_DEFAULT_SPRITE_SRC);
    loader.src = targetSprite.src;
    if (loader.complete) {
      commitSrc(targetSprite.src);
    }
    return () => {
      cancelled = true;
    };
  }, [targetSprite.src]);

  // Subtle natural breathing + reaction micro-motion (disabled when caller requests a completely steady figure)
  useEffect(() => {
    if (disableMotion) {
      if (rigRef.current) {
        rigRef.current.style.transform = 'none';
      }
      return;
    }
    let rafId = 0;
    const startMs = performance.now();

    const tick = (now: number) => {
      const t = (now - startMs) / 1000;
      let dy = Math.sin(t * 1.45) * 1.6 + (isSpeakingRef.current ? Math.sin(t * 3.1) * 0.45 : 0);
      let rot = Math.sin(t * 0.65) * 0.35;
      let scale = 1;

      const elapsedAct = (now - actionPulseRef.current.at) / 1000;
      if (elapsedAct >= 0 && elapsedAct < 1.1 && actionPulseRef.current.kind !== 'none') {
        const env = Math.sin((elapsedAct / 1.1) * Math.PI);
        const k = actionPulseRef.current.kind;
        if (k === 'head_tilt') rot += env * 1.15;
        else if (k === 'lean_in') scale += env * 0.016;
        else if (k === 'pat_head') dy -= env * 2.2;
        else if (k === 'relax_sigh' || k === 'stretch') dy += env * 1.8;
      }

      if (rigRef.current) {
        rigRef.current.style.transform = `translate3d(0px, ${dy.toFixed(2)}px, 0) rotate(${rot.toFixed(
          3
        )}deg) scale(${scale.toFixed(4)})`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [disableMotion]);

  return (
    <div className="relative h-[156%] pt-[3%] flex items-start justify-center pointer-events-none">
      <div
        ref={rigRef}
        style={{
          aspectRatio: String(LOAD_SPRITE_ASPECT_RATIO),
          transform: disableMotion ? 'none' : undefined,
        }}
        className={`relative h-full max-w-none origin-top pointer-events-auto${
          disableMotion ? '' : ' will-change-transform'
        }`}
      >
        <div ref={headAnchorRef} className="relative w-full h-full">
          {prevSrc && (
            <img
              src={prevSrc}
              alt=""
              aria-hidden="true"
              draggable={false}
              referrerPolicy="no-referrer"
              style={{
                filter: 'drop-shadow(0 6px 14px rgba(0, 0, 0, 0.14))',
              }}
              className="absolute inset-0 z-10 w-full h-full object-contain select-none pointer-events-none"
            />
          )}
          <img
            src={displayedSrc}
            alt={characterName}
            draggable={false}
            referrerPolicy="no-referrer"
            style={{
              filter: 'drop-shadow(0 6px 14px rgba(0, 0, 0, 0.14))',
              opacity: incomingVisible ? 1 : 0,
              transition: prevSrc ? 'opacity 180ms ease-out' : 'none',
            }}
            className="relative z-20 w-full h-full object-contain select-none"
          />
        </div>
      </div>
    </div>
  );
};

interface LoadLive2DStageProps {
  decor: CompanionDecor;
  emotion: LoadEmotion;
  action: LoadAction;
  actionSeq: number;
  isTypingByUser: boolean;
  isCharacterSpeaking: boolean;
  characterName: string;
  replyText?: string;
  userText?: string;
  speechKey?: string;
  cameraMonitorEnabled?: boolean;
  onCameraSnapshot?: (base64Jpeg: string) => void;
  onInteract: (zone: TouchInteractionZone) => void;
}

const DecoratedBackdrop: React.FC<{ decor: CompanionDecor }> = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        background:
          'linear-gradient(180deg, #ffffff 0%, #f4f5f7 48%, #e4e6eb 82%, #d5d8e0 100%)',
      }}
    />
  );
};

export const LoadLive2DStage: React.FC<LoadLive2DStageProps> = ({
  decor,
  emotion,
  action,
  actionSeq,
  isCharacterSpeaking,
  characterName,
  replyText,
  userText,
  speechKey,
  onInteract,
}) => {
  const headAnchorRef = useRef<HTMLDivElement>(null);
  const lastTapRef = useRef<{ time: number; x: number; y: number }>({ time: 0, x: 0, y: 0 });
  const warmthTimerRef = useRef<number | null>(null);
  const [showPatWarmth, setShowPatWarmth] = useState(false);

  useEffect(() => {
    if (action === 'pat_head') {
      setShowPatWarmth(true);
      const t = window.setTimeout(() => setShowPatWarmth(false), 2200);
      return () => window.clearTimeout(t);
    }
  }, [action, actionSeq]);

  useEffect(() => {
    return () => {
      if (warmthTimerRef.current) {
        window.clearTimeout(warmthTimerRef.current);
      }
    };
  }, []);

  const classifyTouchZone = (clientY: number): TouchInteractionZone => {
    const rect = headAnchorRef.current?.getBoundingClientRect();
    if (!rect) return 'touch_outfit';
    const relY = (clientY - rect.top) / rect.height;
    if (relY < 0.16) return 'pet_head';
    if (relY < 0.265) return 'poke_cheek';
    return 'touch_outfit';
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = headAnchorRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) return;

    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;
    const hitHead = relX >= 0.3 && relX <= 0.7 && relY >= 0.02 && relY <= 0.28;
    const hitTorso = relX >= 0.22 && relX <= 0.78 && relY > 0.28 && relY <= 0.74;
    if (!hitHead && !hitTorso) {
      return;
    }

    const nowMs = Date.now();
    const prevTap = lastTapRef.current;
    const isDoubleTap =
      nowMs - prevTap.time <= 380 && Math.hypot(e.clientX - prevTap.x, e.clientY - prevTap.y) <= 44;
    if (!isDoubleTap) {
      lastTapRef.current = { time: nowMs, x: e.clientX, y: e.clientY };
      return;
    }
    lastTapRef.current = { time: 0, x: 0, y: 0 };

    const zone = classifyTouchZone(e.clientY);
    if (zone === 'pet_head') {
      setShowPatWarmth(true);
      if (warmthTimerRef.current) window.clearTimeout(warmthTimerRef.current);
      warmthTimerRef.current = window.setTimeout(() => {
        setShowPatWarmth(false);
        warmthTimerRef.current = null;
      }, 1800);
    }

    onInteract(zone);
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      className="relative w-full h-full flex items-start justify-center overflow-hidden touch-none cursor-pointer"
    >
      <DecoratedBackdrop decor={decor} />

      {showPatWarmth && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[6%] left-[24%] right-[24%] z-20 flex justify-center"
        >
          <div
            className="w-28 h-12 rounded-full blur-xl opacity-75"
            style={{
              background:
                'radial-gradient(circle, rgba(245,194,142,0.5) 0%, rgba(244,174,146,0.2) 60%, transparent 100%)',
            }}
          />
        </div>
      )}

      <LoadDifferentialFigure
        emotion={emotion}
        action={action}
        actionSeq={actionSeq}
        isCharacterSpeaking={isCharacterSpeaking}
        characterName={characterName}
        replyText={replyText}
        userText={userText}
        speechKey={speechKey}
        headAnchorRef={headAnchorRef}
        disableMotion
      />
    </div>
  );
};
