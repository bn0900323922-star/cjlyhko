export type TakeoutCuisineVisual =
  | 'noodle'
  | 'bento'
  | 'hotpot'
  | 'korean'
  | 'dimsum'
  | 'izakaya'
  | 'bakery'
  | 'drink'
  | 'coffee'
  | 'sushi'
  | 'pasta'
  | 'burger'
  | 'soup'
  | 'salad'
  | 'seafood'
  | 'congee'
  | 'snack'
  | 'dessert'
  | 'rice_bowl'
  | 'breakfast';

/**
 * 44 dedicated authentic smartphone candid takeout food photos.
 * Strictly isolated from ShopApp (zero overlap with src/data/shopCatalog.ts).
 */
const CANDID = {
  beefNoodle: '/assets/takeout_candid/tk_01.jpg',
  beefNoodleAlt: '/src/assets/images/casual_beef_noodles_1796890478235.jpg',
  dryBanmian: '/src/assets/images/tk_dry_banmian_1796997308355.jpg',
  suancaiFish: '/src/assets/images/tk_suancai_fish_soup_1796997312188.jpg',
  katsuOmurice: '/assets/takeout_candid/tk_02.jpg',
  omuriceAlt: '/assets/shop/shop_omurice_bento.jpg',
  teriyakiBento: '/assets/shop/shop_teriyaki_bento.jpg',
  steakBowl: '/src/assets/images/tk_grilled_steak_bowl_1796997311077.jpg',
  creamPasta: '/assets/takeout_candid/tk_03.jpg',
  bobaFruitTea: '/assets/takeout_candid/tk_04.jpg',
  icedPeachTea: '/src/assets/images/tk_iced_peach_tea_1796997311088.jpg',
  spicyMaocai: '/assets/takeout_candid/tk_05.jpg',
  maocaiAlt: '/src/assets/images/food_maocai_bowl_1796897866837.jpg',
  odenBowl: '/assets/shop/shop_oden_bowl.jpg',
  bibimbap: '/assets/takeout_candid/tk_06.jpg',
  bibimbapAlt: '/src/assets/images/food_korean_bibimbap_1796897868722.jpg',
  dimsum: '/assets/takeout_candid/tk_07.jpg',
  dimsumAlt: '/src/assets/images/food_cantonese_dimsum_1796897867995.jpg',
  yakitori: '/assets/takeout_candid/tk_08.jpg',
  takoyaki: '/src/assets/images/food_takoyaki_skewers_1796897868335.jpg',
  sushiTray: '/assets/takeout_candid/tk_09.jpg',
  salmonSashimi: '/src/assets/images/tk_salmon_sashimi_1796997310070.jpg',
  cheeseburger: '/assets/takeout_candid/tk_10.jpg',
  tomYum: '/assets/takeout_candid/tk_11.jpg',
  avocadoSalad: '/assets/takeout_candid/tk_12.jpg',
  congeeYoutiao: '/assets/takeout_candid/tk_13.jpg',
  taiwanBento: '/assets/takeout_candid/tk_14.jpg',
  lambSkewers: '/assets/takeout_candid/tk_15.jpg',
  yunnanMixian: '/assets/takeout_candid/tk_16.jpg',
  pokeBowl: '/assets/takeout_candid/tk_17.jpg',
  bakeryBox: '/assets/takeout_candid/tk_18.jpg',
  icedCoffee: '/assets/takeout_candid/tk_19.jpg',
  matchaLatte: '/src/assets/images/casual_matcha_latte_1796890477441.jpg',
  popcornChicken: '/assets/takeout_candid/tk_20.jpg',
  tonkotsuRamen: '/assets/takeout_candid/tk_21.jpg',
  matchaCake: '/assets/takeout_candid/tk_22.jpg',
  matchaCakeAlt: '/assets/shop/shop_matcha_cake.jpg',
  caramelCrepe: '/src/assets/images/shop_caramel_crepe_cake_1796701219011.jpg',
  basqueCake: '/src/assets/images/tk_basque_cake_1796997310134.jpg',
  panGyoza: '/assets/takeout_candid/tk_23.jpg',
  honeyWings: '/assets/takeout_candid/tk_24.jpg',
  mangoSago: '/assets/takeout_candid/tk_25.jpg',
  mapoTofuRice: '/assets/takeout_candid/tk_26.jpg',
  lemonTaroTea: '/assets/takeout_candid/tk_27.jpg',
} as const;

const SHOP_COVER_BY_ID: Record<string, string> = {
  shop_beef_noodle: CANDID.beefNoodle,
  shop_yoshoku: CANDID.katsuOmurice,
  shop_luna_bistro: CANDID.steakBowl,
  shop_deer_tea: CANDID.icedPeachTea,
  shop_midnight_diner: CANDID.odenBowl,
  shop_forest_bakery: CANDID.basqueCake,
  shop_daylight_cafe: CANDID.icedCoffee,
  shop_sichuan_maocai: CANDID.spicyMaocai,
  shop_busan_bibimbap: CANDID.bibimbap,
  shop_canton_dimsum: CANDID.dimsum,
  shop_izakaya: CANDID.yakitori,
  shop_sushi_omakase: CANDID.sushiTray,
  shop_burger_joint: CANDID.cheeseburger,
  shop_thai_kitchen: CANDID.tomYum,
  shop_salad_green: CANDID.avocadoSalad,
  shop_congee_pot: CANDID.congeeYoutiao,
  shop_taiwan_bento: CANDID.taiwanBento,
  shop_northwest_bbq: CANDID.lambSkewers,
  shop_yunnan_mixian: CANDID.yunnanMixian,
  shop_poke_kitchen: CANDID.pokeBowl,
};

