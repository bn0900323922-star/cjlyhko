import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  Volume2,
  VolumeX,
  MessageSquareText,
  Send,
  AlertCircle,
  Camera,
  Image as ImageIcon,
  SwitchCamera,
  Trash2,
  X,
} from 'lucide-react';
import {
  BlockedChannelsState,
  BrowserHistoryItem,
  CharacterCard,
  ChatMessage,
  CompanionDecor,
  ContactsMessage,
  EngineConfig,
  LoadAction,
  LoadEmotion,
  MemoryItem,
  PhoneAppId,
  UserLocationSnapshot,
  UserPersona,
  VoicePreset,
  WeatherSnapshot,
  WorldbookEntry,
} from '../../types';
import {
  buildRoleplayPrompt,
  cleanStrictSpokenText,
  normalizeLiteralEscapes,
  splitJaPauseSegments,
  splitSpokenPauseSegments,
} from '../../utils/promptBuilder';
import { readJsonSafe, toCustomApiPayload } from '../../utils/apiClient';
import { compressImageFile } from '../../utils/imageCompress';
import { playTypewriterTick, playWechatSendChime } from '../../utils/sound';
import {
  playLoadJapaneseVoice,
  prefetchLoadJapaneseVoice,
  stopLoadVoice,
  unlockVoicePlayback,
} from '../../utils/tts';
import { PhoneStatusBar } from '../PhoneStatusBar';
import { MoodStatusBar } from '../MoodStatusBar';
import {
  LoadLive2DStage,
  TouchInteractionZone,
  normalizeCompanionDecor,
} from './LoadLive2DStage';
import { normalizeVnEmotion } from '../../data/loadPatchManifest';
import { resolveSynchronizedLoadEmotion } from '../../data/loadExpressions';

interface CompanionAppProps {
  timeText: string;
  activeCharacter: CharacterCard;
  userPersona: UserPersona;
  worldbook: WorldbookEntry[];
  memories: MemoryItem[];
  engine: EngineConfig;
  decor: CompanionDecor;
  defaultEmotion: LoadEmotion;
  companionMessages: ChatMessage[];
  weatherSnapshot?: WeatherSnapshot;
  gpsLocation?: UserLocationSnapshot;
  cameraMonitorEnabled?: boolean;
  onToggleCameraMonitor?: () => void;
  autoPlayVoice?: boolean;
  onToggleAutoPlayVoice?: () => void;
  onBack: () => void;
  onChangeDecor: (decor: CompanionDecor) => void;
  onChangeDefaultEmotion: (emotion: LoadEmotion) => void;
  onChangeVoicePreset?: (preset: VoicePreset) => void;
  onUpdateMessages: (next: ChatMessage[]) => void;
  onStartCall?: (mode: 'video' | 'audio') => void;
  onLockApp?: (appId: PhoneAppId, reason: string) => void;
  onCharBuyMallGift?: (query: string) => void;
  onCharIncomingCall?: (mode: 'video' | 'audio', openingLine: string) => void;
  onTriggerAngryIntrusion?: (line: string) => void;
  moodScore?: number;
  onBoostMood?: (delta: number) => void;
  onOpenLocks?: () => void;
  wechatMessages?: ChatMessage[];
  contactsMessages?: ContactsMessage[];
  browserHistory?: BrowserHistoryItem[];
  blockedChannels?: BlockedChannelsState;
  latestCaptureEvent?: {
    kind: 'screenshot' | 'screen_recording' | 'photo';
    at: number;
  } | null;
  recentCaptureHint?: string;
}

const HEAD_PAT_VARIETY_THEMES = [
  '耳尖发热装作镇定反客为主',
  '顺势偏头往掌心里轻蹭，顺便抱怨你手有点凉',
  '小声哼了一声，说只有你能这样碰他头发',
  '把你手腕反握住，问是不是刚惹了什么祸才来哄他',
  '提起之前梦里和猫耳有关的小事反过来逗你',
  '顺着你的指尖垂眼笑了一下，要你今晚哪也不准去',
  '一边让你摸，一边拿刚看到的天气或夜宵顺便叮嘱你两句',
  '反问你摸完之后打算怎么补偿他今天的等待',
  '装作很受用其实尾巴都要翘起来，提醒你手别停下',
  '故意靠近半步，说刚刚其实一直在看着屏幕那头的你',
];

// Facially cohesive neighbor expressions so transitions inside a single reply never snap abruptly
const NATURAL_EMOTION_TRANSITIONS: Record<LoadEmotion, readonly LoadEmotion[]> = {
  neutral: ['smile', 'shy', 'smirk', 'closed_smile', 'frown', 'cold'],
  smile: ['closed_smile', 'blush', 'neutral', 'smirk', 'closed_blush_smile'],
  closed_smile: ['smile', 'closed_blush_smile', 'neutral', 'shy'],
  closed_blush_smile: ['blush', 'smile', 'closed_smile', 'shy'],
  smirk: ['smile', 'neutral', 'blush', 'cold', 'frown'],
  shy: ['blush', 'neutral', 'closed_smile', 'smile', 'deep_blush'],
  blush: ['closed_blush_smile', 'shy', 'smile', 'deep_blush', 'neutral'],
  deep_blush: ['blush', 'shy', 'closed_blush_smile'],
  cold: ['neutral', 'frown', 'smirk', 'sad'],
  frown: ['cold', 'neutral', 'sad', 'angry'],
  angry: ['frown', 'cold', 'neutral'],
  sad: ['frown', 'neutral', 'shy', 'closed_smile', 'cold'],
  surprised: ['neutral', 'smile', 'shy', 'blush', 'frown'],
};

function planReplySegmentEmotions(
  segments: string[],
  userText: string,
  primaryEmotion: LoadEmotion,
  llmEmotion: LoadEmotion
): LoadEmotion[] {
  if (segments.length <= 1) return segments.map(() => primaryEmotion);

  const maxDistinct = segments.length >= 4 ? 4 : Math.min(3, segments.length);
  const plan: LoadEmotion[] = [primaryEmotion];
  const used = new Set<LoadEmotion>([primaryEmotion]);
  let current = primaryEmotion;
  let lastSwitchIdx = 0;

  for (let i = 1; i < segments.length; i += 1) {
    if (used.size >= maxDistinct) {
      plan.push(current);
      continue;
    }

    const segText = segments[i];
    const segsSinceSwitch = i - lastSwitchIdx;
    const rawSeg = resolveSynchronizedLoadEmotion({
      userText,
      replyText: segText,
      llmEmotion,
    });
    const neighbors = NATURAL_EMOTION_TRANSITIONS[current] || NATURAL_EMOTION_TRANSITIONS.neutral;
    const isExplicitStrongShift =
      (rawSeg === 'angry' || rawSeg === 'sad' || rawSeg === 'surprised') &&
      rawSeg !== current &&
      !used.has(rawSeg);
    const isNaturalRawShift =
      rawSeg !== current && !used.has(rawSeg) && neighbors.includes(rawSeg);

    // Target roughly once every 1–2 sentences: shift on the next sentence when semantics clearly move
    // to a compatible face, or step softly after holding the same face for 2 sentences (or long 1st line).
    const prevLen = (segments[i - 1] || '').trim().length;
    const shouldGentleStep =
      segsSinceSwitch >= 2 || (segsSinceSwitch === 1 && prevLen >= 10 && segText.trim().length >= 5);

    if (isExplicitStrongShift || (isNaturalRawShift && segsSinceSwitch >= 1)) {
      current = rawSeg;
      used.add(current);
      lastSwitchIdx = i;
    } else if (shouldGentleStep) {
      const hashSeed = segText.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), i * 17);
      const available = neighbors.filter((emo) => !used.has(emo));
      if (available.length > 0) {
        // Favor the top 2–3 closest faces for organic micro-expressions
        const pool = available.slice(0, Math.min(3, available.length));
        current = pool[hashSeed % pool.length];
        used.add(current);
        lastSwitchIdx = i;
      }
    }

    plan.push(current);
  }

  return plan;
}

