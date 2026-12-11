import React from 'react';
import {
  Camera,
  Coffee,
  CupSoda,
  Flame,
  Footprints,
  Gamepad2,
  Gem,
  Headphones,
  LampDesk,
  Package,
  Shirt,
  ShoppingBag,
  Sparkles,
  SprayCan,
  Umbrella,
  Watch,
  Wine,
  Apple,
  Beer,
  Milk,
  BedDouble,
  Wind,
} from 'lucide-react';
import { ProductShape } from '../../data/shopCatalog';

interface ProductPhotoProps {
  imageUrl?: string;
  alt: string;
  productId?: string;
  shape?: ProductShape;
  tagLabel?: string;
  accentColor?: string;
  bgTint?: string;
  className?: string;
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function renderShapeGlyph(shape: ProductShape | undefined, alt: string, className: string) {
  if (/手柄|游戏|键帽|键盘|轴体|卡带|掌机/.test(alt)) {
    return <Gamepad2 className={className} strokeWidth={1.45} />;
  }
  switch (shape) {
    case 'watch':
      return <Watch className={className} strokeWidth={1.45} />;
    case 'bag':
      return <ShoppingBag className={className} strokeWidth={1.45} />;
    case 'perfume':
      return <SprayCan className={className} strokeWidth={1.45} />;
    case 'ring':
      return <Gem className={className} strokeWidth={1.45} />;
    case 'cigarette':
      return <Flame className={className} strokeWidth={1.45} />;
    case 'beer':
      return <Beer className={className} strokeWidth={1.45} />;
    case 'wine':
      return <Wine className={className} strokeWidth={1.45} />;
    case 'coffee':
      return <Coffee className={className} strokeWidth={1.45} />;
    case 'tissue':
      return <Wind className={className} strokeWidth={1.45} />;
    case 'umbrella':
      return <Umbrella className={className} strokeWidth={1.45} />;
    case 'bottle':
      return <Milk className={className} strokeWidth={1.45} />;
    case 'lipstick':
      return <Sparkles className={className} strokeWidth={1.45} />;
    case 'cream':
      return <Sparkles className={className} strokeWidth={1.45} />;
    case 'headphone':
      return <Headphones className={className} strokeWidth={1.45} />;
    case 'camera':
      return <Camera className={className} strokeWidth={1.45} />;
    case 'lamp':
      return <LampDesk className={className} strokeWidth={1.45} />;
    case 'snack':
      return <Apple className={className} strokeWidth={1.45} />;
    case 'bento':
      return <Package className={className} strokeWidth={1.45} />;
    case 'jacket':
      return <Shirt className={className} strokeWidth={1.45} />;
    case 'shoe':
      return <Footprints className={className} strokeWidth={1.45} />;
    case 'mug':
      return <CupSoda className={className} strokeWidth={1.45} />;
    case 'pillow':
      return <BedDouble className={className} strokeWidth={1.45} />;
    default:
      return <Package className={className} strokeWidth={1.45} />;
  }
}

export const ProductPhoto: React.FC<ProductPhotoProps> = ({
  imageUrl,
  alt,
  productId = '',
  shape,
  tagLabel,
  accentColor = '#3f3f46',
  bgTint = '#f4f4f5',
  className = 'w-full aspect-square',
}) => {
  const isStudioCard = !imageUrl || imageUrl.startsWith('sku:');

  if (isStudioCard) {
    const seed = hashSeed(`${productId}|${imageUrl || ''}|${alt}`);
    const variant = seed % 6;
    const skuCode = imageUrl?.startsWith('sku:')
      ? imageUrl.split(':')[2] || String((seed % 899) + 100)
      : String((seed % 899) + 100);
    const shortTitle = alt
      .replace(/（[^）]*）/g, '')
      .replace(/\s*\d+(?:\.\d+)?\s*(?:g|kg|ml|L|cm|mm|oz|颗|枚|片|支|包|盒|罐|瓶|袋|张|卷|双|只|套|组|格|W|GB).*$/i, '')
      .trim()
      .slice(0, 10);

    return (
      <div
        style={{ backgroundColor: bgTint }}
        className={`${className} overflow-hidden relative flex flex-col items-center justify-center p-2.5 select-none`}
      >
        {/* Varied minimalist editorial framing per SKU so neighboring cards look distinct */}
        {variant === 0 && (
          <div
            style={{ borderColor: `${accentColor}26` }}
            className="pointer-events-none absolute inset-2.5 rounded-t-full rounded-b-lg border bg-white/55"
          />
        )}
        {variant === 1 && (
          <div
            style={{ backgroundColor: `${accentColor}12` }}
            className="pointer-events-none absolute -right-5 -bottom-5 w-24 h-24 rounded-full"
          />
        )}
        {variant === 2 && (
          <div
            style={{ borderColor: `${accentColor}24` }}
            className="pointer-events-none absolute inset-2 border border-dashed rounded-xl"
          />
        )}
        {variant === 3 && (
          <div
            style={{ backgroundColor: `${accentColor}10` }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] rounded-t-[28px]"
          />
        )}
        {variant === 4 && (
          <div
            style={{ borderColor: `${accentColor}22` }}
            className="pointer-events-none absolute w-[74%] h-[74%] rounded-full border bg-white/60"
          />
        )}
        {variant === 5 && (
          <>
            <div
              style={{ backgroundColor: `${accentColor}12` }}
              className="pointer-events-none absolute top-0 left-0 w-1/2 h-full"
            />
            <div className="pointer-events-none absolute inset-2.5 rounded-xl bg-white/55" />
          </>
        )}

        <div className="relative z-10 w-full flex items-center justify-between text-[8.5px] font-bold tracking-wider">
          <span
            style={{ color: accentColor }}
            className="px-1.5 py-0.5 rounded bg-white/85 truncate max-w-[72%]"
          >
            {tagLabel || '精选'}
          </span>
          <span style={{ color: `${accentColor}88` }} className="tabular-nums shrink-0">
            #{skuCode}
          </span>
        </div>

        <div
          style={{
            color: accentColor,
            backgroundColor: variant === 1 || variant === 3 ? 'rgba(255,255,255,0.82)' : 'transparent',
          }}
          className="relative z-10 my-auto w-12 h-12 rounded-2xl flex items-center justify-center transition-transform duration-200 group-hover:scale-105"
        >
          {renderShapeGlyph(shape, alt, 'w-7 h-7')}
        </div>

        <div
          style={{ color: accentColor }}
          className="relative z-10 w-full text-center text-[10px] font-extrabold leading-tight truncate opacity-85 px-1"
        >
          {shortTitle}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{ backgroundColor: bgTint }}
      className={`${className} overflow-hidden relative`}
    >
      <img
        src={imageUrl}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        className="w-full h-full object-cover object-center transition-transform duration-200 group-hover:scale-[1.03]"
      />
    </div>
  );
};

export interface ShippingAddressCardProps {
  recipient: string;
  phone?: string;
  districtName: string;
  streetDetail: string;
  isDefault?: boolean;
  isGpsSynced?: boolean;
  compact?: boolean;
}

export const ShippingAddressCard: React.FC<ShippingAddressCardProps> = ({
  recipient,
  phone,
  districtName,
  streetDetail,
  isDefault = false,
  isGpsSynced = false,
  compact = false,
}) => {
  return (
    <div
      className={`rounded-xl border border-stone-200/90 bg-stone-50/90 select-text ${
        compact ? 'px-3 py-2 space-y-1' : 'px-3.5 py-2.5 space-y-1.5'
      }`}
    >
      <div className="flex items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5 min-w-0 font-bold text-stone-900">
          <span className="truncate">{recipient}</span>
          {phone && <span className="text-stone-500 font-semibold tabular-nums shrink-0">{phone}</span>}
          {isGpsSynced && (
            <span className="px-1.5 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200 text-[10px] font-bold shrink-0">
              定位同步
            </span>
          )}
        </div>
        {isDefault && (
          <span className="text-[10.5px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded shrink-0">
            预设地址
          </span>
        )}
      </div>
      <div className="text-[11.5px] text-stone-600 leading-snug break-words">
        {districtName} {streetDetail}
      </div>
    </div>
  );
};