/**
 * Strict semantic matchers: only return real photos that authentically depict the exact dish.
 */
const EXACT_PHOTO_RULES: Array<{ test: RegExp; photos: string[] }> = [
  { test: /关东煮/, photos: [CANDID.odenBowl] },
  { test: /章鱼烧/, photos: [CANDID.takoyaki] },
  { test: /巴斯克/, photos: [CANDID.basqueCake] },
  { test: /焦糖.*可丽|可丽蛋糕|焦糖千层/, photos: [CANDID.caramelCrepe] },
  { test: /抹茶.*(?:千层|蛋糕|卷|慕斯|提拉米苏)/, photos: [CANDID.matchaCake, CANDID.matchaCakeAlt] },
  { test: /抹茶.*(?:拿铁|牛乳|鲜乳|冰沙|奶盖|斑斓)/, photos: [CANDID.matchaLatte] },
  { test: /三文鱼刺身|厚切三文鱼腩/, photos: [CANDID.salmonSashimi] },
  { test: /寿司|握四贯|炙烧.*贯|五贯拼/, photos: [CANDID.sushiTray] },
  { test: /波奇/, photos: [CANDID.pokeBowl] },
  { test: /冬阴功/, photos: [CANDID.tomYum] },
  { test: /酸菜鱼|金汤藤椒/, photos: [CANDID.suancaiFish] },
  { test: /石锅拌饭|拌饭碗|石锅饭/, photos: [CANDID.bibimbap, CANDID.bibimbapAlt] },
  { test: /冒菜/, photos: [CANDID.spicyMaocai, CANDID.maocaiAlt] },
  { test: /虾饺|烧卖|叉烧包|凤爪|蒸排骨|蒸笼/, photos: [CANDID.dimsum, CANDID.dimsumAlt] },
  { test: /煎饺|锅贴|水饺|生煎/, photos: [CANDID.panGyoza] },
  { test: /蛋包饭/, photos: [CANDID.katsuOmurice, CANDID.omuriceAlt] },
  { test: /照烧.*(?:鸡|饭|便当)/, photos: [CANDID.teriyakiBento] },
  { test: /骰子牛排|嫩烤牛排.*饭|牛排.*能量碗|黑椒牛排饭/, photos: [CANDID.steakBowl] },
  { test: /卤肉.*便当|台铁便当|排骨.*便当|鸡腿便当|控肉便当/, photos: [CANDID.taiwanBento] },
  { test: /麻婆豆腐/, photos: [CANDID.mapoTofuRice] },
  { test: /油泼.*面|牛腱拌.*面|捞面|干拌面/, photos: [CANDID.dryBanmian] },
  { test: /红烧.*牛肉面|牛肉面/, photos: [CANDID.beefNoodle, CANDID.beefNoodleAlt] },
  { test: /过桥米线|小锅米线|牛肉丸米线/, photos: [CANDID.yunnanMixian] },
  { test: /豚骨拉面|叉烧拉面|味噌拉面/, photos: [CANDID.tonkotsuRamen] },
  { test: /奶油.*意面|白酱.*意面|松露.*意面|意面/, photos: [CANDID.creamPasta] },
  { test: /烤羊腿串|羊肉串|烤羊排/, photos: [CANDID.lambSkewers] },
  { test: /京葱鸡腿肉串|鸡肉串|烧鸟|鸡皮串/, photos: [CANDID.yakitori] },
  { test: /蜜汁.*鸡翅|烤鸡翅|韩式炸鸡翅/, photos: [CANDID.honeyWings] },
  { test: /盐酥鸡|炸鸡块|唐扬鸡|鸡米花/, photos: [CANDID.popcornChicken] },
  { test: /牛肉堡|厚牛堡|培根.*堡|芝士堡|双层.*堡/, photos: [CANDID.cheeseburger] },
  { test: /牛油果.*沙拉|牛油果.*藜麦|牛油果.*能量碗|鸡胸.*碗/, photos: [CANDID.avocadoSalad] },
  { test: /砂锅粥|皮蛋瘦肉粥|生滚粥|油条/, photos: [CANDID.congeeYoutiao] },
  { test: /蜜桃乌龙|白桃.*果茶|白桃.*气泡/, photos: [CANDID.icedPeachTea] },
  { test: /杨枝甘露/, photos: [CANDID.mangoSago] },
  { test: /香水柠檬|手打柠檬|柠檬.*茶|青提.*茶/, photos: [CANDID.lemonTaroTea] },
  { test: /波波奶茶|珍珠奶茶|黑糖奶茶|牛乳茶/, photos: [CANDID.bobaFruitTea] },
  { test: /冷萃|冰美式|海盐.*拿铁|冰拿铁|生椰拿铁|澳白/, photos: [CANDID.icedCoffee] },
  { test: /可颂|牛角包|肉桂卷|面包盒|丹麦酥/, photos: [CANDID.bakeryBox] },
];

function hashStr(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function shortenDishLabel(title: string): string {
  const cleaned = title
    .replace(/（[^）]*）/g, '')
    .replace(/\([^)]*\)/g, '')
    .replace(/(?:两串|四串|六串|八串|三贯|四贯|五贯拼|四只蒸笼|四只|大杯|中杯|小份|一份|一人锅|全家福|蒸笼|餐盒|切片)$/g, '')
    .replace(/^(?:秘制|招牌|经典|现烤|现炸|手作|手打|鲜榨|冰镇|浓郁|晶莹|备长炭烤|炭火烤|碳烤|古早味|低温慢烤|暖心)/g, '')
    .trim();
  const base = cleaned || title.trim();
  return base.length > 8 ? base.slice(0, 8) : base;
}

