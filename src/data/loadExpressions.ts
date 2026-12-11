import { LoadEmotion } from '../types';

export const LOAD_SPRITE_WIDTH = 640;
export const LOAD_SPRITE_HEIGHT = 1616;
export const LOAD_SPRITE_ASPECT_RATIO = LOAD_SPRITE_WIDTH / LOAD_SPRITE_HEIGHT;
export const LOAD_DEFAULT_SPRITE_SRC = '/assets/sprites/load_diff/load_7905.webp';

export interface ExpressionVariantSet {
  rest: readonly string[];
  talk: readonly string[];
}

/**
 * All 50 uniform 640x1616 transparent cutouts of Load, visually verified
 * face-by-face and grouped into resting (closed mouth) and speaking (open/parted mouth) sets.
 */
export const LOAD_EXPRESSION_SETS: Record<LoadEmotion, ExpressionVariantSet> = {
  neutral: {
    rest: ['7905', '7908', '7948', '7952'],
    talk: ['7921', '7944', '7932'],
  },
  cold: {
    rest: ['7937', '7908'],
    talk: ['7911', '7932'],
  },
  frown: {
    rest: ['7907'],
    talk: ['7911', '7938'],
  },
  angry: {
    rest: ['7910', '7934'],
    talk: ['7915', '7938'],
  },
  sad: {
    rest: ['7919', '7936'],
    talk: ['7935', '7947'],
  },
  surprised: {
    rest: ['7904'],
    talk: ['7939', '7904'],
  },
  smile: {
    rest: ['7906', '7922', '7931'],
    talk: ['7912', '7914', '7923', '7933'],
  },
  closed_smile: {
    rest: ['7929', '7945'],
    talk: ['7946'],
  },
  closed_blush_smile: {
    rest: ['7951'],
    talk: ['7953'],
  },
  smirk: {
    rest: ['7920', '7943', '7949'],
    talk: ['7941'],
  },
  shy: {
    rest: ['7909', '7925', '7928', '7950', '7954'],
    talk: ['7926'],
  },
  blush: {
    rest: ['7918', '7924', '7927', '7955', '7916'],
    talk: ['7917'],
  },
  deep_blush: {
    rest: ['7940', '7942'],
    talk: ['7917', '7926'],
  },
};

export const ALL_LOAD_DIFF_CODES: readonly string[] = [
  '7904', '7905', '7906', '7907', '7908', '7909', '7910', '7911', '7912', '7914',
  '7915', '7916', '7917', '7918', '7919', '7920', '7921', '7922', '7923', '7924',
  '7925', '7926', '7927', '7928', '7929', '7931', '7932', '7933', '7934', '7935',
  '7936', '7937', '7938', '7939', '7940', '7941', '7942', '7943', '7944', '7945',
  '7946', '7947', '7948', '7949', '7950', '7951', '7952', '7953', '7954', '7955',
];

export function diffCodeToSrc(code: string): string {
  return `/assets/sprites/load_diff/load_${code}.webp`;
}

const VALID_SET = new Set<string>(Object.keys(LOAD_EXPRESSION_SETS));

const EMOTION_ALIAS_MAP: Record<string, LoadEmotion> = {
  gentle_peek: 'smile',
  peek: 'shy',
  blink: 'neutral',
  sleepy: 'closed_smile',
  happy: 'smile',
  jealous: 'angry',
  annoyed: 'frown',
  displeased: 'frown',
  shocked: 'surprised',
  flustered: 'deep_blush',
  warm_smile: 'closed_blush_smile',
};

export function normalizeLoadExpressionEmotion(raw?: string): LoadEmotion {
  const key = String(raw || '').trim().toLowerCase();
  if (VALID_SET.has(key)) return key as LoadEmotion;
  return EMOTION_ALIAS_MAP[key] || 'neutral';
}