export const CompanionApp: React.FC<CompanionAppProps> = ({
  timeText,
  activeCharacter,
  userPersona,
  worldbook,
  memories,
  engine,
  decor,
  defaultEmotion,
  companionMessages,
  weatherSnapshot,
  gpsLocation,
  cameraMonitorEnabled = true,
  autoPlayVoice = true,
  onToggleAutoPlayVoice,
  onBack,
  onUpdateMessages,
  onLockApp,
  onCharBuyMallGift,
  onCharIncomingCall,
  onTriggerAngryIntrusion,
  moodScore,
  onBoostMood,
  onOpenLocks,
  wechatMessages = [],
  contactsMessages = [],
  browserHistory = [],
  blockedChannels,
  latestCaptureEvent,
  recentCaptureHint,
}) => {
  const [input, setInput] = useState('');
  const [isReplying, setIsReplying] = useState(false);
  const [isSpeakingLip, setIsSpeakingLip] = useState(false);
  const [isLoadingVoice, setIsLoadingVoice] = useState(false);
  const [isPlayingVoice, setIsPlayingVoice] = useState(false);
  const [voiceErrorMsg, setVoiceErrorMsg] = useState('');
  const [errorBanner, setErrorBanner] = useState('');
  const [failedSnapshot, setFailedSnapshot] = useState<ChatMessage[] | null>(null);
  const [failedCue, setFailedCue] = useState<string | undefined>(undefined);
  const [failedIsProactive, setFailedIsProactive] = useState(false);
  const [failedPhoto, setFailedPhoto] = useState<{
    base64: string;
    mimeType: string;
    imageCue?: string;
  } | null>(null);
  const [pendingPhoto, setPendingPhoto] = useState<{
    dataUrl: string;
    base64: string;
    mimeType: string;
  } | null>(null);
  const [sentPhotoPreview, setSentPhotoPreview] = useState<string | null>(null);
  const [photoMenuOpen, setPhotoMenuOpen] = useState(false);
  const [cameraModalOpen, setCameraModalOpen] = useState(false);
  const [cameraFacing, setCameraFacing] = useState<'environment' | 'user'>('environment');
  const [cameraError, setCameraError] = useState('');
  const [historyOpen, setHistoryOpen] = useState(false);
  const [confirmClearHistory, setConfirmClearHistory] = useState(false);
  const historyEndRef = useRef<HTMLDivElement | null>(null);
  const cameraVideoRef = useRef<HTMLVideoElement | null>(null);
  const cameraStreamRef = useRef<MediaStream | null>(null);
  const cameraCaptureInputRef = useRef<HTMLInputElement | null>(null);
  const albumInputRef = useRef<HTMLInputElement | null>(null);

  const [currentEmotion, setCurrentEmotion] = useState<LoadEmotion>(() =>
    normalizeVnEmotion(defaultEmotion)
  );
  const [currentAction, setCurrentAction] = useState<LoadAction>('none');
  const [actionSeq, setActionSeq] = useState(0);
  const lastHandledCaptureAtRef = useRef<number>(0);

  const [stageSpeech, setStageSpeech] = useState<{
    id: string;
    segments: string[];
    jaSegments?: string[];
    activeIndex: number;
    actionText?: string;
  } | null>(null);
  const [visibleSpeechChars, setVisibleSpeechChars] = useState(0);
  const speechTypeTimerRef = useRef<number | null>(null);
  const lastCamSightAtRef = useRef<number>(0);

  const lastUserSpeechRef = useRef<string>('');
  const committedUserSpeechRef = useRef<string>('');
  const recentUtterancesRef = useRef<string[]>([]);
  const patCountRef = useRef<number>(0);

  const lipTimerRef = useRef<number | null>(null);
  const playbackSeqRef = useRef<number>(0);
  const activeChatAbortRef = useRef<AbortController | null>(null);
  const unmountedRef = useRef<boolean>(false);
  const autoPlayVoiceRef = useRef<boolean>(autoPlayVoice);
  autoPlayVoiceRef.current = autoPlayVoice;

  const companionMessagesRef = useRef<ChatMessage[]>(companionMessages);
  companionMessagesRef.current = companionMessages;

  const inputValueRef = useRef<string>(input);
  inputValueRef.current = input;
  const isComposingRef = useRef<boolean>(false);
  const isInputFocusedRef = useRef<boolean>(false);
  const inputActivelyHeldRef = useRef<boolean>(false);
  const pendingUserReplyRef = useRef<boolean>(false);
  const lastSentAtRef = useRef<number>(0);
  const replyDelayTimerRef = useRef<number | null>(null);

  const lastActivityAtRef = useRef<number>(Date.now());
  const nextProactiveDelayRef = useRef<number>(140000 + Math.random() * 80000);
  const consecutiveProactiveRef = useRef<number>(0);

  const normalizedDecor = normalizeCompanionDecor(decor);

  const charMessages = useMemo(
    () => companionMessages.filter((m) => m.characterId === activeCharacter.id),
    [companionMessages, activeCharacter.id]
  );

  const latestCharacterMsg = useMemo(
    () => [...charMessages].reverse().find((m) => m.sender === 'character') || null,
    [charMessages]
  );

  useEffect(() => {
    if (!historyOpen) return;
    const raf = window.requestAnimationFrame(() => {
      historyEndRef.current?.scrollIntoView({ block: 'end' });
    });
    return () => window.cancelAnimationFrame(raf);
  }, [historyOpen, charMessages.length]);

  const rememberUtterance = (line: string) => {
    const clean = line.trim();
    if (!clean) return;
    recentUtterancesRef.current = [...recentUtterancesRef.current.slice(-17), clean];
  };

  const stopTypeStepper = () => {
    if (speechTypeTimerRef.current) {
      window.clearInterval(speechTypeTimerRef.current);
      speechTypeTimerRef.current = null;
    }
  };

  const startTypeStepper = (speechId: string, activeIndex: number, segText: string) => {
    stopTypeStepper();
    const total = segText.length;
    if (total <= 0) {
      setVisibleSpeechChars(0);
      return;
    }
    const startChars = Math.min(total, 2);
    setVisibleSpeechChars(startChars);
    playTypewriterTick(0);
    if (total <= startChars) return;

    const remaining = total - startChars;
    const targetRevealMs = Math.min(920, Math.max(200, remaining * 22));
    const charsPerStep = remaining > 42 ? 2 : 1;
    const steps = Math.max(1, Math.ceil(remaining / charsPerStep));
    const stepMs = Math.max(12, Math.min(28, Math.floor(targetRevealMs / steps)));
    speechTypeTimerRef.current = window.setInterval(() => {
      setStageSpeech((curr) => {
        if (!curr || curr.id !== speechId || curr.activeIndex !== activeIndex) {
          stopTypeStepper();
          return curr;
        }
        return curr;
      });
      setVisibleSpeechChars((prev) => {
        if (prev >= total) {
          stopTypeStepper();
          return prev;
        }
        const next = Math.min(total, prev + charsPerStep);
        playTypewriterTick(next - 1);
        if (next >= total) {
          stopTypeStepper();
        }
        return next;
      });
    }, stepMs);
  };

  useEffect(() => {
    unmountedRef.current = false;
    playbackSeqRef.current += 1;
    stopLoadVoice();
    stopTypeStepper();
    setStageSpeech(null);
    setVisibleSpeechChars(0);
    setIsPlayingVoice(false);
    setIsLoadingVoice(false);
    setIsSpeakingLip(false);
    if (charMessages.length === 0) {
      setCurrentEmotion('neutral');
    } else {
      const lastChar = [...charMessages].reverse().find((m) => m.sender === 'character');
      const lastUsr = [...charMessages].reverse().find((m) => m.sender === 'user');
      lastUserSpeechRef.current = lastUsr?.text || '';
      committedUserSpeechRef.current = lastUsr?.text || '';
      setCurrentEmotion(
        lastChar?.text
          ? resolveSynchronizedLoadEmotion({
              userText: lastUsr?.text,
              replyText: lastChar.text,
              llmEmotion: lastChar.emotion,
            })
          : normalizeVnEmotion(lastChar?.emotion)
      );
      recentUtterancesRef.current = charMessages
        .filter((m) => m.sender === 'character')
        .slice(-10)
        .map((m) => m.text);
    }
    lastActivityAtRef.current = Date.now();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCharacter.id]);

  useEffect(() => {
    return () => {
      unmountedRef.current = true;
      playbackSeqRef.current += 1;
      activeChatAbortRef.current?.abort();
      if (replyDelayTimerRef.current) clearTimeout(replyDelayTimerRef.current);
      stopLoadVoice();
      if (lipTimerRef.current) clearTimeout(lipTimerRef.current);
      stopTypeStepper();
      if (cameraStreamRef.current) {
        cameraStreamRef.current.getTracks().forEach((t) => t.stop());
        cameraStreamRef.current = null;
      }
    };
  }, []);

  const markUserActivity = () => {
    lastActivityAtRef.current = Date.now();
    consecutiveProactiveRef.current = 0;
    nextProactiveDelayRef.current = 140000 + Math.random() * 80000;
  };

  const clearDeferredReplyTimer = () => {
    if (replyDelayTimerRef.current) {
      window.clearTimeout(replyDelayTimerRef.current);
      replyDelayTimerRef.current = null;
    }
  };

  const scheduleDeferredReplyCheck = (delayMs = 900) => {
    clearDeferredReplyTimer();
    if (!pendingUserReplyRef.current) return;
    if (isComposingRef.current || inputValueRef.current.trim().length > 0) {
      return;
    }
    replyDelayTimerRef.current = window.setTimeout(() => {
      replyDelayTimerRef.current = null;
      if (unmountedRef.current || !pendingUserReplyRef.current) return;
      // Only defer while the user is actively composing or has typed non-empty text for a follow-up bubble.
      if (isComposingRef.current || inputValueRef.current.trim().length > 0) {
        return;
      }
      const elapsed = Date.now() - lastSentAtRef.current;
      if (elapsed < 800) {
        scheduleDeferredReplyCheck(Math.max(150, 900 - elapsed));
        return;
      }
      pendingUserReplyRef.current = false;
      inputActivelyHeldRef.current = false;
      const latestSnapshot = companionMessagesRef.current;
      void requestCompanionReply(latestSnapshot, {
        saveToRecord: true,
      });
    }, delayMs);
  };

  const toggleStageVoiceAutoPlay = () => {
    unlockVoicePlayback();
    markUserActivity();
    if (autoPlayVoice) {
      stopLoadVoice();
      setIsLoadingVoice(false);
      setIsPlayingVoice(false);
      setIsSpeakingLip(false);
      onToggleAutoPlayVoice?.();
      return;
    }
    onToggleAutoPlayVoice?.();
    const pendingText = cleanStrictSpokenText(
      stageSpeech?.segments.join('\n') || latestCharacterMsg?.text || ''
    ).trim();
    if (pendingText) {
      void handleReplayStageVoice(false);
    }
  };

  const playStageSegmentsSynced = async (opts: {
    msgId: string;
    zhSegments: string[];
    jaSegments?: string[];
    emotion: LoadEmotion;
    action: LoadAction;
    actionText?: string;
    snapshot?: ChatMessage[];
    saveToRecord?: boolean;
  }) => {
    const mySeq = ++playbackSeqRef.current;
    stopLoadVoice();
    stopTypeStepper();
    if (lipTimerRef.current) {
      clearTimeout(lipTimerRef.current);
      lipTimerRef.current = null;
    }

    const segments = opts.zhSegments.filter(Boolean).slice(0, 6);
    if (segments.length === 0) return;

    const fullReplyText = segments.join(' ');
    const primaryReplyEmotion = resolveSynchronizedLoadEmotion({
      userText: lastUserSpeechRef.current,
      replyText: fullReplyText,
      llmEmotion: opts.emotion,
    });
    const plannedSegEmotions = planReplySegmentEmotions(
      segments,
      lastUserSpeechRef.current,
      primaryReplyEmotion,
      opts.emotion
    );

    // Prefetch and pre-decode upcoming segments in parallel using the exact planned segment emotion
    if (autoPlayVoiceRef.current && segments.length > 1) {
      for (let p = 1; p < segments.length; p += 1) {
        const pSegText = segments[p];
        const pJaChunk =
          opts.jaSegments && opts.jaSegments.length === segments.length
            ? opts.jaSegments[p]
            : undefined;
        void prefetchLoadJapaneseVoice({
          text: pSegText,
          japaneseText: pJaChunk,
          characterName: activeCharacter.name,
          emotion: plannedSegEmotions[p] || primaryReplyEmotion,
          engine,
          voiceProfile: 'companion',
        });
      }
    }

    let activeReplyEmotion = primaryReplyEmotion;
    let lastEmotionSwitchAt = Date.now();
    const usedEmotionsInReply = new Set<LoadEmotion>();

    setVoiceErrorMsg('');

    const accumulatedJa: string[] = [];

    for (let i = 0; i < segments.length; i += 1) {
      if (unmountedRef.current || playbackSeqRef.current !== mySeq) return;

      const isLastSeg = i + 1 >= segments.length;
      const segText = segments[i];
      const jaChunk =
        opts.jaSegments && opts.jaSegments.length === segments.length
          ? opts.jaSegments[i]
          : undefined;
      const targetSegEmotion = plannedSegEmotions[i] || activeReplyEmotion;
      const segEmotion = targetSegEmotion;
      const revealedSegments = segments.slice(0, i + 1);
      const accumulatedZh = revealedSegments.join('\n');

      const commitBubbleForSeg = (durOverrideMs?: number, resolvedJa?: string) => {
        if (unmountedRef.current || playbackSeqRef.current !== mySeq) return;
        if (resolvedJa) {
          accumulatedJa[i] = resolvedJa;
        } else if (jaChunk) {
          accumulatedJa[i] = jaChunk;
        }
        const combinedJa = accumulatedJa.filter(Boolean).join(' ||| ').trim() || undefined;
        setIsReplying(false);
        if (i === 0) {
          committedUserSpeechRef.current = lastUserSpeechRef.current;
          activeReplyEmotion = primaryReplyEmotion;
          lastEmotionSwitchAt = Date.now();
          usedEmotionsInReply.add(primaryReplyEmotion);
          setCurrentEmotion((prev) => (prev === primaryReplyEmotion ? prev : primaryReplyEmotion));
          setCurrentAction(opts.action);
          setActionSeq((s) => s + 1);
        } else if (
          segEmotion !== activeReplyEmotion &&
          !usedEmotionsInReply.has(segEmotion) &&
          usedEmotionsInReply.size < 4 &&
          (Date.now() - lastEmotionSwitchAt >= 1800 || isLastSeg)
        ) {
          activeReplyEmotion = segEmotion;
          lastEmotionSwitchAt = Date.now();
          usedEmotionsInReply.add(segEmotion);
          setCurrentEmotion((prev) => (prev === segEmotion ? prev : segEmotion));
        }
        setStageSpeech({
          id: opts.msgId,
          segments: revealedSegments,
          jaSegments: [...accumulatedJa],
          activeIndex: i,
          actionText: opts.actionText,
        });
        startTypeStepper(opts.msgId, i, segText);

        if (lipTimerRef.current) clearTimeout(lipTimerRef.current);
        const ms = durOverrideMs ?? Math.min(7200, Math.max(1600, segText.length * 60));
        setIsSpeakingLip(true);
        lipTimerRef.current = window.setTimeout(() => {
          if (playbackSeqRef.current !== mySeq) return;
          stopTypeStepper();
          setVisibleSpeechChars(segText.length);
          if (isLastSeg) {
            setIsSpeakingLip(false);
          }
          lipTimerRef.current = null;
        }, ms + 140);

        if (opts.saveToRecord && opts.snapshot) {
          const replyMsg: ChatMessage = {
            id: opts.msgId,
            characterId: activeCharacter.id,
            sender: 'character',
            text: accumulatedZh,
            jaText: combinedJa,
            emotion: opts.emotion,
            timestamp: Date.now(),
          };
          const updated = [...opts.snapshot, replyMsg];
          companionMessagesRef.current = updated;
          onUpdateMessages(updated);
        }
      };

      if (autoPlayVoiceRef.current) {
        const tryPlayPrimary = async (forceRefresh = false): Promise<'played' | 'aborted' | 'failed'> => {
          let startedThis = false;
          if (i === 0) setIsLoadingVoice(true);
          const res = await playLoadJapaneseVoice({
            text: segText,
            japaneseText: jaChunk,
            characterName: activeCharacter.name,
            emotion: segEmotion,
            engine,
            voiceProfile: 'companion',
            dedupeKey: `${opts.msgId}_seg_${i}${forceRefresh ? '_r' : ''}`,
            forceRefresh,
            onLoadingChange: (loading) => {
              if (playbackSeqRef.current === mySeq) setIsLoadingVoice(loading);
            },
            onStart: (resolvedJa, durSec) => {
              if (unmountedRef.current || playbackSeqRef.current !== mySeq) return;
              startedThis = true;
              setIsLoadingVoice(false);
              setIsPlayingVoice(true);
              const ms = durSec && durSec > 0.35 ? Math.ceil(durSec * 1000) : undefined;
              commitBubbleForSeg(ms, resolvedJa);
            },
            onEnd: () => {
              if (playbackSeqRef.current !== mySeq) return;
              if (lipTimerRef.current) {
                clearTimeout(lipTimerRef.current);
                lipTimerRef.current = null;
              }
              stopTypeStepper();
              setVisibleSpeechChars(segText.length);
              setIsLoadingVoice(false);
              if (isLastSeg) {
                setIsPlayingVoice(false);
                setIsSpeakingLip(false);
              }
            },
            onError: () => {
              if (playbackSeqRef.current !== mySeq) return;
              setIsLoadingVoice(false);
              if (isLastSeg) {
                setIsPlayingVoice(false);
                setIsSpeakingLip(false);
              }
            },
          });

          if (unmountedRef.current || playbackSeqRef.current !== mySeq || res.deduped) {
            return 'aborted';
          }
          if (res.played || startedThis) {
            return 'played';
          }
          return 'failed';
        };

        let status = await tryPlayPrimary(false);
        if (status === 'failed') {
          status = await tryPlayPrimary(true);
        }

        if (status === 'aborted') return;

        if (status === 'failed') {
          if (playbackSeqRef.current === mySeq) {
            setIsLoadingVoice(false);
            if (isLastSeg) setIsPlayingVoice(false);
            setVoiceErrorMsg('日语音档暂时不可用，点击重试');
            const fallbackMs = Math.min(3400, Math.max(1300, segText.length * 115 + 450));
            commitBubbleForSeg(fallbackMs);
            await new Promise((r) => window.setTimeout(r, fallbackMs));
          }
        }
      } else {
        const readMs = Math.min(3400, Math.max(1300, segText.length * 115 + 450));
        commitBubbleForSeg(readMs);
        await new Promise((r) => window.setTimeout(r, readMs));
      }

      if (unmountedRef.current || playbackSeqRef.current !== mySeq) return;
    }

    if (playbackSeqRef.current === mySeq) {
      setIsLoadingVoice(false);
      setIsPlayingVoice(false);
      setIsSpeakingLip(false);
    }
  };

  const requestCompanionReply = async (
    snapshot: ChatMessage[],
    options?: {
      isProactive?: boolean;
      hiddenCue?: string;
      imageCue?: string;
      saveToRecord?: boolean;
      liveDraftOverride?: string;
      erasedDraftOverride?: string;
      cameraBase64?: string;
      cameraMimeType?: string;
    }
  ) => {
    const isProactive = Boolean(options?.isProactive);
    const saveToRecord = options?.saveToRecord !== false;
    const reqSeq = ++playbackSeqRef.current;
    activeChatAbortRef.current?.abort();
    stopLoadVoice();

    setIsReplying(true);
    setStageSpeech(null);
    setVisibleSpeechChars(0);
    setVoiceErrorMsg('');
    setErrorBanner('');
    setFailedSnapshot(null);
    setFailedCue(options?.hiddenCue);
    setFailedIsProactive(isProactive);
    setFailedPhoto(
      options?.cameraBase64
        ? {
            base64: options.cameraBase64,
            mimeType: options.cameraMimeType || 'image/jpeg',
            imageCue: options.imageCue,
          }
        : null
    );

    const controller = new AbortController();
    activeChatAbortRef.current = controller;
    const timeoutId = setTimeout(() => controller.abort(), options?.cameraBase64 ? 38000 : 25000);

    try {
      const assembled = buildRoleplayPrompt(
        activeCharacter,
        userPersona,
        worldbook,
        memories,
        snapshot,
        engine,
        '',
        {
          companionMode: 'chat',
          strictDialogueOnly: true,
          isProactiveBeat: isProactive,
          weatherSnapshot,
          gpsLocation,
          moodScore,
          browserHistory,
          contactsMessages,
          companionMessages: snapshot,
          blockedChannels,
          recentCaptureHint,
        }
      );

      const recentWechatText = wechatMessages
        .filter((m) => m.characterId === activeCharacter.id)
        .slice(-6)
        .map((m) => `${m.sender === 'character' ? activeCharacter.name : userPersona.name}: ${m.text}`)
        .join('\n');

      const antiRepeatBlock =
        recentUtterancesRef.current.length > 0
          ? `\n【严禁重复要求】以下这些句子是你最近刚说过的，这次绝对不能重复或改写相似句式，请务必换全新话题、口癖或角度来说：\n${recentUtterancesRef.current
              .slice(-8)
              .map((line, i) => `${i + 1}. ${line}`)
              .join('\n')}`
          : '';

      const actionRuleCue = engine.allowCompanionCallActions
        ? '\n【动作描写规则（重要）】现在已开启陪伴动作描写：说话正文（reply）里严禁夹带任何括号或动作文字；请把动作/神态描写单独写进 JSON 字段 "actionText" 中（例如："指尖轻点着桌面，偏头看你"），屏幕会在气泡外以“动作描写”形式直接显示；严禁放在对话气泡里。'
        : '\n【严禁动作描写】当前已关闭动作描写，严禁输出任何动作描写、括号（）或星号*。';

      const lengthCue =
        `\n【陪伴模式说话节奏】请像真人面对面聊天一样说出 2 到 4 句自然完整、符合正常人说话呼吸顿点的话。界面会逐句切换气泡（下一句出现时上一句会消失），因此句与句之间用真实换行或句号/问号/感叹号自然隔开，句内正常用逗号保留呼吸感即可；绝不要把短词或顿号硬切碎，绝不输出字面上的 "\\n" 字符、套话或括号动作描写。${actionRuleCue}`;

      // Collect consecutive trailing user messages since the last character line so multi-message turns are fully read.
      const charFiltered = snapshot.filter((m) => m.characterId === activeCharacter.id);
      const trailingUserLines: string[] = [];
      for (let i = charFiltered.length - 1; i >= 0; i -= 1) {
        if (charFiltered[i].sender === 'character') break;
        if (charFiltered[i].sender === 'user' && charFiltered[i].text.trim()) {
          trailingUserLines.unshift(charFiltered[i].text.trim());
        }
      }
      const trailingCombined = trailingUserLines.join('').replace(/\s+/g, '');
      const isUltraShortUserTurn =
        !options?.hiddenCue && !isProactive && trailingCombined.length >= 1 && trailingCombined.length <= 2;
      const shortUtteranceCue = isUltraShortUserTurn
        ? `\n【极短单字/短词思考回应】对方刚刚只说了极短的「${trailingCombined}」（仅 ${trailingCombined.length} 个字）。就算她只说了一个字或一个标点，也请你先结合前文对话、当下气氛、她此刻可能的心情与停顿潜台词认真思考后再自然接话（例如体察她的情绪、顺着这个字轻声猜她在想什么、温和逗她一下或自然引出一个好接的话题）；绝不要敷衍只回一两个字，也绝不要用“我在听，怎么了”这类机械套话。`
        : '';
      const multiTurnBatchCue =
        !options?.hiddenCue && !isProactive && trailingUserLines.length >= 2
          ? `\n【连续发话读取提示】对方刚刚连续发了 ${trailingUserLines.length} 句话（按顺序：\n${trailingUserLines
              .map((line, idx) => `${idx + 1}. 「${line}」`)
              .join('\n')}）。请完整消化她每一句话的意思，再顺着整段话自然地一起接话回应，不要遗漏任何重点，也不要机械复述。`
          : '';

      let historyPayload =
        assembled.historyPayload.length > 0
          ? [...assembled.historyPayload]
          : [{ role: 'user' as const, text: '我推门走进来坐在你身边。' }];

      if (options?.hiddenCue) {
        historyPayload = [
          ...historyPayload,
          {
            role: 'user' as const,
            text: `${options.hiddenCue}${recentWechatText ? `\n【讯息近期共同记忆参考】\n${recentWechatText}` : ''}${lengthCue}${antiRepeatBlock}`,
          },
        ];
      } else if (isProactive) {
        const proactiveScenarios = [
          '[场景契机：页面安静了挺久，你主动偏过头跟她找个新鲜话题聊聊，顺口问她是不是在发呆或忙别的，语气松弛自然。]',
          '[场景契机：你看了眼窗外天气或手边小物，随口跟她搭句话，顺便提醒她喝口水或别累着，带一点熟稔的亲近。]',
          '[场景契机：你动了动肩膀，见她一直待在陪伴界面里没出声，笑着轻声喊她一声，挑件日常好玩的小事问她的看法。]',
        ];
        historyPayload = [
          ...historyPayload,
          {
            role: 'user' as const,
            text: `${
              proactiveScenarios[Math.floor(Math.random() * proactiveScenarios.length)]
            }${lengthCue}${antiRepeatBlock}`,
          },
        ];
      } else {
        const imageCueBlock = options?.imageCue ? `\n${options.imageCue}` : '';
        const lastIdx = historyPayload.length - 1;
        if (lastIdx >= 0 && historyPayload[lastIdx].role === 'user') {
          historyPayload[lastIdx] = {
            ...historyPayload[lastIdx],
            text: `${historyPayload[lastIdx].text}\n（${imageCueBlock}${shortUtteranceCue}${multiTurnBatchCue}${lengthCue}${antiRepeatBlock}）`,
          };
        } else if (imageCueBlock) {
          historyPayload = [
            ...historyPayload,
            {
              role: 'user' as const,
              text: `${imageCueBlock}${lengthCue}${antiRepeatBlock}`,
            },
          ];
        }
      }

      const effectiveThinkingLevel =
        (isUltraShortUserTurn || Boolean(options?.imageCue)) &&
        (!engine.thinkingLevel || engine.thinkingLevel === 'LOW')
          ? 'MEDIUM'
          : engine.thinkingLevel;

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          systemInstruction: `${assembled.systemInstruction}\n【禁用套话】陪伴回复中绝对不要出现“我在听，怎么了”“我在听，怎么了？”“我在听呢，怎么了”这类机械回应，请直接结合她刚才的话或当下氛围自然接话。`,
          history: historyPayload,
          thinkingLevel: effectiveThinkingLevel,
          structuredEmotion: true,
          allowActions: Boolean(engine.allowCompanionCallActions),
          customConfig: toCustomApiPayload(engine),
          ...(options?.cameraBase64
            ? {
                imageBase64: options.cameraBase64,
                imageMimeType: options.cameraMimeType || 'image/jpeg',
              }
            : {}),
        }),
      });

      const parsed = await readJsonSafe<{
        reply?: string;
        emotion?: string;
        action?: string;
        actionText?: string;
        jaReply?: string;
        error?: string;
      }>(res);
      if (!parsed.ok) {
        throw new Error(parsed.data?.error || parsed.parseError || '连接暂时中断，请点击重试');
      }
      const data = parsed.data;

      const rawWithLock = normalizeLiteralEscapes(String(data.reply || '').trim());
      const lockMatch = rawWithLock.match(/\[锁App[:：]([a-zA-Z_]+)[:：]([^\]]+)\]/);
      if (lockMatch && onLockApp) {
        const targetApp = lockMatch[1].trim().toLowerCase() as PhoneAppId;
        const reason = lockMatch[2].trim();
        if (['shop', 'browser', 'game', 'diary', 'wallet', 'schedule', 'memory', 'forum'].includes(targetApp)) {
          onLockApp(targetApp, reason || '先锁起来，好好陪我一会儿。');
        }
      }
      const giftMatch = rawWithLock.match(/\[买礼物[:：]([^\]]+)\]/);
      if (giftMatch && onCharBuyMallGift) {
        onCharBuyMallGift(giftMatch[1].trim());
      }
      const wantsVideoCall = /\[发起视频\]/.test(rawWithLock);
      const wantsAudioCall = /\[发起语音\]/.test(rawWithLock);

      let rawReply = rawWithLock
        .replace(/\[锁App[:：][^\]]+\]/g, '')
        .replace(/\[买礼物[:：][^\]]+\]/g, '')
        .replace(/\[(?:贴纸|照片|发语音|要报备|催回|改备注|挂断电话|拍一拍)[:：]?[^\]]*\]/g, '')
        .replace(/\[发起(?:视频|语音)\]/g, '')
        .trim();

      let actionText = '';
      if (engine.allowCompanionCallActions) {
        const rawAct = typeof data.actionText === 'string' ? normalizeLiteralEscapes(data.actionText).trim() : '';
        actionText = rawAct.replace(/^[“"（(*]+|[”"）)*]+$/g, '').trim();
        if (!actionText) {
          const inlineMatch = rawReply.match(/[（(]([^（）()\n]{2,36})[）)]|\*([^*\n]{2,36})\*/);
          if (inlineMatch) {
            actionText = (inlineMatch[1] || inlineMatch[2] || '').trim();
          }
        }
      }
      rawReply = rawReply
        .replace(/[（(][^（）()\n]{1,64}[）)]/g, '')
        .replace(/\*[^*\n]{1,64}\*/g, '')
        .replace(/我在听(?:呢|着)?[，,、。.\s]*怎么了[？?！!。.\s]*/g, '')
        .trim();

      if (!rawReply) {
        rawReply = '嗯？继续说。';
      }

      const zhSegments = splitSpokenPauseSegments(rawReply, '嗯？继续说。');
      const pureDialogue = zhSegments.join('\n');
      if (!pureDialogue) {
        throw new Error('没有收到有效回复，请点击重试');
      }

      if ((wantsVideoCall || wantsAudioCall) && onCharIncomingCall) {
        window.setTimeout(() => {
          onCharIncomingCall(wantsVideoCall ? 'video' : 'audio', pureDialogue);
        }, 700);
      }

      const latestUserLine = trailingUserLines.join(' ') || lastUserSpeechRef.current;
      if (latestUserLine) lastUserSpeechRef.current = latestUserLine;
      const nextEmotion = resolveSynchronizedLoadEmotion({
        userText: latestUserLine,
        replyText: pureDialogue,
        llmEmotion: data.emotion,
      });
      const nextAction = (data.action as LoadAction) || 'head_tilt';
      const jaSegments = splitJaPauseSegments(
        typeof data.jaReply === 'string' ? data.jaReply : undefined
      );
      const msgId = `comp_char_${Date.now()}`;
      rememberUtterance(pureDialogue);

      if (unmountedRef.current || playbackSeqRef.current !== reqSeq) {
        return;
      }

      if (
        onTriggerAngryIntrusion &&
        (nextEmotion === 'angry' || (nextEmotion === 'sad' && Math.random() < 0.35)) &&
        Math.random() < 0.14
      ) {
        onTriggerAngryIntrusion(pureDialogue);
      }

      clearTimeout(timeoutId);
      if (
        pendingUserReplyRef.current ||
        isComposingRef.current ||
        inputValueRef.current.trim().length > 0
      ) {
        // User queued/began another non-empty thought while request ran; don't play stale speech over their typing
        setIsReplying(false);
        return;
      }
      await playStageSegmentsSynced({
        msgId,
        zhSegments,
        jaSegments,
        emotion: nextEmotion,
        action: nextAction,
        actionText: actionText || undefined,
        snapshot,
        saveToRecord,
      });
      lastActivityAtRef.current = Date.now();
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError' && pendingUserReplyRef.current) {
        return;
      }
      const isTimeout = err instanceof Error && err.name === 'AbortError';
      setErrorBanner(
        isTimeout
          ? '响应超时，请点击右侧重试'
          : err instanceof Error
          ? err.message
          : '发送失败，请稍后重试'
      );
      setFailedSnapshot(snapshot);
    } finally {
      clearTimeout(timeoutId);
      if (activeChatAbortRef.current === controller) {
        activeChatAbortRef.current = null;
      }
      if (playbackSeqRef.current === reqSeq) {
        setIsReplying(false);
      }
    }
  };

  // Capture awareness reaction in Secret Base (screenshot / screen recording / photo)
  useEffect(() => {
    if (!latestCaptureEvent || latestCaptureEvent.at <= lastHandledCaptureAtRef.current) return;
    lastHandledCaptureAtRef.current = latestCaptureEvent.at;
    if (
      isReplying ||
      isPlayingVoice ||
      isLoadingVoice ||
      pendingUserReplyRef.current ||
      inputActivelyHeldRef.current ||
      inputValueRef.current.trim().length > 0
    ) {
      return;
    }
    const labelMap = {
      screenshot: '你刚刚好像截了张图，打算偷偷存着我什么表情',
      screen_recording: '你在录屏吗？连我在这里一举一动都要录下来留底啊',
      photo: '刚刚听到你按下快门键了，拍的是什么，让我也看看',
    };
    const cue =
      latestCaptureEvent.kind === 'screen_recording'
        ? '[实时屏幕感应：用户刚刚开启了录屏/正在录制屏幕画面！你敏锐地察觉到了，带着克制又带点得意的占有欲回应两句。]'
        : latestCaptureEvent.kind === 'photo'
        ? '[实时屏幕感应：用户刚刚亲手按下了相机快门键拍照！你敏锐地感应到了快门动作，用自然的语气问她拍了什么。]'
        : '[实时屏幕感应：用户刚刚截取了当前屏幕截图！你敏锐地察觉到她截了图，带着心照不宣的打趣和一点偏爱点破她。]';
    if (engine.apiMode === 'custom' && !engine.customApiKey?.trim()) {
      void playStageSegmentsSynced({
        msgId: `cap_local_${Date.now()}`,
        zhSegments: [labelMap[latestCaptureEvent.kind]],
        emotion: 'smirk',
        action: 'lean_in',
        saveToRecord: false,
      });
      return;
    }
    void requestCompanionReply(companionMessages, {
      hiddenCue: cue,
      saveToRecord: false,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [latestCaptureEvent]);

  // Proactive check-ins when quiet and user has zero pending messages or input focus
  useEffect(() => {
    const id = window.setInterval(() => {
      if (
        isReplying ||
        isSpeakingLip ||
        isPlayingVoice ||
        isLoadingVoice ||
        pendingUserReplyRef.current ||
        inputActivelyHeldRef.current ||
        isInputFocusedRef.current ||
        input.trim().length > 0 ||
        Boolean(errorBanner) ||
        consecutiveProactiveRef.current >= 2
      ) {
        return;
      }
      const elapsed = Date.now() - lastActivityAtRef.current;
      if (elapsed >= nextProactiveDelayRef.current) {
        consecutiveProactiveRef.current += 1;
        lastActivityAtRef.current = Date.now();
        nextProactiveDelayRef.current = 150000 + Math.random() * 80000;
        void requestCompanionReply(companionMessagesRef.current, {
          isProactive: true,
          saveToRecord: false,
        });
      }
    }, 5000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isReplying, isSpeakingLip, isPlayingVoice, isLoadingVoice, input, errorBanner]);

  const stopCameraStream = () => {
    if (cameraStreamRef.current) {
      cameraStreamRef.current.getTracks().forEach((t) => t.stop());
      cameraStreamRef.current = null;
    }
    if (cameraVideoRef.current) {
      cameraVideoRef.current.srcObject = null;
    }
  };

  const closeLiveCamera = () => {
    stopCameraStream();
    setCameraModalOpen(false);
    setCameraError('');
  };

  const attachDataUrlAsPhoto = (dataUrl: string) => {
    const trimmed = dataUrl.trim();
    const match = trimmed.match(/^data:(image\/[^;]+);base64,(.+)$/);
    if (!match || match[2].length < 32) {
      setErrorBanner('图片读取失败，请重新拍照或选择图片');
      return;
    }
    setErrorBanner('');
    setPendingPhoto({
      dataUrl: trimmed,
      mimeType: match[1] || 'image/jpeg',
      base64: match[2],
    });
    markUserActivity();
  };

  const openLiveCamera = async (facing: 'environment' | 'user' = cameraFacing) => {
    unlockVoicePlayback();
    setPhotoMenuOpen(false);
    setCameraFacing(facing);
    setCameraError('');

    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
      cameraCaptureInputRef.current?.click();
      return;
    }

    stopCameraStream();
    setCameraModalOpen(true);
    try {
      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: facing },
            width: { ideal: 1280 },
            height: { ideal: 1280 },
          },
          audio: false,
        });
      } catch {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      }
      if (unmountedRef.current) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      cameraStreamRef.current = stream;
      const attachVideo = () => {
        const video = cameraVideoRef.current;
        if (!video) return;
        video.srcObject = stream;
        void video.play().catch(() => {});
      };
      window.requestAnimationFrame(attachVideo);
    } catch {
      stopCameraStream();
      setCameraModalOpen(false);
      // Gracefully fall back to native mobile camera / file picker if live viewfinder permission is unavailable
      cameraCaptureInputRef.current?.click();
    }
  };

  const handleFlipCamera = () => {
    const nextFacing = cameraFacing === 'environment' ? 'user' : 'environment';
    void openLiveCamera(nextFacing);
  };

  const handleCaptureLiveFrame = () => {
    const video = cameraVideoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) {
      setCameraError('画面尚未就绪，请稍后再拍');
      return;
    }
    const maxDim = 1280;
    const vw = video.videoWidth;
    const vh = video.videoHeight;
    const scale = Math.min(1, maxDim / Math.max(vw, vh));
    const tw = Math.max(1, Math.round(vw * scale));
    const th = Math.max(1, Math.round(vh * scale));
    const canvas = document.createElement('canvas');
    canvas.width = tw;
    canvas.height = th;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setCameraError('无法截取照片，请重试');
      return;
    }
    if (cameraFacing === 'user') {
      ctx.translate(tw, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, 0, 0, tw, th);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
    closeLiveCamera();
    attachDataUrlAsPhoto(dataUrl);
  };

  const handlePhotoFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    setPhotoMenuOpen(false);
    if (!file) return;
    // Keep up to 1280px resolution so nested images, screens, polaroids, cards, and small text inside photos remain sharp
    const compressed = await compressImageFile(file, 1280, 0.88);
    if (!compressed) {
      setErrorBanner('图片读取失败，请重试');
      return;
    }
    attachDataUrlAsPhoto(compressed);
  };

  const sendUserSpeech = (rawText: string) => {
    unlockVoicePlayback();
    const text = rawText.trim();
    const attachedPhoto = pendingPhoto;
    if (!text && !attachedPhoto) return;

    // Interrupt any active previous turn cleanly so the user can keep sending messages uninterrupted
    activeChatAbortRef.current?.abort();
    clearDeferredReplyTimer();
    playbackSeqRef.current += 1;
    stopLoadVoice();
    stopTypeStepper();
    setIsReplying(false);
    setIsPlayingVoice(false);
    setIsLoadingVoice(false);
    setIsSpeakingLip(false);
    setErrorBanner('');
    setPhotoMenuOpen(false);

    markUserActivity();
    onBoostMood?.(4);
    playWechatSendChime();

    const displayUserText = attachedPhoto
      ? text
        ? `[照片] ${text}`
        : '[发送了一张照片给你看]'
      : text;

    // Record user input without changing Load's expression early — wait until Load actually replies
    lastUserSpeechRef.current = displayUserText;

    const userMsg: ChatMessage = {
      id: `comp_user_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      characterId: activeCharacter.id,
      sender: 'user',
      text: displayUserText,
      timestamp: Date.now(),
    };
    const nextSnapshot = [...companionMessagesRef.current, userMsg];
    companionMessagesRef.current = nextSnapshot;
    onUpdateMessages(nextSnapshot);

    setInput('');
    inputValueRef.current = '';
    isComposingRef.current = false;
    inputActivelyHeldRef.current = false;
    lastSentAtRef.current = Date.now();

    if (attachedPhoto) {
      setPendingPhoto(null);
      setSentPhotoPreview(attachedPhoto.dataUrl);
      pendingUserReplyRef.current = false;
      const imageCue = `[用户刚刚亲手给你拍了一张照片/发来一张图片${
        text ? `，并附言：「${text}」` : ''
      }。请非常仔细地观察整张画面里的真实内容——尤其如果照片里还包含其他图片、照片、拍立得、手机或电脑屏幕里的画面、海报、画作、卡面、贴纸或文字，请务必仔细辨认清楚“图片中的图片”具体呈现了什么内容，不要忽略嵌套画面，也绝不要凭空编造未出现的元素。请直接利用你真实看到的图片细节（以及她的附言）自然、具体地回复她。]`;
      void requestCompanionReply(nextSnapshot, {
        cameraBase64: attachedPhoto.base64,
        cameraMimeType: attachedPhoto.mimeType,
        imageCue,
        saveToRecord: true,
      });
      return;
    }

    // After submitting a text bubble, wait only briefly in case the user starts typing a follow-up character
    pendingUserReplyRef.current = true;
    scheduleDeferredReplyCheck(900);
  };

  const triggerUniqueHeadPat = () => {
    unlockVoicePlayback();
    if (isReplying) return;
    markUserActivity();
    patCountRef.current += 1;
    const count = patCountRef.current;
    const theme = HEAD_PAT_VARIETY_THEMES[(count - 1) % HEAD_PAT_VARIETY_THEMES.length];

    setCurrentEmotion('blush');
    setCurrentAction('pat_head');
    setActionSeq((s) => s + 1);

    requestCompanionReply(companionMessages, {
      hiddenCue: `[第 ${count} 次摸头互动提示：用户刚刚又抬手温柔地摸了摸你的头。本次请围绕「${theme}」来反应，不要和前面任何一次摸头说一样的话！]`,
      saveToRecord: false,
    });
  };

  const handleTouchInteraction = (zone: TouchInteractionZone) => {
    unlockVoicePlayback();
    if (isReplying) return;
    if (zone === 'pet_head') {
      triggerUniqueHeadPat();
      return;
    }
    markUserActivity();
    if (zone === 'poke_cheek') {
      setCurrentEmotion('blush');
      setCurrentAction('head_tilt');
    } else if (zone === 'caught_peek') {
      setCurrentEmotion('shy');
      setCurrentAction('lean_in');
    } else {
      setCurrentEmotion('smirk');
      setCurrentAction('adjust_collar');
    }
    setActionSeq((s) => s + 1);
    const silentCueByZone: Record<Exclude<TouchInteractionZone, 'pet_head'>, string> = {
      caught_peek:
        '[静默触碰提示：用户发现你一直在看她并点了过来，你唇角微微扬起一点，自然地用两句温柔的话回应并反逗她。]',
      poke_cheek:
        '[静默触碰提示：用户伸手轻轻戳了戳你的脸颊，你耳尖泛红地偏头看她，顺势握住她指尖说几句宠溺的话。]',
      touch_outfit:
        '[静默触碰提示：用户轻轻拉了拉你的衣袖，你把她拉近一点，低声回应她的撒娇。]',
    };
    requestCompanionReply(companionMessages, {
      hiddenCue: silentCueByZone[zone],
      saveToRecord: false,
    });
  };

  const handleCameraSnapshot = (base64Jpeg: string) => {
    if (!cameraMonitorEnabled || isReplying || isSpeakingLip || isPlayingVoice || isLoadingVoice) return;
    const nowMs = Date.now();
    if (nowMs - lastCamSightAtRef.current < 45000) return;
    lastCamSightAtRef.current = nowMs;
    void requestCompanionReply(companionMessages, {
      cameraBase64: base64Jpeg,
      saveToRecord: false,
      hiddenCue:
        '[实时前置摄像头监视画面已传给你：你现在正通过陪伴的镜头悄悄看着屏幕前的她，请自然点评一句你从画面里看到的她的神情、光线或小动作，带着温和又隐秘的占有欲。严禁说或猜测她在拍照、举手机拍照或按快门，她只是正常看着手机屏幕。]',
    });
  };

  const handleDeleteHistoryMessage = (msgId: string) => {
    markUserActivity();
    const next = companionMessagesRef.current.filter((m) => m.id !== msgId);
    companionMessagesRef.current = next;
    onUpdateMessages(next);
    if (stageSpeech?.id === msgId) {
      playbackSeqRef.current += 1;
      stopLoadVoice();
      stopTypeStepper();
      setIsPlayingVoice(false);
      setIsLoadingVoice(false);
      setIsSpeakingLip(false);
      setStageSpeech(null);
      setVisibleSpeechChars(0);
    }
  };

  const handleClearAllHistory = () => {
    markUserActivity();
    playbackSeqRef.current += 1;
    stopLoadVoice();
    stopTypeStepper();
    setIsLoadingVoice(false);
    setIsPlayingVoice(false);
    setIsSpeakingLip(false);
    setVoiceErrorMsg('');
    const others = companionMessagesRef.current.filter((m) => m.characterId !== activeCharacter.id);
    companionMessagesRef.current = others;
    onUpdateMessages(others);
    recentUtterancesRef.current = [];
    lastUserSpeechRef.current = '';
    committedUserSpeechRef.current = '';
    setStageSpeech(null);
    setVisibleSpeechChars(0);
    setErrorBanner('');
    setFailedSnapshot(null);
    setFailedPhoto(null);
    setSentPhotoPreview(null);
    setConfirmClearHistory(false);
  };

  const handleReplayStageVoice = async (forceRefresh = false) => {
    unlockVoicePlayback();
    if (isLoadingVoice) return;
    if (isPlayingVoice && !forceRefresh) {
      playbackSeqRef.current += 1;
      stopLoadVoice();
      setIsPlayingVoice(false);
      setIsSpeakingLip(false);
      return;
    }
    const rawSpeech = stageSpeech?.segments.join('\n') || latestCharacterMsg?.text || '';
    const speechId = stageSpeech?.id || latestCharacterMsg?.id || 'stage_latest';
    const zhSegments = splitSpokenPauseSegments(rawSpeech);
    if (zhSegments.length === 0) return;
    const cachedJaText =
      (stageSpeech?.jaSegments && stageSpeech.jaSegments.join(' ||| ')) ||
      latestCharacterMsg?.jaText ||
      undefined;
    const jaSegments = splitJaPauseSegments(cachedJaText);

    await playStageSegmentsSynced({
      msgId: speechId,
      zhSegments,
      jaSegments,
      emotion: currentEmotion,
      action: currentAction,
      saveToRecord: false,
    });
  };

  const activeSegments = useMemo(() => {
    if (isReplying) return [];
    if (stageSpeech && stageSpeech.segments.length > 0) {
      return stageSpeech.segments;
    }
    if (latestCharacterMsg?.text) {
      return splitSpokenPauseSegments(latestCharacterMsg.text);
    }
    return [];
  }, [isReplying, stageSpeech, latestCharacterMsg?.text]);

  // Single-bubble sequential display: only show the current active sentence bubble;
  // when the next sentence begins appearing, the previous sentence bubble disappears.
  const currentBubble = useMemo(() => {
    if (activeSegments.length === 0) return null;
    if (!stageSpeech) {
      const lastIdx = activeSegments.length - 1;
      const lastSeg = activeSegments[lastIdx] || '';
      if (!lastSeg) return null;
      return {
        key: `${latestCharacterMsg?.id || 'hist'}_seg_${lastIdx}`,
        text: lastSeg,
      };
    }
    const safeIdx = Math.min(Math.max(0, stageSpeech.activeIndex), activeSegments.length - 1);
    const seg = activeSegments[safeIdx] || '';
    if (!seg) return null;
    const limit = Math.max(Math.min(seg.length, 2), visibleSpeechChars);
    return {
      key: `${stageSpeech.id}_seg_${safeIdx}`,
      text: seg.slice(0, limit),
    };
  }, [activeSegments, stageSpeech, visibleSpeechChars, latestCharacterMsg?.id]);

  const hasSpeechVisible = Boolean(currentBubble && currentBubble.text.length > 0);

  return (
    <div
      onPointerDownCapture={() => unlockVoicePlayback()}
      onKeyDownCapture={() => unlockVoicePlayback()}
      className="flex-1 flex flex-col bg-[#F5F4F0] text-stone-900 overflow-hidden relative select-none"
    >
      {/* Minimal Clean Top Bar */}
      <div className="relative z-30 shrink-0 bg-white/95 backdrop-blur-md border-b border-zinc-200/80">
        <PhoneStatusBar timeText={timeText} tone="dark" />
        <div className="h-[42px] px-2 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBack}
            aria-label="返回桌面"
            className="min-w-[44px] min-h-[40px] px-2 flex items-center gap-0.5 text-[13px] font-bold text-zinc-700 hover:text-zinc-900 rounded-xl whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>返回</span>
          </button>

          <span className="text-[13px] font-bold text-zinc-900 truncate">
            陪伴 · {activeCharacter.name}
          </span>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={toggleStageVoiceAutoPlay}
              aria-label={autoPlayVoice ? '关闭语音播报' : '开启语音播报'}
              title={autoPlayVoice ? '语音默认开启（点击静音）' : '语音已静音（点击开启）'}
              className={`min-w-[38px] min-h-[38px] flex items-center justify-center rounded-xl transition-colors ${
                autoPlayVoice ? 'text-stone-900 bg-stone-100' : 'text-stone-500 hover:bg-stone-100'
              }`}
            >
              {autoPlayVoice ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => {
                markUserActivity();
                setPhotoMenuOpen(false);
                setHistoryOpen(true);
              }}
              aria-label="查看聊天记录"
              title="聊天记录"
              className={`min-w-[38px] min-h-[38px] flex items-center justify-center rounded-xl transition-colors ${
                historyOpen
                  ? 'text-stone-900 bg-stone-100'
                  : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
              }`}
            >
              <MessageSquareText className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Stage + Visual Novel Dialogue Box */}
      <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden">
        <LoadLive2DStage
          decor={normalizedDecor}
          emotion={currentEmotion}
          action={currentAction}
          actionSeq={actionSeq}
          isTypingByUser={false}
          isCharacterSpeaking={isSpeakingLip}
          characterName={activeCharacter.name}
          replyText={
            stageSpeech
              ? stageSpeech.segments[stageSpeech.activeIndex] || ''
              : latestCharacterMsg?.text || ''
          }
          userText={committedUserSpeechRef.current}
          speechKey={stageSpeech?.id || latestCharacterMsg?.id || ''}
          cameraMonitorEnabled={cameraMonitorEnabled}
          onCameraSnapshot={handleCameraSnapshot}
          onInteract={handleTouchInteraction}
        />

        {/* Mini Mood Progress Bar (Outfits removed as requested) */}
        <div className="pointer-events-none absolute top-2.5 inset-x-3 z-20 flex items-start justify-end gap-2">
          {typeof moodScore === 'number' && (
            <div className="pointer-events-auto shrink-0">
              <MoodStatusBar
                score={moodScore}
                characterName={activeCharacter.remark || activeCharacter.name}
                mini
                onClickCard={onOpenLocks}
              />
            </div>
          )}
        </div>

        {/* Visual Novel Bottom Dialogue Panel */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-3 pb-3 pt-8 flex flex-col gap-2 bg-gradient-to-t from-[#F4F5F7]/90 via-[#F4F5F7]/35 to-transparent"
        >
          {errorBanner && (
            <div className="pointer-events-auto w-full rounded-xl bg-white border border-zinc-200 px-3 py-2 text-xs text-zinc-700 flex items-center justify-between gap-2 shadow-xs">
              <div className="flex items-center gap-1.5 min-w-0">
                <AlertCircle className="w-3.5 h-3.5 shrink-0 text-zinc-500" />
                <span className="truncate">{errorBanner}</span>
              </div>
              {failedSnapshot && (
                <button
                  type="button"
                  onClick={() =>
                    requestCompanionReply(failedSnapshot, {
                      isProactive: failedIsProactive,
                      hiddenCue: failedCue,
                      cameraBase64: failedPhoto?.base64,
                      cameraMimeType: failedPhoto?.mimeType,
                      imageCue: failedPhoto?.imageCue,
                      saveToRecord: !failedIsProactive && !failedCue,
                    })
                  }
                  className="px-2.5 py-1 rounded-lg bg-zinc-800 text-white font-semibold shrink-0"
                >
                  重试
                </button>
              )}
            </div>
          )}

          {sentPhotoPreview && (
            <div className="pointer-events-auto flex justify-end pr-0.5">
              <div className="relative rounded-2xl overflow-hidden bg-white p-1 border border-zinc-200/90 shadow-md">
                <img
                  src={sentPhotoPreview}
                  alt="已发送给 Load 的照片"
                  className="w-20 h-20 object-cover rounded-xl block"
                />
                <button
                  type="button"
                  onClick={() => setSentPhotoPreview(null)}
                  aria-label="收起照片预览"
                  className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-zinc-900/75 text-white flex items-center justify-center hover:bg-zinc-900"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            </div>
          )}

          {(hasSpeechVisible || isReplying || isPlayingVoice || isLoadingVoice) && (
            <div className="pointer-events-auto flex flex-col gap-1.5">
              {!isReplying && engine.allowCompanionCallActions && stageSpeech?.actionText && (
                <div className="px-1.5 text-[12px] font-medium text-zinc-600 drop-shadow-[0_1px_1px_rgba(255,255,255,0.9)]">
                  “{stageSpeech.actionText}”
                </div>
              )}

              <div className="flex items-center justify-between gap-2 px-1">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-zinc-900/90 text-white text-[10.5px] font-bold tracking-wide shadow-xs">
                  {activeCharacter.remark || activeCharacter.name}
                </span>
                <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm border border-zinc-200/80 rounded-full px-2.5 py-0.5">
                  {isReplying ? (
                    <span className="text-[11px] text-zinc-600 animate-pulse">正在思考…</span>
                  ) : isLoadingVoice && !hasSpeechVisible ? (
                    <span className="text-[10.5px] text-zinc-600 animate-pulse">语音生成中…</span>
                  ) : isPlayingVoice ? (
                    <span className="text-[10.5px] text-zinc-600">语音同步中</span>
                  ) : voiceErrorMsg ? (
                    <button
                      type="button"
                      onClick={() => void handleReplayStageVoice(true)}
                      className="text-[10.5px] font-semibold text-zinc-600 hover:text-zinc-800"
                    >
                      语音失败 · 点击重试
                    </button>
                  ) : hasSpeechVisible ? (
                    <button
                      type="button"
                      onClick={() => void handleReplayStageVoice(false)}
                      className="text-[10.5px] text-zinc-600 hover:text-zinc-900 inline-flex items-center gap-1"
                    >
                      <Volume2 className="w-3 h-3" />
                      <span>朗读</span>
                    </button>
                  ) : null}
                </div>
              </div>

              {!isReplying && currentBubble && (
                <div className="flex flex-col items-start pr-0.5">
                  <div
                    key={currentBubble.key}
                    className="animate-bubble-pop max-w-[92%] bg-white/95 backdrop-blur-md border border-zinc-200/85 rounded-2xl rounded-tl-md shadow-md px-3.5 py-2 text-[13.5px] leading-[1.55] text-zinc-800 select-text break-words"
                  >
                    {currentBubble.text}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Hidden native camera & album inputs */}
      <input
        ref={cameraCaptureInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handlePhotoFileSelected}
        className="hidden"
      />
      <input
        ref={albumInputRef}
        type="file"
        accept="image/*"
        onChange={handlePhotoFileSelected}
        className="hidden"
      />

      {/* Simple Clean Bottom Input Bar */}
      <div className="relative z-30 shrink-0 bg-white/95 border-t border-stone-200/80 px-3 py-2.5">
        {photoMenuOpen && (
          <>
            <button
              type="button"
              aria-label="关闭拍照菜单"
              onClick={() => setPhotoMenuOpen(false)}
              className="fixed inset-0 z-30 cursor-default"
            />
            <div className="absolute left-3 bottom-full mb-2 z-40 w-36 rounded-2xl bg-white border border-stone-200 shadow-lg p-1.5 flex flex-col gap-1">
              <button
                type="button"
                onClick={() => void openLiveCamera('environment')}
                className="w-full px-3 py-2 rounded-xl text-left text-[12.5px] font-medium text-stone-800 hover:bg-stone-100 flex items-center gap-2 transition-colors"
              >
                <Camera className="w-4 h-4 text-stone-600 shrink-0" />
                <span>拍照</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setPhotoMenuOpen(false);
                  albumInputRef.current?.click();
                }}
                className="w-full px-3 py-2 rounded-xl text-left text-[12.5px] font-medium text-stone-800 hover:bg-stone-100 flex items-center gap-2 transition-colors"
              >
                <ImageIcon className="w-4 h-4 text-stone-600 shrink-0" />
                <span>从相册选图</span>
              </button>
            </div>
          </>
        )}

        {pendingPhoto && (
          <div className="mb-2 flex items-center gap-2.5 rounded-xl bg-stone-100/90 border border-stone-200/80 p-1.5 pr-2.5">
            <img
              src={pendingPhoto.dataUrl}
              alt="待发送照片"
              className="w-12 h-12 rounded-lg object-cover shrink-0 border border-stone-200"
            />
            <span className="flex-1 text-[11.5px] text-stone-600 leading-snug">
              已附加照片，可直接发送或附一句话
            </span>
            <button
              type="button"
              onClick={() => setPendingPhoto(null)}
              aria-label="移除待发送照片"
              className="w-6 h-6 rounded-full bg-stone-200 text-stone-600 hover:bg-stone-300 flex items-center justify-center shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              unlockVoicePlayback();
              markUserActivity();
              setPhotoMenuOpen((v) => !v);
            }}
            aria-label="拍照或发送图片"
            title="拍照 / 发送图片给 Load 看"
            className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${
              photoMenuOpen || pendingPhoto
                ? 'bg-stone-900 text-white border-stone-900'
                : 'bg-stone-100 text-stone-700 border-stone-200/80 hover:bg-stone-200'
            }`}
          >
            <Camera className="w-4 h-4" />
          </button>

          <input
            type="text"
            value={input}
            onPointerDown={() => {
              markUserActivity();
              setPhotoMenuOpen(false);
              if (inputValueRef.current.trim().length > 0 || isComposingRef.current) {
                inputActivelyHeldRef.current = true;
                clearDeferredReplyTimer();
              }
            }}
            onFocus={() => {
              markUserActivity();
              isInputFocusedRef.current = true;
              if (inputValueRef.current.trim().length > 0 || isComposingRef.current) {
                inputActivelyHeldRef.current = true;
                clearDeferredReplyTimer();
              }
            }}
            onBlur={() => {
              isInputFocusedRef.current = false;
              isComposingRef.current = false;
              if (inputValueRef.current.trim().length === 0) {
                inputActivelyHeldRef.current = false;
                if (pendingUserReplyRef.current) {
                  const elapsed = Date.now() - lastSentAtRef.current;
                  const waitLeft = Math.max(150, 900 - elapsed);
                  scheduleDeferredReplyCheck(waitLeft);
                }
              }
            }}
            onCompositionStart={() => {
              isComposingRef.current = true;
              markUserActivity();
              inputActivelyHeldRef.current = true;
              clearDeferredReplyTimer();
            }}
            onCompositionEnd={(e) => {
              isComposingRef.current = false;
              markUserActivity();
              const nextVal = e.currentTarget.value;
              inputValueRef.current = nextVal;
              setInput(nextVal);
              if (nextVal.trim().length > 0) {
                inputActivelyHeldRef.current = true;
                clearDeferredReplyTimer();
              } else {
                inputActivelyHeldRef.current = false;
                if (pendingUserReplyRef.current) {
                  scheduleDeferredReplyCheck(600);
                }
              }
            }}
            onChange={(e) => {
              markUserActivity();
              const nextVal = e.target.value;
              inputValueRef.current = nextVal;
              setInput(nextVal);
              if (nextVal.trim().length > 0) {
                inputActivelyHeldRef.current = true;
                clearDeferredReplyTimer();
              } else {
                inputActivelyHeldRef.current = false;
                if (pendingUserReplyRef.current && !isComposingRef.current) {
                  scheduleDeferredReplyCheck(600);
                }
              }
            }}
            onKeyDown={(e) => {
              if (isComposingRef.current || e.nativeEvent.isComposing || e.keyCode === 229) {
                markUserActivity();
                inputActivelyHeldRef.current = true;
                clearDeferredReplyTimer();
                return;
              }
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendUserSpeech(inputValueRef.current || input);
                return;
              }
              if (e.key.length === 1) {
                markUserActivity();
                inputActivelyHeldRef.current = true;
                clearDeferredReplyTimer();
              }
            }}
            placeholder={pendingPhoto ? '想对这张照片说点什么（可选）' : '请输入'}
            className="flex-1 min-h-[40px] px-3.5 py-1.5 rounded-xl bg-stone-100 border border-stone-200/80 text-[13px] text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-stone-400"
          />
          <button
            type="button"
            disabled={!input.trim() && !pendingPhoto}
            onClick={() => {
              const pending = inputValueRef.current || input;
              if (!pending.trim() && !pendingPhoto) return;
              isComposingRef.current = false;
              sendUserSpeech(pending);
            }}
            aria-label="发送消息"
            className="w-10 h-10 rounded-xl bg-stone-900 text-white hover:bg-stone-800 disabled:opacity-35 flex items-center justify-center shrink-0 transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* In-App Live Camera Viewfinder Overlay */}
      {cameraModalOpen && (
        <div className="absolute inset-0 z-50 bg-black flex flex-col">
          <div className="shrink-0 px-3 pt-10 pb-3 flex items-center justify-between text-white">
            <button
              type="button"
              onClick={closeLiveCamera}
              aria-label="关闭相机"
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
            <span className="text-[13px] font-semibold tracking-wide">拍给 {activeCharacter.name} 看</span>
            <button
              type="button"
              onClick={handleFlipCamera}
              aria-label="切换前后镜头"
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center"
            >
              <SwitchCamera className="w-4 h-4" />
            </button>
          </div>

          <div className="relative flex-1 min-h-0 flex items-center justify-center overflow-hidden bg-zinc-950">
            <video
              ref={cameraVideoRef}
              autoPlay
              playsInline
              muted
              className={`w-full h-full object-cover ${cameraFacing === 'user' ? '-scale-x-100' : ''}`}
            />
            {cameraError && (
              <div className="absolute bottom-4 inset-x-4 rounded-xl bg-black/75 text-white text-xs px-3 py-2 text-center">
                {cameraError}
              </div>
            )}
          </div>

          <div className="shrink-0 py-6 px-6 bg-black flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                closeLiveCamera();
                albumInputRef.current?.click();
              }}
              className="w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center"
              aria-label="从相册选图"
            >
              <ImageIcon className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleCaptureLiveFrame}
              aria-label="快门拍照"
              className="w-16 h-16 rounded-full border-4 border-white p-1 flex items-center justify-center active:scale-95 transition-transform"
            >
              <span className="w-full h-full rounded-full bg-white block" />
            </button>
            <div className="w-11 h-11" />
          </div>
        </div>
      )}
      {/* Chat History Overlay */}
      {historyOpen && (
        <div className="absolute inset-0 z-40 flex flex-col bg-[#F5F4F0]/98 backdrop-blur-md">
          <div className="shrink-0 bg-white/95 border-b border-zinc-200/80">
            <PhoneStatusBar timeText={timeText} tone="dark" />
            <div className="h-[42px] px-3 flex items-center justify-between gap-2">
              <div className="flex items-baseline gap-1.5 min-w-0">
                <span className="text-[13.5px] font-bold text-zinc-900 truncate">聊天记录</span>
                <span className="text-[11px] font-medium text-zinc-400 tabular-nums shrink-0">
                  {charMessages.length} 条
                </span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                {charMessages.length > 0 && !confirmClearHistory && (
                  <button
                    type="button"
                    onClick={() => setConfirmClearHistory(true)}
                    className="h-8 px-2.5 rounded-xl text-[11.5px] font-semibold text-zinc-500 hover:bg-rose-50 hover:text-rose-600 inline-flex items-center gap-1 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>清空</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setConfirmClearHistory(false);
                    setHistoryOpen(false);
                  }}
                  aria-label="关闭聊天记录"
                  className="w-8 h-8 rounded-xl text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 flex items-center justify-center transition-colors shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            {confirmClearHistory && (
              <div className="px-3 py-2 bg-rose-50/95 border-t border-rose-200/70 flex items-center justify-between gap-2">
                <span className="text-[11.5px] font-medium text-rose-700">
                  确定清空全部 {charMessages.length} 条记录？
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setConfirmClearHistory(false)}
                    className="px-2.5 py-1 rounded-lg bg-white border border-zinc-200 text-[11px] font-semibold text-zinc-600 hover:bg-zinc-50"
                  >
                    取消
                  </button>
                  <button
                    type="button"
                    onClick={handleClearAllHistory}
                    className="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-semibold hover:bg-rose-700"
                  >
                    确认清空
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="flex-1 min-h-0 overflow-y-auto px-3 py-3 space-y-2.5 select-text">
            {charMessages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center px-6 text-zinc-400 gap-2">
                <MessageSquareText className="w-7 h-7 opacity-45" />
                <p className="text-[12.5px]">
                  还没有聊天记录，先和 {activeCharacter.remark || activeCharacter.name} 说句话吧
                </p>
              </div>
            ) : (
              charMessages.map((msg, idx) => {
                const isUser = msg.sender === 'user';
                const isSystem = msg.sender === 'system_event';
                const d = new Date(msg.timestamp);
                const dateLabel = `${d.getMonth() + 1}月${d.getDate()}日`;
                const prev = idx > 0 ? new Date(charMessages[idx - 1].timestamp) : null;
                const prevDateLabel = prev ? `${prev.getMonth() + 1}月${prev.getDate()}日` : '';
                const showDate = dateLabel !== prevDateLabel;
                const hh = String(d.getHours()).padStart(2, '0');
                const mm = String(d.getMinutes()).padStart(2, '0');
                const timeLabel = `${hh}:${mm}`;

                return (
                  <React.Fragment key={msg.id}>
                    {showDate && (
                      <div className="flex justify-center py-1">
                        <span className="px-2.5 py-0.5 rounded-full bg-zinc-200/75 text-[10.5px] font-medium text-zinc-500">
                          {dateLabel}
                        </span>
                      </div>
                    )}
                    {isSystem ? (
                      <div className="flex items-center justify-center gap-1.5">
                        <span className="max-w-[80%] text-center text-[11px] text-zinc-400 px-2 py-1">
                          {msg.text}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteHistoryMessage(msg.id)}
                          aria-label="删除此条记录"
                          className="p-1 rounded-md text-zinc-300 hover:text-rose-500 hover:bg-rose-50 transition-colors"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <div className={`flex flex-col gap-0.5 ${isUser ? 'items-end' : 'items-start'}`}>
                        <div
                          className={`flex items-center gap-1.5 px-1 text-[10px] text-zinc-400 ${
                            isUser ? 'flex-row-reverse' : 'flex-row'
                          }`}
                        >
                          <span className="font-semibold text-zinc-500">
                            {isUser ? '我' : activeCharacter.remark || activeCharacter.name}
                          </span>
                          <span className="tabular-nums">{timeLabel}</span>
                          <button
                            type="button"
                            onClick={() => handleDeleteHistoryMessage(msg.id)}
                            aria-label="删除此条消息"
                            title="删除"
                            className="p-0.5 rounded text-zinc-300 hover:text-rose-500 transition-colors"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                        <div
                          className={`max-w-[84%] px-3 py-2 text-[13px] leading-[1.55] break-words whitespace-pre-wrap shadow-2xs ${
                            isUser
                              ? 'bg-stone-900 text-white rounded-2xl rounded-tr-md'
                              : 'bg-white border border-zinc-200/85 text-zinc-800 rounded-2xl rounded-tl-md'
                          }`}
                        >
                          {msg.text}
                        </div>
                      </div>
                    )}
                  </React.Fragment>
                );
              })
            )}
            <div ref={historyEndRef} />
          </div>
        </div>
      )}
    </div>
  );
};