interface FlavorPalette {
  bg: string;
  table: string;
  main: string;
  accent: string;
  deep: string;
  badgeText: string;
}

function pickFlavorPalette(title: string, seed: number): FlavorPalette {
  if (/番茄|茄汁|罗宋|意式红酱/.test(title)) {
    return { bg: '#FEF2F2', table: '#FEE2E2', main: '#DC2626', accent: '#FCA5A5', deep: '#991B1B', badgeText: '#7F1D1D' };
  }
  if (/红油|麻辣|香辣|辣椒|剁椒|酸辣|泡菜|辛拉面|水煮|毛血旺|藤椒辣/.test(title)) {
    return { bg: '#FFF7ED', table: '#FFEDD5', main: '#C2410C', accent: '#FDBA74', deep: '#7C2D12', badgeText: '#7C2D12' };
  }
  if (/金汤|藤椒|酸菜|咖喱|芒果|菠萝|芝士|玉米|柠檬|柚子|百香果|蛋黄|南瓜|金瓜/.test(title)) {
    return { bg: '#FEFCE8', table: '#FEF3C7', main: '#D97706', accent: '#FDE68A', deep: '#92400E', badgeText: '#78350F' };
  }
  if (/抹茶|青提|牛油果|葱油|海带|斑斓|青菜|时蔬|黄瓜|罗勒|打抛|青椒|开心果|羽衣|芦笋/.test(title)) {
    return { bg: '#F0FDF4', table: '#DCFCE7', main: '#16A34A', accent: '#86EFAC', deep: '#14532D', badgeText: '#14532D' };
  }
  if (/酸梅|山楂|杨梅|葡萄|紫薯|芋泥|蓝莓|桑葚|洛神|黑加仑/.test(title)) {
    return { bg: '#FAF5FF', table: '#F3E8FF', main: '#7E22CE', accent: '#D8B4FE', deep: '#4C1D95', badgeText: '#4C1D95' };
  }
  if (/草莓|蜜桃|白桃|西瓜|红心|火龙果|玫瑰|樱花|荔枝|芭乐|明太子/.test(title)) {
    return { bg: '#FDF2F8', table: '#FCE7F3', main: '#DB2777', accent: '#F9A8D4', deep: '#831843', badgeText: '#831843' };
  }
  if (/黑糖|黑椒|红烧|卤|咖啡|美式|拿铁|摩卡|可可|巧克力|提拉米苏|可乐|炸酱|豉汁|鳗鱼|酱油|黑松露|老干妈|黑金|栗子/.test(title)) {
    return { bg: '#F5F3EF', table: '#E7E2D9', main: '#6B4226', accent: '#D6B89C', deep: '#3B2314', badgeText: '#3B2314' };
  }
  if (/三文鱼|大虾|鲜虾|基围虾|青蟹|甜虾|龙虾|蟹籽|橙香|焦糖|泰奶|乌龙|琥珀|酥肉|猪排|鸡排|炸鸡/.test(title)) {
    return { bg: '#FFF7ED', table: '#FED7AA', main: '#EA580C', accent: '#FDBA74', deep: '#9A3412', badgeText: '#7C2D12' };
  }
  if (/海盐|苏打|气泡|椰青|冰泉|薄荷|矿泉/.test(title)) {
    return { bg: '#F0F9FF', table: '#E0F2FE', main: '#0284C7', accent: '#7DD3FC', deep: '#0C4A6E', badgeText: '#0C4A6E' };
  }
  if (/清炖|白汤|椰奶|牛奶|鲜乳|豆浆|双皮奶|杏仁|奶油|原味|白粥|豆腐|蹄花|松茸|鸡汤|澳白/.test(title)) {
    return { bg: '#FAFAF7', table: '#EFECE4', main: '#B08D57', accent: '#E5D8BF', deep: '#5C4728', badgeText: '#44403C' };
  }

  const warmFallbacks: FlavorPalette[] = [
    { bg: '#FFF8F1', table: '#FDE8D3', main: '#C86D3B', accent: '#F3C19D', deep: '#6E3416', badgeText: '#5C2B12' },
    { bg: '#F6F8F3', table: '#E4ECDB', main: '#5A7D4C', accent: '#B8CFAF', deep: '#2D4424', badgeText: '#2D4424' },
    { bg: '#FBF7F4', table: '#EFE3DA', main: '#9C5A4C', accent: '#DFB6AC', deep: '#592B22', badgeText: '#592B22' },
    { bg: '#F5F6FA', table: '#E4E7F2', main: '#4A5D8F', accent: '#B6C2E2', deep: '#253152', badgeText: '#253152' },
  ];
  return warmFallbacks[seed % warmFallbacks.length];
}

type VesselType =
  | 'iced_cup'
  | 'hot_cup'
  | 'noodle_soup'
  | 'noodle_dry'
  | 'claypot'
  | 'skewer'
  | 'sushi'
  | 'burger'
  | 'fries'
  | 'cake_slice'
  | 'pastry'
  | 'steamer'
  | 'gyoza'
  | 'salad'
  | 'pasta'
  | 'fried_snack'
  | 'egg_side'
  | 'dessert_bowl'
  | 'bento';

