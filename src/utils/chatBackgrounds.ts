import type React from 'react';

export interface ChatBgPreset {
  id: string;
  label: string;
  value: string;
  swatch: string;
}

export const CHAT_BG_PRESETS: ChatBgPreset[] = [
  {
    id: 'default',
    label: '纯净默认',
    value: '',
    swatch: '#F5F5F7',
  },
  {
    id: 'warm_paper',
    label: '暖白米纸',
    value: 'linear-gradient(180deg, #FAF7F2 0%, #F1ECE3 100%)',
    swatch: 'linear-gradient(180deg, #FAF7F2 0%, #F1ECE3 100%)',
  },
  {
    id: 'mist_slate',
    label: '雾灰晴空',
    value: 'linear-gradient(180deg, #F1F5F9 0%, #E2E8F0 100%)',
    swatch: 'linear-gradient(180deg, #F1F5F9 0%, #E2E8F0 100%)',
  },
  {
    id: 'sage_calm',
    label: '浅苔松雾',
    value: 'linear-gradient(180deg, #F1F5F1 0%, #E3EBE3 100%)',
    swatch: 'linear-gradient(180deg, #F1F5F1 0%, #E3EBE3 100%)',
  },
  {
    id: 'dusk_lilac',
    label: '暮色淡紫',
    value: 'linear-gradient(180deg, #F5F3F8 0%, #E8E3F1 100%)',
    swatch: 'linear-gradient(180deg, #F5F3F8 0%, #E8E3F1 100%)',
  },
  {
    id: 'blush_cream',
    label: '奶杏微红',
    value: 'linear-gradient(180deg, #FBF4F3 0%, #F3E5E3 100%)',
    swatch: 'linear-gradient(180deg, #FBF4F3 0%, #F3E5E3 100%)',
  },
  {
    id: 'night_ink',
    label: '深夜曜石',
    value: 'linear-gradient(180deg, #1E2026 0%, #14151A 100%)',
    swatch: 'linear-gradient(180deg, #1E2026 0%, #14151A 100%)',
  },
  {
    id: 'grid_note',
    label: '微格手账',
    value:
      'radial-gradient(#d4d4d8 0.85px, transparent 0.85px) 0 0 / 16px 16px, #FAF9F6',
    swatch:
      'radial-gradient(#d4d4d8 0.85px, transparent 0.85px) 0 0 / 10px 10px, #FAF9F6',
  },
];

export function isImageWallpaper(value?: string): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  return (
    trimmed.startsWith('data:image/') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('blob:')
  );
}

export function getChatBgStyle(value?: string): React.CSSProperties | undefined {
  if (!value || !value.trim()) return undefined;
  const trimmed = value.trim();
  if (isImageWallpaper(trimmed)) {
    return {
      backgroundImage: `url("${trimmed}")`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    };
  }
  return {
    background: trimmed,
  };
}