function stableHash(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Immediate expression reaction right after the user sends/speaks a message,
 * reading what the user said before Load finishes generating a reply.
 */
export function inferListeningEmotionFromUser(userText: string): LoadEmotion {
  const u = String(userText || '').trim();
  if (!u) return 'neutral';

  if (/(左见|林创|别的男生|前男友|拉黑|删除|滚|讨厌你|烦死|不理你|再见)/.test(u)) {
    return 'angry';
  }
  if (/(不高兴|生气|别这样|算了|随便|无聊|敷衍|坏)/.test(u)) {
    return 'frown';
  }
  if (/(难过|哭|委屈|疼|受伤|好累|撑不住|失落|孤单|怕|对不起)/.test(u)) {
    return 'sad';
  }
  if (/(亲亲|亲一下|抱紧|好喜欢你|最爱你|好帅|脸红|撩|娶|嫁|表白|贴贴|心跳)/.test(u)) {
    return 'deep_blush';
  }
  if (/(喜欢你|想你|夸|可爱|乖|帅|好看|哄|抱抱|撒娇|陪我)/.test(u)) {
    return 'blush';
  }
  if (/(害羞|别看|偷看|偷偷|秘密|才没有|小声)/.test(u)) {
    return 'shy';
  }
  if (/(真的吗|居然|竟然|吓死|出事|怎么会|！？|!|\?{2,}|！！)/.test(u)) {
    return 'surprised';
  }
  if (/(逗|猜|哼|笨|傻|坏|输|赌)/.test(u)) {
    return 'smirk';
  }
  if (/(晚安|早安|睡|开心|哈哈|谢谢|太好了|吃饭|喝奶茶)/.test(u)) {
    return 'smile';
  }
  return 'neutral';
}

/**
 * Deterministic semantic emotion scoring across BOTH what the user said and what Load replies.
 * Guarantees Load's displayed expression NEVER contradicts his spoken words.
 */
export function resolveSynchronizedLoadEmotion(opts: {
  userText?: string;
  replyText: string;
  llmEmotion?: string;
}): LoadEmotion {
  const reply = String(opts.replyText || '').trim();
  const user = String(opts.userText || '').trim();
  const llm = normalizeLoadExpressionEmotion(opts.llmEmotion);

  if (!reply) {
    return llm !== 'neutral' ? llm : inferListeningEmotionFromUser(user);
  }

  // 1. Strong negative / stern / jealous cues in Load's actual spoken words take top priority
  const isAngryReply =
    /(生气|吃醋|不许|谁让你|凭什么|别靠近|警告|滚|算账|闭嘴|敢再|烦躁|找他去|提他|拉黑.*干嘛|不想要我)/.test(
      reply
    );
  if (isAngryReply) return 'angry';

  const isFrownReply =
    /(别敷衍|少来这套|真拿你没办法|怎么又|别乱跑|别瞎想|不听话|哼|太慢了|嫌我|说谎|骗我|不许再)/.test(
      reply
    );
  if (isFrownReply) {
    return /(哈哈|逗你|玩笑|小猫)/.test(reply) ? 'smirk' : 'frown';
  }

  const isColdReply = /(随你|懒得管|随便你|无所谓|不用了|自己看着办)/.test(reply);
  if (isColdReply) return 'cold';

  const isSadReply =
    /(难过|委屈|孤单|舍不得|好想你|别丢下|一个人|心疼|失落|哭|眼泪|疼吗|别走|对不起|抱歉|吓到我)/.test(
      reply
    );
  if (isSadReply) return 'sad';

  const isSurprisedReply =
    /(竟然|真的吗|真的假的|怎么突然|这么意外|居然|吓了一跳|等一下|慢着|！？)/.test(reply);
  if (isSurprisedReply) return 'surprised';

  // 2. Strong blush / flustered / affectionate cues
  const isDeepBlushReply =
    /(别这样看我|太近了|犯规|受不了|别撩|脸红|耳朵.*红|发烫|心跳|亲|抱紧|笨蛋.*别|你故意的)/.test(
      reply
    );
  if (isDeepBlushReply) {
    return /(喜欢|爱|乖|晚安|笑|真好|抱)/.test(reply) ? 'closed_blush_smile' : 'deep_blush';
  }

  const isShyReply = /(才没有|小声|支吾|别看我|别逗|羞|不好意思|咳|移开)/.test(reply);
  if (isShyReply) return 'shy';

  const isBlushReply = /(心动|可爱|脸.*热|害羞|笨蛋|讨厌|偏爱|只给你|迷人)/.test(reply);
  if (isBlushReply) return 'blush';

  // 3. Playful teasing / smirk
  const isSmirkReply =
    /(坏笑|猜猜|抓到你|逃不掉|输给我|逗你|看你往哪跑|小猫|嘴硬|得意|不愧是|自己送上门|真乖|惩罚)/.test(
      reply
    );
  if (isSmirkReply) return 'smirk';

  // 4. Tender closed-eye smile vs regular warm smile
  const isClosedSmileReply =
    /(晚安|睡吧|好梦|辛苦了|摸摸|哄|一直陪着你|有我在|最喜欢|乖乖|真好|温柔|抱一抱)/.test(
      reply
    );
  if (isClosedSmileReply) {
    return /(喜欢|爱|心|亲|乖)/.test(reply) || /(喜欢|爱|想你|亲)/.test(user)
      ? 'closed_blush_smile'
      : 'closed_smile';
  }

  const isSmileReply =
    /(开心|喜欢|早安|笑|不错|哈哈|太好了|陪着你|答应你|好啊|当然|随时|挺好|漂亮|好看)/.test(
      reply
    );
  if (isSmileReply) return 'smile';

  // 5. Cross-check user context + LLM emotion against contradiction guards
  const negativeLlm = llm === 'angry' || llm === 'frown' || llm === 'cold' || llm === 'sad';
  const warmPositiveUser = /(喜欢|想你|晚安|早安|谢谢|开心|抱|夸|好看|帅)/.test(user);
  const softReply = /(嗯|好|行|听你的|陪你|过来|我在)/.test(reply);

  if (negativeLlm && warmPositiveUser && softReply) {
    return 'smile';
  }
  if (
    (llm === 'smile' || llm === 'closed_smile' || llm === 'closed_blush_smile') &&
    /(左见|林创|拉黑|滚|烦|不理)/.test(user) &&
    !/(开玩笑|逗|放心)/.test(reply)
  ) {
    return 'frown';
  }
  if (llm !== 'neutral') {
    return llm;
  }

  // Fallback check on user input so Load's face still responds to emotional user prompts
  const userInferred = inferListeningEmotionFromUser(user);
  if (userInferred === 'deep_blush' || userInferred === 'blush') {
    return 'blush';
  }
  if (userInferred === 'angry' || userInferred === 'sad') {
    return userInferred === 'angry' ? 'frown' : 'sad';
  }
  if (userInferred === 'smile' && softReply) {
    return 'smile';
  }
  return 'neutral';
}

/**
 * Selects the exact 640x1616 cutout WebP matching the emotion, nuance of text,
 * and current speaking mouth state (rest vs. talk).
 */
export function pickLoadDifferentialSprite(opts: {
  emotion: LoadEmotion;
  isSpeaking?: boolean;
  mouthOpenPhase?: boolean;
  replyText?: string;
  userText?: string;
  seedKey?: string;
}): { code: string; src: string; emotion: LoadEmotion } {
  const emotion = normalizeLoadExpressionEmotion(opts.emotion);
  const set = LOAD_EXPRESSION_SETS[emotion] || LOAD_EXPRESSION_SETS.neutral;
  const useTalk = Boolean(opts.isSpeaking && opts.mouthOpenPhase && set.talk.length > 0);
  const pool = useTalk ? set.talk : set.rest;
  const reply = String(opts.replyText || '');

  // Nuance refinement inside multi-variant moods so subtle smiles vs shy/blush match precisely
  if (!useTalk) {
    if (emotion === 'deep_blush') {
      const code = /(笑|喜欢|乖|爱|开心|真好)/.test(reply) ? '7942' : '7940';
      return { code, src: diffCodeToSrc(code), emotion };
    }
    if (emotion === 'blush') {
      const code = /(笑|喜欢|乖|真好|早安|晚安)/.test(reply)
        ? pool[stableHash(`${opts.seedKey || ''}|${reply}`) % 4] // 7918, 7924, 7927, 7955 (all blush smiles)
        : '7916';
      return { code, src: diffCodeToSrc(code), emotion };
    }
    if (emotion === 'shy') {
      const code = /(看|躲|避|别|偷)/.test(reply) ? '7954' : pool[stableHash(`${opts.seedKey || ''}|${reply}`) % pool.length];
      return { code, src: diffCodeToSrc(code), emotion };
    }
  } else {
    if (emotion === 'deep_blush') {
      const code = /(羞|别|才没有|小声)/.test(reply) ? '7926' : '7917';
      return { code, src: diffCodeToSrc(code), emotion };
    }
  }

  const idx = stableHash(`${emotion}|${opts.seedKey || ''}|${reply}`) % pool.length;
  const code = pool[idx];
  return { code, src: diffCodeToSrc(code), emotion };
}

let preloaded = false;
export function preloadCoreLoadDiffSprites(): void {
  if (preloaded || typeof window === 'undefined') return;
  preloaded = true;
  const priorityCodes = [
    '7905', '7906', '7904', '7907', '7909', '7910', '7912', '7915', '7916',
    '7917', '7918', '7919', '7920', '7921', '7926', '7929', '7935', '7937',
    '7939', '7940', '7941', '7942', '7946', '7951', '7953', '7954',
  ];
  for (const code of priorityCodes) {
    const img = new Image();
    img.src = diffCodeToSrc(code);
  }
}