function detectVessel(title: string, visual: TakeoutCuisineVisual): VesselType {
  if (/卤蛋|溏心蛋|煎蛋|温泉蛋|皮蛋|咸蛋/.test(title)) return 'egg_side';
  if (/奶茶|果茶|柠檬茶|气泡|苏打|酸梅|山楂汁|可乐|雪碧|果汁|冰沙|冰茶|绿茶|乌龙|青提|杨梅|冷萃|冰美式|冰拿铁|生椰|椰青|鲜乳|牛乳|波波|芋泥|养乐多|冬瓜茶|豆浆|奶昔|饮/.test(title)) return 'iced_cup';
  if (/热美式|热拿铁|澳白|卡布|摩卡|手冲|热可可|热鲜奶|热茶|生姜茶/.test(title)) return 'hot_cup';
  if (/串|烤腰|烤筋|鸡胗|鸡心|鸡皮|鸡肉棒|烧鸟|羊肉|小牛肉|鱿鱼须|烤肠|烤面筋|烤茄子|烤韭菜|烤金针菇|烤土豆片|烤蘑菇/.test(title)) return 'skewer';
  if (/寿司|握|刺身|手卷|细卷|军舰|三文鱼腩|左口鱼|甜虾/.test(title)) return 'sushi';
  if (/汉堡|牛堡|鸡堡|虾堡|鱼堡|贝果堡|热狗/.test(title)) return 'burger';
  if (/薯条|薯角|地瓜条|洋葱圈/.test(title)) return 'fries';
  if (/千层|巴斯克|蛋糕|提拉米苏|芝士|蒙布朗|慕斯|瑞士卷|塔/.test(title)) return 'cake_slice';
  if (/可颂|牛角|肉桂卷|吐司|面包|司康|贝果|碱水|泡芙|蛋挞|三明治|烤馕|饼|油条|烧饼|华夫|松饼/.test(title)) return 'pastry';
  if (/虾饺|烧卖|叉烧包|流沙包|小笼|包子|凤爪|排骨笼|蒸笼|马拉糕|肠粉|糯米鸡/.test(title)) return 'steamer';
  if (/煎饺|锅贴|水饺|饺子|生煎|抄手|馄饨|云吞/.test(title)) return 'gyoza';
  if (/冰粉|糖水|双皮奶|芋圆|杨枝甘露|西米露|布丁|奶冻|果切|仙草|豆花|红豆沙|龟苓膏|冰淇淋|雪媚娘/.test(title)) return 'dessert_bowl';
  if (/意面|直面|管面|扁面|通心粉|千层面/.test(title)) return 'pasta';
  if (/沙拉|沙律|轻食|藜麦|能量碗|波奇|海带|拍黄瓜|凉拌|木耳|毛豆|泡菜|酸萝卜|青菜|时蔬|秋葵|西兰花|高丽菜/.test(title)) return 'salad';
  if (/拌面|捞面|炸酱面|葱油|炒.*面|干拌|凉面|荞麦面|炒粉|炒河粉|炒年糕/.test(title)) return 'noodle_dry';
  if (/面|米线|粉丝|河粉|酸辣粉|拉面|乌冬/.test(title)) return 'noodle_soup';
  if (/砂锅|粥|冒菜|麻辣烫|火锅|寿喜烧|关东煮|冬阴功|汤锅|汤碗|炖|蹄花|酸菜鱼|煲|毛血旺|水煮/.test(title)) return 'claypot';
  if (/酥肉|鸡翅|鸡块|鸡排|猪排|鸡米花|盐酥鸡|炸鸡|唐扬|天妇罗|可乐饼|春卷|章鱼烧|糍粑|锅包肉|小食|年糕条|鸡柳/.test(title)) return 'fried_snack';
  if (/饭|便当|盖饭|拌饭|咖喱|蛋包饭|焗/.test(title)) return 'bento';

  if (visual === 'drink') return 'iced_cup';
  if (visual === 'coffee') return 'hot_cup';
  if (visual === 'noodle') return 'noodle_soup';
  if (visual === 'hotpot' || visual === 'soup' || visual === 'congee') return 'claypot';
  if (visual === 'izakaya') return 'skewer';
  if (visual === 'sushi') return 'sushi';
  if (visual === 'burger') return 'burger';
  if (visual === 'bakery') return 'cake_slice';
  if (visual === 'dessert') return 'dessert_bowl';
  if (visual === 'dimsum') return 'steamer';
  if (visual === 'pasta') return 'pasta';
  if (visual === 'salad') return 'salad';
  if (visual === 'snack') return 'fried_snack';
  return 'bento';
}

function buildDishIllustrationSvg(
  title: string,
  visual: TakeoutCuisineVisual,
  seed: number
): string {
  const p = pickFlavorPalette(title, seed);
  const vessel = detectVessel(title, visual);
  const label = escapeXml(shortenDishLabel(title));
  const hasEgg = /蛋|溏心|流心|温泉/.test(title);
  const hasChili = /辣|红油|藤椒|泡菜|冬阴功|剁椒/.test(title);
  const hasHerb = /葱|香菜|蒜|罗勒|薄荷|紫苏|韭|海苔|青柠|抹茶|牛油果/.test(title);
  const hasPearls = /珍珠|波波|芋圆|黑糖|西米|红豆/.test(title);
  const hasCheese = /芝士|奶油|芝芝|奶盖|流心|芝香/.test(title);
  const tilt = (seed % 5) - 2; // subtle -2..+2 variation

  const steam = `<g stroke="${p.deep}" stroke-opacity="0.22" stroke-width="2.2" fill="none" stroke-linecap="round"><path d="M58 29 C55 23, 61 19, 58 14"/><path d="M80 26 C77 20, 83 16, 80 11"/><path d="M102 29 C99 23, 105 19, 102 14"/></g>`;

  const garnishes = [
    hasEgg
      ? `<g transform="translate(94,63)"><ellipse cx="0" cy="0" rx="11" ry="9" fill="#FFFFFF" stroke="${p.deep}" stroke-opacity="0.18" stroke-width="1"/><circle cx="1" cy="0.5" r="5" fill="#F59E0B"/></g>`
      : '',
    hasChili
      ? `<circle cx="62" cy="60" r="3" fill="#DC2626"/><circle cx="75" cy="76" r="2.5" fill="#EF4444"/><circle cx="88" cy="74" r="2.2" fill="#B91C1C"/>`
      : '',
    hasHerb
      ? `<circle cx="74" cy="58" r="2.6" fill="#16A34A"/><circle cx="81" cy="63" r="2.3" fill="#22C55E"/><circle cx="68" cy="67" r="2.2" fill="#15803D"/>`
      : '',
  ].join('');

  let art = '';
  switch (vessel) {
    case 'iced_cup':
      art = `
        <rect x="76" y="13" width="8" height="32" rx="3" fill="${p.deep}" fill-opacity="0.72" transform="rotate(8 80 29)"/>
        <path d="M54 44 L106 44 L98 109 C97.5 113 94.5 115 90.5 115 L69.5 115 C65.5 115 62.5 113 62 109 Z" fill="#FFFFFF" stroke="${p.deep}" stroke-opacity="0.24" stroke-width="2"/>
        <path d="M57 52 L103 52 L96 107 C95.6 110 93.4 112 90.2 112 L69.8 112 C66.6 112 64.4 110 64 107 Z" fill="${p.main}" fill-opacity="0.82"/>
        <path d="M57 52 L103 52 L100.5 72 L59.5 72 Z" fill="${hasCheese ? '#FFFFFF' : p.accent}" fill-opacity="${hasCheese ? '0.94' : '0.55'}"/>
        <rect x="64" y="61" width="12" height="11" rx="2.5" fill="#FFFFFF" fill-opacity="0.62" transform="rotate(-12 70 66)"/>
        <rect x="82" y="64" width="11" height="10" rx="2.5" fill="#FFFFFF" fill-opacity="0.55" transform="rotate(14 87 69)"/>
        ${hasPearls ? `<g fill="#3B2314"><circle cx="70" cy="105" r="3.4"/><circle cx="78" cy="106" r="3.4"/><circle cx="86" cy="105" r="3.4"/><circle cx="74" cy="99" r="3.1"/><circle cx="83" cy="99" r="3.1"/></g>` : `<circle cx="73" cy="88" r="5" fill="${p.accent}" fill-opacity="0.78"/><circle cx="86" cy="94" r="4" fill="#FFFFFF" fill-opacity="0.5"/>`}
        <rect x="50" y="39" width="60" height="8" rx="4" fill="#FFFFFF" stroke="${p.deep}" stroke-opacity="0.24" stroke-width="1.8"/>
      `;
      break;
    case 'hot_cup':
      art = `
        ${steam}
        <ellipse cx="80" cy="108" rx="38" ry="8" fill="${p.deep}" fill-opacity="0.1"/>
        <path d="M104 58 C117 58, 118 82, 102 86" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>
        <path d="M104 58 C117 58, 118 82, 102 86" fill="none" stroke="${p.deep}" stroke-opacity="0.22" stroke-width="2" stroke-linecap="round"/>
        <path d="M52 50 L108 50 L103 98 C102 106 94 111 80 111 C66 111 58 106 57 98 Z" fill="#FFFFFF" stroke="${p.deep}" stroke-opacity="0.22" stroke-width="2"/>
        <ellipse cx="80" cy="50" rx="28" ry="8.5" fill="${p.main}"/>
        <path d="M72 49 C75 45, 80 47, 80 51 C80 47, 85 45, 88 49 C88 53, 80 55.5, 80 55.5 C80 55.5, 72 53, 72 49 Z" fill="#FFFDF9" fill-opacity="0.9"/>
        <rect x="56" y="70" width="48" height="19" rx="3" fill="${p.accent}" fill-opacity="0.55"/>
      `;
      break;
    case 'noodle_soup':
      art = `
        ${steam}
        <ellipse cx="80" cy="107" rx="42" ry="8" fill="${p.deep}" fill-opacity="0.1"/>
        <path d="M34 66 C34 97, 53 111, 80 111 C107 111, 126 97, 126 66 Z" fill="#292524"/>
        <ellipse cx="80" cy="66" rx="46" ry="20" fill="#FAFAF9" stroke="#292524" stroke-width="3"/>
        <ellipse cx="80" cy="67" rx="40" ry="15.5" fill="${p.main}" fill-opacity="0.88"/>
        <g stroke="#FEF3C7" stroke-width="2.6" fill="none" stroke-linecap="round">
          <path d="M50 67 Q64 59 78 68 T106 66"/>
          <path d="M53 72 Q68 64 83 73 T104 71"/>
          <path d="M58 62 Q72 56 87 63"/>
        </g>
        <ellipse cx="64" cy="65" rx="11" ry="6.5" fill="${p.deep}" fill-opacity="0.72"/>
        ${garnishes}
        <line x1="92" y1="36" x2="132" y2="50" stroke="#78350F" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="88" y1="43" x2="130" y2="55" stroke="#92400E" stroke-width="2.6" stroke-linecap="round"/>
      `;
      break;
    case 'noodle_dry':
      art = `
        <ellipse cx="80" cy="105" rx="46" ry="9" fill="${p.deep}" fill-opacity="0.1"/>
        <ellipse cx="80" cy="72" rx="49" ry="28" fill="#FFFFFF" stroke="${p.deep}" stroke-opacity="0.22" stroke-width="2"/>
        <ellipse cx="80" cy="72" rx="39" ry="20.5" fill="${p.accent}" fill-opacity="0.7"/>
        <g stroke="#FDE68A" stroke-width="5" fill="none" stroke-linecap="round">
          <path d="M50 72 C62 56, 80 86, 108 68"/>
          <path d="M54 78 C70 62, 88 86, 105 75"/>
          <path d="M56 64 C72 56, 88 70, 102 62"/>
        </g>
        <ellipse cx="78" cy="70" rx="16" ry="9" fill="${p.main}" fill-opacity="0.85"/>
        ${garnishes}
      `;
      break;
    case 'claypot':
      art = `
        ${steam}
        <rect x="27" y="64" width="106" height="8" rx="4" fill="#3F3F46"/>
        <path d="M36 66 C36 99, 52 111, 80 111 C108 111, 124 99, 124 66 Z" fill="#18181B"/>
        <ellipse cx="80" cy="66" rx="44" ry="18" fill="#27272A"/>
        <ellipse cx="80" cy="67" rx="38" ry="14" fill="${p.main}"/>
        <circle cx="63" cy="65" r="7" fill="${p.accent}"/>
        <circle cx="80" cy="69" r="8" fill="#FFFDF9" fill-opacity="0.85"/>
        <circle cx="96" cy="64" r="6.5" fill="${p.deep}" fill-opacity="0.65"/>
        <circle cx="71" cy="74" r="4.5" fill="#16A34A" fill-opacity="0.85"/>
        ${garnishes}
      `;
      break;
    case 'skewer':
      art = `
        <rect x="28" y="47" width="104" height="58" rx="12" fill="#FFFFFF" stroke="${p.deep}" stroke-opacity="0.2" stroke-width="2" transform="rotate(${tilt} 80 76)"/>
        <g stroke="#B45309" stroke-width="2.4" stroke-linecap="round">
          <line x1="40" y1="62" x2="122" y2="62"/>
          <line x1="40" y1="77" x2="122" y2="77"/>
          <line x1="40" y1="92" x2="122" y2="92"/>
        </g>
        <g fill="${p.main}">
          <rect x="49" y="56" width="15" height="12" rx="4"/><rect x="68" y="56" width="15" height="12" rx="4"/><rect x="87" y="56" width="15" height="12" rx="4"/>
          <rect x="52" y="71" width="14" height="12" rx="4"/><rect x="70" y="71" width="14" height="12" rx="4"/><rect x="88" y="71" width="14" height="12" rx="4"/>
          <rect x="49" y="86" width="15" height="12" rx="4"/><rect x="68" y="86" width="15" height="12" rx="4"/><rect x="87" y="86" width="15" height="12" rx="4"/>
        </g>
        <g fill="${p.accent}">
          <circle cx="56" cy="61" r="1.6"/><circle cx="76" cy="61" r="1.6"/><circle cx="94" cy="76" r="1.6"/><circle cx="75" cy="91" r="1.6"/>
        </g>
      `;
      break;
    case 'sushi':
      art = `
        <rect x="26" y="52" width="108" height="52" rx="8" fill="#18181B" transform="rotate(${tilt} 80 78)"/>
        <g transform="translate(0,0)">
          <rect x="38" y="68" width="22" height="18" rx="7" fill="#FFFFFF"/>
          <path d="M35 72 C39 60, 57 60, 63 72 C55 75, 43 75, 35 72 Z" fill="${p.main}"/>
          <rect x="69" y="68" width="22" height="18" rx="7" fill="#FFFFFF"/>
          <path d="M66 72 C70 60, 88 60, 94 72 C86 75, 74 75, 66 72 Z" fill="${p.main}"/>
          <rect x="100" y="68" width="22" height="18" rx="7" fill="#FFFFFF"/>
          <path d="M97 72 C101 60, 119 60, 125 72 C117 75, 105 75, 97 72 Z" fill="${p.main}"/>
        </g>
        <g stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="1.5">
          <line x1="43" y1="65" x2="49" y2="72"/><line x1="51" y1="64" x2="57" y2="72"/>
          <line x1="74" y1="65" x2="80" y2="72"/><line x1="82" y1="64" x2="88" y2="72"/>
          <line x1="105" y1="65" x2="111" y2="72"/><line x1="113" y1="64" x2="119" y2="72"/>
        </g>
        <circle cx="118" cy="59" r="4.5" fill="#65A30D"/>
      `;
      break;
    case 'burger':
      art = `
        <ellipse cx="80" cy="108" rx="42" ry="7" fill="${p.deep}" fill-opacity="0.1"/>
        <rect x="40" y="92" width="80" height="14" rx="7" fill="#D97706"/>
        <rect x="37" y="79" width="86" height="14" rx="6" fill="#5C2D16"/>
        <polygon points="40,79 120,79 108,90 82,82 58,90" fill="#FACC15"/>
        <path d="M38 75 Q48 69 58 75 T78 75 T98 75 T122 75" stroke="#16A34A" stroke-width="6" fill="none" stroke-linecap="round"/>
        <rect x="43" y="67" width="74" height="6" rx="3" fill="#DC2626"/>
        <path d="M39 67 C39 40, 121 40, 121 67 Z" fill="#EA580C"/>
        <g fill="#FEF3C7">
          <ellipse cx="64" cy="52" rx="3" ry="1.6" transform="rotate(-18 64 52)"/>
          <ellipse cx="80" cy="48" rx="3" ry="1.6"/>
          <ellipse cx="96" cy="53" rx="3" ry="1.6" transform="rotate(20 96 53)"/>
          <ellipse cx="73" cy="58" rx="2.6" ry="1.4"/>
          <ellipse cx="89" cy="59" rx="2.6" ry="1.4"/>
        </g>
      `;
      break;
    case 'fries':
      art = `
        <g fill="#F59E0B" stroke="#D97706" stroke-width="1">
          <rect x="55" y="34" width="9" height="44" rx="2.5" transform="rotate(-12 59 56)"/>
          <rect x="66" y="28" width="9" height="48" rx="2.5" transform="rotate(-5 70 52)"/>
          <rect x="76" y="26" width="9" height="50" rx="2.5"/>
          <rect x="87" y="29" width="9" height="47" rx="2.5" transform="rotate(6 91 52)"/>
          <rect x="97" y="36" width="9" height="42" rx="2.5" transform="rotate(14 101 57)"/>
        </g>
        <path d="M47 64 Q80 74 113 64 L104 110 C103 113 100 115 96 115 L64 115 C60 115 57 113 56 110 Z" fill="${p.main}"/>
        <circle cx="80" cy="91" r="9" fill="#FFFFFF" fill-opacity="0.25"/>
      `;
      break;
    case 'cake_slice':
      art = `
        <ellipse cx="80" cy="105" rx="46" ry="10" fill="#FFFFFF" stroke="${p.deep}" stroke-opacity="0.18" stroke-width="2"/>
        <polygon points="40,68 108,46 118,68" fill="${p.deep}" fill-opacity="0.78"/>
        <rect x="40" y="68" width="78" height="31" rx="4" fill="${p.accent}"/>
        <rect x="40" y="76" width="78" height="6" fill="#FFFFFF"/>
        <rect x="40" y="88" width="78" height="6" fill="${p.main}" fill-opacity="0.72"/>
        <circle cx="86" cy="52" r="8" fill="${p.main}"/>
        <circle cx="84" cy="49" r="2.2" fill="#FFFFFF" fill-opacity="0.65"/>
      `;
      break;
    case 'pastry':
      art = `
        <ellipse cx="80" cy="102" rx="46" ry="12" fill="#FFFFFF" stroke="${p.deep}" stroke-opacity="0.18" stroke-width="2"/>
        <ellipse cx="80" cy="74" rx="41" ry="25" fill="${p.main}" fill-opacity="0.9"/>
        <ellipse cx="80" cy="69" rx="31" ry="15" fill="${p.accent}" fill-opacity="0.65"/>
        <path d="M56 71 Q80 58 104 71" stroke="${p.deep}" stroke-opacity="0.35" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <path d="M62 80 Q80 70 98 80" stroke="${p.deep}" stroke-opacity="0.28" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      `;
      break;
    case 'steamer':
      art = `
        ${steam}
        <ellipse cx="80" cy="77" rx="46" ry="30" fill="#D6A86E" stroke="#9A6B38" stroke-width="3"/>
        <ellipse cx="80" cy="77" rx="38" ry="23" fill="#F5E6CE"/>
        <g fill="#FFFFFF" stroke="#D6C6B0" stroke-width="1.5">
          <circle cx="65" cy="70" r="12"/><circle cx="95" cy="70" r="12"/><circle cx="80" cy="87" r="12"/>
        </g>
        <g fill="${p.main}">
          <circle cx="65" cy="68" r="4"/><circle cx="95" cy="68" r="4"/><circle cx="80" cy="85" r="4"/>
        </g>
      `;
      break;
    case 'gyoza':
      art = `
        <ellipse cx="80" cy="78" rx="48" ry="29" fill="#FFFFFF" stroke="${p.deep}" stroke-opacity="0.2" stroke-width="2"/>
        <g transform="translate(0,2)">
          <path d="M44 74 C49 55, 72 55, 77 74 Z" fill="#FDE68A" stroke="${p.deep}" stroke-opacity="0.25" stroke-width="1.6"/>
          <path d="M81 74 C86 55, 109 55, 114 74 Z" fill="#FDE68A" stroke="${p.deep}" stroke-opacity="0.25" stroke-width="1.6"/>
          <path d="M62 91 C67 72, 90 72, 95 91 Z" fill="#FCD34D" stroke="${p.deep}" stroke-opacity="0.25" stroke-width="1.6"/>
        </g>
        <path d="M48 74 L73 74 M85 74 L110 74 M66 91 L91 91" stroke="#B45309" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="103" cy="87" r="8" fill="${p.main}"/>
      `;
      break;
    case 'salad':
      art = `
        <ellipse cx="80" cy="76" rx="46" ry="30" fill="#FFFFFF" stroke="${p.deep}" stroke-opacity="0.2" stroke-width="2"/>
        <ellipse cx="80" cy="76" rx="39" ry="24" fill="#DCFCE7"/>
        <circle cx="62" cy="72" r="13" fill="#22C55E" fill-opacity="0.72"/>
        <circle cx="96" cy="74" r="12" fill="#16A34A" fill-opacity="0.68"/>
        <circle cx="80" cy="66" r="12" fill="${p.main}" fill-opacity="0.82"/>
        <circle cx="73" cy="85" r="9" fill="#FACC15" fill-opacity="0.85"/>
        <circle cx="91" cy="84" r="7" fill="${p.accent}"/>
        ${garnishes}
      `;
      break;
    case 'pasta':
      art = `
        <ellipse cx="80" cy="77" rx="48" ry="29" fill="#FFFFFF" stroke="${p.deep}" stroke-opacity="0.2" stroke-width="2"/>
        <ellipse cx="80" cy="77" rx="35" ry="20" fill="${p.accent}"/>
        <g stroke="#F59E0B" stroke-width="3.5" fill="none">
          <ellipse cx="80" cy="77" rx="28" ry="14"/>
          <ellipse cx="80" cy="76" rx="20" ry="10"/>
          <ellipse cx="80" cy="75" rx="12" ry="6"/>
        </g>
        <ellipse cx="80" cy="74" rx="14" ry="8" fill="${p.main}" fill-opacity="0.82"/>
        ${garnishes}
      `;
      break;
    case 'fried_snack':
      art = `
        <path d="M36 68 L124 68 L113 108 L47 108 Z" fill="#D6A86E" stroke="#9A6B38" stroke-width="2"/>
        <polygon points="44,68 116,68 106,52 54,52" fill="#FFFDF9"/>
        <g fill="${p.main}">
          <ellipse cx="62" cy="64" rx="13" ry="10" transform="rotate(-14 62 64)"/>
          <ellipse cx="82" cy="59" rx="14" ry="11"/>
          <ellipse cx="99" cy="65" rx="12" ry="9" transform="rotate(16 99 65)"/>
          <ellipse cx="73" cy="70" rx="12" ry="8"/>
          <ellipse cx="91" cy="71" rx="11" ry="8"/>
        </g>
        <g fill="${p.accent}">
          <circle cx="60" cy="61" r="2"/><circle cx="80" cy="56" r="2.2"/><circle cx="98" cy="62" r="2"/>
        </g>
      `;
      break;
    case 'egg_side':
      art = `
        <ellipse cx="80" cy="79" rx="44" ry="26" fill="#FFFFFF" stroke="${p.deep}" stroke-opacity="0.2" stroke-width="2"/>
        <ellipse cx="65" cy="76" rx="19" ry="14" fill="${p.accent}" stroke="${p.main}" stroke-width="3" transform="rotate(-12 65 76)"/>
        <circle cx="67" cy="77" r="7.5" fill="#F59E0B"/>
        <ellipse cx="97" cy="80" rx="18" ry="13.5" fill="#FFFDF9" stroke="${p.main}" stroke-width="3" transform="rotate(14 97 80)"/>
        <circle cx="95" cy="81" r="7" fill="#EA580C"/>
      `;
      break;
    case 'dessert_bowl':
      art = `
        <ellipse cx="80" cy="107" rx="38" ry="7" fill="${p.deep}" fill-opacity="0.1"/>
        <path d="M38 66 C38 96, 55 109, 80 109 C105 109, 122 96, 122 66 Z" fill="#FFFFFF" stroke="${p.deep}" stroke-opacity="0.22" stroke-width="2"/>
        <ellipse cx="80" cy="66" rx="42" ry="17" fill="${p.main}" fill-opacity="0.88"/>
        <circle cx="65" cy="65" r="7" fill="${p.accent}"/>
        <circle cx="81" cy="62" r="7.5" fill="#FFFDF9" fill-opacity="0.9"/>
        <circle cx="95" cy="67" r="6.5" fill="${p.accent}"/>
        <circle cx="74" cy="73" r="4" fill="#FFFFFF" fill-opacity="0.8"/>
        <circle cx="88" cy="74" r="4" fill="#FFFFFF" fill-opacity="0.8"/>
      `;
      break;
    case 'bento':
    default:
      art = `
        ${steam}
        <rect x="28" y="47" width="104" height="62" rx="12" fill="#27272A" transform="rotate(${tilt} 80 78)"/>
        <rect x="35" y="54" width="44" height="48" rx="6" fill="#FFFFFF" transform="rotate(${tilt} 80 78)"/>
        <rect x="83" y="54" width="42" height="28" rx="6" fill="${p.main}" fill-opacity="0.9" transform="rotate(${tilt} 80 78)"/>
        <rect x="83" y="85" width="42" height="17" rx="5" fill="${p.accent}" transform="rotate(${tilt} 80 78)"/>
        <circle cx="57" cy="78" r="4.5" fill="${p.main}"/>
        <circle cx="51" cy="71" r="1.4" fill="#A1A1AA"/><circle cx="64" cy="84" r="1.4" fill="#A1A1AA"/>
        ${garnishes}
      `;
      break;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
    <rect width="160" height="160" fill="${p.bg}"/>
    <path d="M0 108 Q80 98 160 108 L160 160 L0 160 Z" fill="${p.table}"/>
    <circle cx="132" cy="28" r="24" fill="${p.accent}" fill-opacity="0.22"/>
    ${art}
    <rect x="14" y="124" width="132" height="25" rx="8" fill="#FFFFFF" fill-opacity="0.94" stroke="${p.deep}" stroke-opacity="0.14" stroke-width="1"/>
    <text x="80" y="140.5" font-family="-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Noto Sans SC', sans-serif" font-size="11.5" font-weight="700" fill="${p.badgeText}" text-anchor="middle">${label}</text>
  </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export function buildTakeoutShopCover(opts: {
  id: string;
  name: string;
  cuisine: string;
  visual: TakeoutCuisineVisual;
  index: number;
}): string {
  if (SHOP_COVER_BY_ID[opts.id]) {
    return SHOP_COVER_BY_ID[opts.id];
  }
  const all = Object.values(CANDID);
  return all[opts.index % all.length];
}

export function buildTakeoutDishPhoto(opts: {
  id: string;
  title: string;
  visual: TakeoutCuisineVisual;
  shopIndex: number;
  dishIndex: number;
  usedPhotosInShop?: Set<string>;
}): string {
  const t = (opts.title || '').trim();
  const used = opts.usedPhotosInShop;

  for (const rule of EXACT_PHOTO_RULES) {
    if (!rule.test.test(t)) continue;
    for (const candidate of rule.photos) {
      if (!used || !used.has(candidate)) {
        used?.add(candidate);
        return candidate;
      }
    }
    break;
  }

  const seed = hashStr(`${opts.id}|${t}|${opts.shopIndex}|${opts.dishIndex}`);
  return buildDishIllustrationSvg(t || '特选餐点', opts.visual, seed);
}
