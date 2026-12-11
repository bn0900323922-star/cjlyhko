import { ShopAddress, WeatherSnapshot } from '../types';
import { EXPANDED_SHOP_PRODUCTS } from './shopCatalogExpanded';

export type ShopCategory =
  | '生鲜食材'
  | '日用必需'
  | '生活杂物'
  | '烟酒饮品'
  | '小家电'
  | '网络游戏'
  | '游戏公仔'
  | '家具家居'
  | '美妆服饰'
  | '数码轻奢';

export type ProductShape =
  | 'watch'
  | 'bag'
  | 'perfume'
  | 'ring'
  | 'cigarette'
  | 'beer'
  | 'wine'
  | 'coffee'
  | 'tissue'
  | 'umbrella'
  | 'bottle'
  | 'lipstick'
  | 'cream'
  | 'headphone'
  | 'camera'
  | 'lamp'
  | 'snack'
  | 'bento'
  | 'jacket'
  | 'shoe'
  | 'mug'
  | 'pillow';

export interface ShopProduct {
  id: string;
  name: string;
  category: ShopCategory;
  shopName: string;
  price: number;
  soldCount: number;
  description: string;
  shape: ProductShape;
  imageUrl: string;
  accentColor: string;
  bgTint: string;
  tagLabel?: string;
  featured?: boolean;
  hot?: boolean;
}

export const SHOP_CATEGORIES: Array<'全部' | ShopCategory> = [
  '全部',
  '生鲜食材',
  '日用必需',
  '生活杂物',
  '烟酒饮品',
  '小家电',
  '网络游戏',
  '游戏公仔',
  '家具家居',
  '美妆服饰',
  '数码轻奢',
];

interface RawProductSeed {
  name: string;
  category: ShopCategory;
  shopName: string;
  price: number;
  soldCount: number;
  description: string;
  shape: ProductShape;
  imageUrl: string;
  accentColor: string;
  bgTint: string;
  tagLabel?: string;
  featured?: boolean;
  hot?: boolean;
}

const PHOTO_PRODUCTS: RawProductSeed[] = [
  // 生鲜食材（仅生鲜原料与未加工密封食品，无熟食）
  {
    name: '冷链鲜采红富士苹果与新鲜草莓原料组 380g',
    category: '生鲜食材',
    shopName: '鲜果小站',
    price: 18.0,
    soldCount: 3180,
    description: '当季冷链直采未加工鲜红富士与甜草莓原料，适合榨汁、自制水果茶或洗净鲜食。',
    shape: 'snack',
    imageUrl: '/assets/shop/shop_fruit_cup.jpg',
    accentColor: '#dc2626',
    bgTint: '#fff1f2',
    tagLabel: '生鲜果料',
    featured: true,
    hot: true,
  },
  {
    name: '无糖冰爽薄荷糖铁盒（密封原盒 45g）',
    category: '生鲜食材',
    shopName: '24h 便利店',
    price: 12.5,
    soldCount: 6420,
    description: '清凉双重薄荷脑密封铁盒原装，扁巧便携放口袋随时取用提神。',
    shape: 'snack',
    imageUrl: '/assets/shop/shop_mint_metal_case.jpg',
    accentColor: '#0f766e',
    bgTint: '#ccfbf1',
    tagLabel: '密封薄荷糖',
  },

  // 日用必需
  {
    name: '云感加厚原生木浆抽纸 6包',
    category: '日用必需',
    shopName: '生活家严选',
    price: 22.9,
    soldCount: 8920,
    description: '四层柔韧不掉屑，沾水擦脸也不容易破的家庭常备款。',
    shape: 'tissue',
    imageUrl: '/assets/shop/shop_cotton_tissues.jpg',
    accentColor: '#0369a1',
    bgTint: '#e0f2fe',
    tagLabel: '家庭日用',
  },
  {
    name: '长绒纯棉厚实干发毛巾',
    category: '日用必需',
    shopName: '生活家严选',
    price: 36.0,
    soldCount: 3190,
    description: '新疆长绒棉密实圈绒，吸水性强且久洗依然蓬松柔软。',
    shape: 'tissue',
    imageUrl: '/assets/shop/shop_cotton_towel.jpg',
    accentColor: '#52525b',
    bgTint: '#f4f4f5',
    tagLabel: '居家棉织',
  },
  {
    name: '居家日常护理与香氛补充套组',
    category: '日用必需',
    shopName: '生活家严选',
    price: 58.0,
    soldCount: 2420,
    description: '洗衣留香凝珠加柔顺护理喷雾，雨天晾衣也不带潮味。',
    shape: 'tissue',
    imageUrl: '/src/assets/images/shop_photo_lifestyle_1796444924039.jpg',
    accentColor: '#0f766e',
    bgTint: '#f0fdfa',
    tagLabel: '居家清洁',
  },
  {
    name: '手工斑点粗陶线香插槽摆件',
    category: '日用必需',
    shopName: '澄澈护理社',
    price: 48.0,
    soldCount: 3810,
    description: '天然粗陶手工拉坯烧制，自带接灰弧槽，点一支沉香或雪松让房间瞬间安静下来。',
    shape: 'cream',
    imageUrl: '/assets/shop_extra/item_01.jpg',
    accentColor: '#78716c',
    bgTint: '#f5f5f4',
    tagLabel: '手作香插',
  },

  // 生活杂物（加入文具社 & 露营馆）
  {
    name: '黄铜复古钢笔方格手账套装',
    category: '生活杂物',
    shopName: '墨迹手账文具社',
    price: 78.0,
    soldCount: 3140,
    description: '礼盒含亚麻布精装手账本、复古黄铜钢笔、和纸拼贴胶带与实木印章。',
    shape: 'bento',
    imageUrl: '/src/assets/images/shop_stationery_set_1796897869709.jpg',
    accentColor: '#78350f',
    bgTint: '#fef3c7',
    tagLabel: '手账礼盒',
    featured: true,
    hot: true,
  },
  {
    name: '奶油亚麻锁扣精装日记手账',
    category: '生活杂物',
    shopName: '墨迹手账文具社',
    price: 45.0,
    soldCount: 2390,
    description: '水洗亚麻布面加黄铜磁扣，装满每日碎片与便签。',
    shape: 'bento',
    imageUrl: '/src/assets/images/icon_ins_cream_diary_1796634932314.jpg',
    accentColor: '#92400e',
    bgTint: '#fffbeb',
    tagLabel: '锁扣手账',
  },
  {
    name: '山野黄铜暖光露营氛围提灯',
    category: '生活杂物',
    shopName: '山野露营生活馆',
    price: 138.0,
    soldCount: 2890,
    description: 'IPX4户外防泼水，无极旋钮调节暖光色温，停电桌面氛围或夜间露营都能拎走。',
    shape: 'lamp',
    imageUrl: '/src/assets/images/shop_camping_lantern_1796897869963.jpg',
    accentColor: '#15803d',
    bgTint: '#dcfce7',
    tagLabel: '户外露营',
    featured: true,
    hot: true,
  },
  {
    name: '橄榄绿帆布便携折叠露营椅',
    category: '生活杂物',
    shopName: '山野露营生活馆',
    price: 129.0,
    soldCount: 2410,
    description: '加厚抗撕裂帆布配扶手网袋杯架，一秒折叠拎走，郊游草坪或天台吹风都很稳当。',
    shape: 'pillow',
    imageUrl: '/assets/shop_extra/item_02.jpg',
    accentColor: '#3f6212',
    bgTint: '#ecfccb',
    tagLabel: '户外折椅',
  },
  {
    name: '手工编织海草藤编居家收纳篮',
    category: '生活杂物',
    shopName: '山野露营生活馆',
    price: 68.0,
    soldCount: 1980,
    description: '天然海草密实手编双耳圆篮，随手放进针织毛毯、杂志或玩偶立刻整洁温馨。',
    shape: 'bag',
    imageUrl: '/assets/shop_extra/item_06.jpg',
    accentColor: '#92400e',
    bgTint: '#fef3c7',
    tagLabel: '藤编收纳',
  },
  {
    name: '晴雨两用加固折叠黑伞',
    category: '生活杂物',
    shopName: '日常杂货铺',
    price: 42.0,
    soldCount: 4120,
    description: '轻量碳素八骨抗风折伞，哑光黑胶防晒兼大雨挡水，塞包里不占地方。',
    shape: 'umbrella',
    imageUrl: '/assets/shop/shop_folding_umbrella.jpg',
    accentColor: '#334155',
    bgTint: '#e2e8f0',
    tagLabel: '雨天必备',
    featured: true,
  },
  {
    name: '透明抗风长柄自动雨伞',
    category: '生活杂物',
    shopName: '日常杂货铺',
    price: 39.0,
    soldCount: 3540,
    description: '高透伞面搭配弧形弯柄，雨夜走在路灯下不遮视线，一甩即干。',
    shape: 'umbrella',
    imageUrl: '/src/assets/images/shop_clear_long_umbrella_1796701217484.jpg',
    accentColor: '#475569',
    bgTint: '#f1f5f9',
    tagLabel: '高透长伞',
    hot: true,
  },
  {
    name: '手钩青苔绿青蛙抽绳耳机小袋',
    category: '生活杂物',
    shopName: '日常杂货铺',
    price: 29.0,
    soldCount: 2890,
    description: '软绵绵毛线手工钩织的大眼小青蛙，装蓝牙耳机、零钱或润唇膏刚刚好。',
    shape: 'bag',
    imageUrl: '/assets/shop_extra/item_09.jpg',
    accentColor: '#3f6212',
    bgTint: '#f7fee7',
    tagLabel: '手作钩织',
  },
  {
    name: '304不锈钢磨砂保温随行杯',
    category: '生活杂物',
    shopName: '日常杂货铺',
    price: 68.0,
    soldCount: 3890,
    description: '哑光磨砂瓶身防漏硅胶圈，装热水或冰美式都能稳稳保温12小时。',
    shape: 'bottle',
    imageUrl: '/assets/shop/shop_thermos_tumbler.jpg',
    accentColor: '#1d4ed8',
    bgTint: '#dbeafe',
    tagLabel: '提醒喝水',
    featured: true,
  },
  {
    name: '亚麻便携筷勺餐具与棉布袋',
    category: '生活杂物',
    shopName: '日常杂货铺',
    price: 32.0,
    soldCount: 3740,
    description: '水洗亚麻拉链餐具收纳袋加厚保温拎袋，点外卖自带餐具既干净又环保。',
    shape: 'bag',
    imageUrl: '/src/assets/images/casual_cutlery_pouch_1796890477360.jpg',
    accentColor: '#78350f',
    bgTint: '#fef3c7',
    tagLabel: '餐具收纳',
  },
  {
    name: '胡桃木复古翻页桌面万年历',
    category: '生活杂物',
    shopName: '旧街文具室',
    price: 56.0,
    soldCount: 2540,
    description: '黑胡桃实木底座搭配哑光翻页日期牌，每天亲手翻过一页很有生活仪式感。',
    shape: 'bento',
    imageUrl: '/assets/shop_extra/item_03.jpg',
    accentColor: '#78350f',
    bgTint: '#fffbeb',
    tagLabel: '木质日历',
  },

  // 烟酒饮品
  {
    name: '耶加雪菲低温冷萃浓缩基液瓶 500ml',
    category: '烟酒饮品',
    shopName: '气泡微醺铺',
    price: 42.0,
    soldCount: 3910,
    description: '密封瓶装12小时冷萃咖啡浓缩液，0糖0脂买回家自行兑冰水或牛奶冲调。',
    shape: 'coffee',
    imageUrl: '/assets/shop/shop_coldbrew_coffee.jpg',
    accentColor: '#451a03',
    bgTint: '#fef3c7',
    tagLabel: '冷萃基液',
    featured: true,
  },
  {
    name: '乌龙白桃零糖气泡水 6罐整箱装',
    category: '烟酒饮品',
    shopName: '24h 便利店',
    price: 26.0,
    soldCount: 6200,
    description: '充沛绵密气泡裹住淡淡白桃茶香，整箱未拆封易拉罐装随时冰镇饮用。',
    shape: 'beer',
    imageUrl: '/assets/shop/shop_peach_soda.jpg',
    accentColor: '#e11d48',
    bgTint: '#ffe4e6',
    tagLabel: '箱装气泡水',
    hot: true,
  },
  {
    name: '便利店深夜微醺气泡特调组',
    category: '烟酒饮品',
    shopName: '气泡微醺铺',
    price: 49.0,
    soldCount: 3180,
    description: '含苏打青柠气泡饮、白桃果酿与冷萃乌龙，加班回家开一瓶解压。',
    shape: 'beer',
    imageUrl: '/src/assets/images/shop_photo_drinks_1796444923584.jpg',
    accentColor: '#0369a1',
    bgTint: '#f0f9ff',
    tagLabel: '特调组合',
  },
  {
    name: '琥珀拉格精酿啤酒 4瓶',
    category: '烟酒饮品',
    shopName: '气泡微醺铺',
    price: 54.0,
    soldCount: 2890,
    description: '焦糖麦芽与柑橘啤酒花香气平衡，冰镇后配烧烤夜宵刚好。',
    shape: 'beer',
    imageUrl: '/assets/shop/shop_amber_beer.jpg',
    accentColor: '#b45309',
    bgTint: '#fef3c7',
    tagLabel: '冰镇精酿',
  },
  {
    name: '京都青梅低度微醺果酒 500ml',
    category: '烟酒饮品',
    shopName: '气泡微醺铺',
    price: 78.0,
    soldCount: 2140,
    description: '8度清甜梅子酿造，整瓶密封封装，晚饭后倒一小杯加冰刚好解乏。',
    shape: 'wine',
    imageUrl: '/assets/shop/shop_plum_wine.jpg',
    accentColor: '#15803d',
    bgTint: '#dcfce7',
    tagLabel: '低度微醺',
  },
  {
    name: '黄铜防风煤油打火机礼盒',
    category: '烟酒饮品',
    shopName: '北街便利店',
    price: 96.0,
    soldCount: 1180,
    description: '拉丝复古黄铜机身，开盖清脆鸣音，随手把玩质感极佳。',
    shape: 'cigarette',
    imageUrl: '/assets/shop/shop_brass_lighter.jpg',
    accentColor: '#92400e',
    bgTint: '#fef3c7',
    tagLabel: '拉丝黄铜',
  },
  {
    name: '琥珀玻璃雪松助眠精油滴管瓶 30ml',
    category: '烟酒饮品',
    shopName: '北街便利店',
    price: 78.0,
    soldCount: 1340,
    description: '遮光茶色滴管玻璃瓶，滴两滴在扩香石或枕角，木质草本香气温和舒缓。',
    shape: 'perfume',
    imageUrl: '/assets/shop_extra/item_08.jpg',
    accentColor: '#92400e',
    bgTint: '#fef3c7',
    tagLabel: '木质精油',
  },
  {
    name: '哑光黑砂轮防风煤油打火机',
    category: '烟酒饮品',
    shopName: '北街便利店',
    price: 92.0,
    soldCount: 1580,
    description: '亲肤黑漆防刮不留指纹，配礼盒与备用火石棉芯。',
    shape: 'cigarette',
    imageUrl: '/src/assets/images/shop_matte_black_lighter_1796701216790.jpg',
    accentColor: '#18181b',
    bgTint: '#e4e4e7',
    tagLabel: '哑黑火机',
  },
  {
    name: '黄铜经典雕花防风火机套装',
    category: '烟酒饮品',
    shopName: '北街便利店',
    price: 118.0,
    soldCount: 920,
    description: '礼盒配精装煤油与铜壳防风打火机，随身携带把玩愈用愈亮。',
    shape: 'cigarette',
    imageUrl: '/src/assets/images/shop_photo_tobacco_lighter_1796448513940.jpg',
    accentColor: '#78350f',
    bgTint: '#fef3c7',
    tagLabel: '打火机礼盒',
  },

  // 小家电
  {
    name: '暖黄柔光无线充电床头台灯',
    category: '小家电',
    shopName: '栖云家居馆',
    price: 129.0,
    soldCount: 2430,
    description: '三档触摸调光不刺眼，底座自带手机无线充电位，夜读刚好。',
    shape: 'lamp',
    imageUrl: '/src/assets/images/shop_warm_bedside_lamp_1796701217247.jpg',
    accentColor: '#b45309',
    bgTint: '#fef3c7',
    tagLabel: '柔光伴读',
    hot: true,
  },
  {
    name: '极简铝合金旋臂制图工作灯',
    category: '小家电',
    shopName: '极简小家电馆',
    price: 169.0,
    soldCount: 1860,
    description: 'CNC航空铝双轴悬臂可任意悬停聚焦桌面，Ra97高显色护眼无频闪。',
    shape: 'lamp',
    imageUrl: '/assets/shop/shop_studio_lamp.jpg',
    accentColor: '#334155',
    bgTint: '#e2e8f0',
    tagLabel: '书桌伴学',
  },
  {
    name: '奶油手冲细嘴恒温电热水壶',
    category: '小家电',
    shopName: '极简小家电馆',
    price: 158.0,
    soldCount: 2340,
    description: '800ml 304不锈钢内胆配45℃-100℃精准控温，早起泡手冲咖啡或热茶顺手好用。',
    shape: 'lamp',
    imageUrl: '/src/assets/images/casual_electric_kettle_1796890476532.jpg',
    accentColor: '#78350f',
    bgTint: '#fffbeb',
    tagLabel: '控温水壶',
    featured: true,
  },
  {
    name: '铝镁银灰无线桌边氛围台灯',
    category: '小家电',
    shopName: '极简小家电馆',
    price: 148.0,
    soldCount: 1620,
    description: '冷银拉丝金属灯罩配三档暖白无极调光，停电或露营拎着就走。',
    shape: 'lamp',
    imageUrl: '/assets/shop/shop_silver_lamp.jpg',
    accentColor: '#475569',
    bgTint: '#f1f5f9',
    tagLabel: '桌面氛围灯',
  },
  {
    name: '桌面蓝牙音响暖光床头灯',
    category: '小家电',
    shopName: '栖云家居馆',
    price: 188.0,
    soldCount: 1490,
    description: '睡前连手机放白噪音或轻音乐，伴着漫反射微光安稳入睡。',
    shape: 'lamp',
    imageUrl: '/src/assets/images/shop_photo_audio_lamp_1796448515279.jpg',
    accentColor: '#3f3f46',
    bgTint: '#f4f4f5',
    tagLabel: '声光伴眠',
  },
  {
    name: '豆沙绿静音桌面迷你充电小风扇',
    category: '小家电',
    shopName: '山野露营生活馆',
    price: 78.0,
    soldCount: 1570,
    description: '三档柔风无刷静音电机，Type-C 快充便携小巧，书桌办公或露营乘凉都顺手。',
    shape: 'lamp',
    imageUrl: '/assets/shop_extra/item_04.jpg',
    accentColor: '#4d7c5b',
    bgTint: '#ecfdf5',
    tagLabel: '静音小扇',
  },

  // 网络游戏
  {
    name: '雾面棱镜彩虹折射亚克力镇纸块',
    category: '网络游戏',
    shopName: '极简数码屋',
    price: 68.0,
    soldCount: 2840,
    description: '高透光学亚克力切角打磨，阳光与桌搭灯带穿过时会在桌面落下一道柔和彩虹。',
    shape: 'camera',
    imageUrl: '/assets/shop_extra/item_05.jpg',
    accentColor: '#334155',
    bgTint: '#f1f5f9',
    tagLabel: '桌搭光影',
    hot: true,
  },
  {
    name: '双模无线震动体感游戏手柄',
    category: '网络游戏',
    shopName: '星轨电玩社',
    price: 189.0,
    soldCount: 3420,
    description: '霍尔线性扳机配细腻双马达震动，连PC、Switch和手机开黑超顺手。',
    shape: 'camera',
    imageUrl: '/src/assets/images/casual_game_controller_1796890477469.jpg',
    accentColor: '#1e293b',
    bgTint: '#e2e8f0',
    tagLabel: '游戏手柄',
    featured: true,
    hot: true,
  },
  {
    name: '蓝牙便携矮轴客制化游戏键盘',
    category: '网络游戏',
    shopName: '星轨电玩社',
    price: 279.0,
    soldCount: 1960,
    description: 'PBT双色键帽全键无冲热插拔，深夜打字与排位上分声音干脆利落。',
    shape: 'camera',
    imageUrl: '/src/assets/images/shop_photo_digital_1796444924624.jpg',
    accentColor: '#312e81',
    bgTint: '#eef2ff',
    tagLabel: '客制化外设',
  },
  {
    name: '75配列白灰撞色热插拔机械键盘',
    category: '网络游戏',
    shopName: '星轨电玩社',
    price: 259.0,
    soldCount: 2230,
    description: 'Gasket结构吸音棉配线雕银轴，打字连招手感扎实又安静。',
    shape: 'camera',
    imageUrl: '/assets/shop/shop_mech_keyboard.jpg',
    accentColor: '#334155',
    bgTint: '#f1f5f9',
    tagLabel: 'Gasket键盘',
  },

  // 游戏公仔
  {
    name: '手作针织毛线抱抱小熊公仔',
    category: '游戏公仔',
    shopName: '软糖玩偶屋',
    price: 78.0,
    soldCount: 2890,
    description: '复古粗毛线一针一线勾勒，塞在床头或书桌旁暖呼呼很有陪伴感。',
    shape: 'pillow',
    imageUrl: '/src/assets/images/casual_plush_bear_1796890476721.jpg',
    accentColor: '#92400e',
    bgTint: '#fef3c7',
    tagLabel: '手作公仔',
    featured: true,
  },
  {
    name: '奶油垂耳安抚兔毛绒抱偶 42cm',
    category: '游戏公仔',
    shopName: '软糖玩偶屋',
    price: 92.0,
    soldCount: 3420,
    description: '超软米白獭兔毛长垂耳抱偶，填充云朵PP棉不掉毛，陪伴睡前好梦。',
    shape: 'pillow',
    imageUrl: '/src/assets/images/icon_ins_bunny_plush_1796634932864.jpg',
    accentColor: '#92400e',
    bgTint: '#fef3c7',
    tagLabel: '垂耳安抚兔',
  },

  // 家具家居
  {
    name: '精梳纯棉抱枕靠垫（灰蓝格）',
    category: '家具家居',
    shopName: '栖云家居馆',
    price: 49.0,
    soldCount: 3110,
    description: '水洗棉外套可拆洗，抱在怀里看手机或垫在腰后软绵绵的。',
    shape: 'pillow',
    imageUrl: '/assets/shop/shop_linen_pillow.jpg',
    accentColor: '#475569',
    bgTint: '#f1f5f9',
    tagLabel: '软糯靠枕',
  },
  {
    name: '哑光釉面胖乎乎陶瓷马克杯',
    category: '家具家居',
    shopName: '栖云家居馆',
    price: 35.0,
    soldCount: 4280,
    description: '380ml大容量附带杯盖和不锈钢小勺，泡燕麦牛奶或茶都顺手。',
    shape: 'mug',
    imageUrl: '/assets/shop/shop_ceramic_mug.jpg',
    accentColor: '#7c2d12',
    bgTint: '#ffedd5',
    tagLabel: '日常水杯',
    featured: true,
  },
  {
    name: '珊瑚绒防滑加厚居家拖鞋',
    category: '家具家居',
    shopName: '暖阳织物家居社',
    price: 34.0,
    soldCount: 3740,
    description: '柔软长绒包裹双脚，回弹EVA静音鞋底踩木地板不打扰人。',
    shape: 'shoe',
    imageUrl: '/assets/shop/shop_plush_slippers.jpg',
    accentColor: '#57534e',
    bgTint: '#f5f5f4',
    tagLabel: '室内保暖',
  },
  {
    name: '全棉水洗棉被套与居家织物套组',
    category: '家具家居',
    shopName: '暖阳织物家居社',
    price: 168.0,
    soldCount: 1920,
    description: '裸睡级水洗长绒棉触感柔软透气，阳光晒过满屋清香。',
    shape: 'pillow',
    imageUrl: '/src/assets/images/shop_grid_home_apparel_1796621336835.jpg',
    accentColor: '#475569',
    bgTint: '#f1f5f9',
    tagLabel: '亲肤床品',
  },
  {
    name: '客厅晴雨居家好物与台灯组合',
    category: '家具家居',
    shopName: '栖云家居馆',
    price: 139.0,
    soldCount: 1640,
    description: '包含暖光桌面灯、晴雨折叠伞与纯棉抱枕套，阴雨天家里也亮堂舒服。',
    shape: 'lamp',
    imageUrl: '/src/assets/images/shop_photo_home_umbrella_1796448515187.jpg',
    accentColor: '#334155',
    bgTint: '#f1f5f9',
    tagLabel: '居家套装',
  },

  // 美妆服饰
  {
    name: '乳木果保湿修护润手霜 50g',
    category: '美妆服饰',
    shopName: '澄澈护理社',
    price: 38.0,
    soldCount: 5490,
    description: '一抹化水快速吸收不粘手机屏幕，冬天预防指缘倒刺起皮。',
    shape: 'cream',
    imageUrl: '/assets/shop/shop_hand_cream.jpg',
    accentColor: '#9f1239',
    bgTint: '#ffe4e6',
    tagLabel: '随身护手',
    hot: true,
  },
  {
    name: '氨基酸温和修护精华露 50ml',
    category: '美妆服饰',
    shopName: '澄澈护理社',
    price: 89.0,
    soldCount: 4100,
    description: '滴管玻璃瓶精粹质地，换季爆皮泛红时早晚两滴迅速舒缓。',
    shape: 'bottle',
    imageUrl: '/assets/shop/shop_serum_bottle.jpg',
    accentColor: '#0f766e',
    bgTint: '#f0fdfa',
    tagLabel: '维稳保湿',
  },
  {
    name: '乌龙桃杏丝绒哑光唇膏 #04',
    category: '美妆服饰',
    shopName: '素色美妆屋',
    price: 79.0,
    soldCount: 3320,
    description: '温柔低饱和肉桂豆沙色调，素颜薄涂显气色不拔干。',
    shape: 'lipstick',
    imageUrl: '/assets/shop/shop_matte_lipstick.jpg',
    accentColor: '#991b1b',
    bgTint: '#fee2e2',
    tagLabel: '显白豆沙',
  },
  {
    name: '山茶花焕亮清透护肤礼盒',
    category: '美妆服饰',
    shopName: '素色美妆屋',
    price: 149.0,
    soldCount: 2140,
    description: '氨基酸洁面搭高保湿爽肤水与轻薄防晒乳，约会出门前轻松打底。',
    shape: 'cream',
    imageUrl: '/src/assets/images/shop_photo_beauty_1796444922836.jpg',
    accentColor: '#be123c',
    bgTint: '#fff1f2',
    tagLabel: '元气套装',
  },
  {
    name: 'B5积雪草急救保湿面霜 50g',
    category: '美妆服饰',
    shopName: '澄澈护理社',
    price: 68.0,
    soldCount: 4650,
    description: '冰激凌奶霜质地不闷痘，熬夜吹空调后厚敷一层清润透亮。',
    shape: 'cream',
    imageUrl: '/assets/shop/shop_cream_jar.jpg',
    accentColor: '#0369a1',
    bgTint: '#f0f9ff',
    tagLabel: '熬夜修护',
  },
  {
    name: '立领防风垂感黑色短外套',
    category: '美妆服饰',
    shopName: '梧桐衣橱店',
    price: 219.0,
    soldCount: 1890,
    description: '挺括抗皱西装混纺面料，内搭白T利落显肩线，春秋换季刚好穿。',
    shape: 'jacket',
    imageUrl: '/assets/shop/shop_dark_coat.jpg',
    accentColor: '#18181b',
    bgTint: '#f4f4f5',
    tagLabel: '百搭外套',
    featured: true,
  },
  {
    name: '廓形毛呢翻领中长款大衣',
    category: '美妆服饰',
    shopName: '梧桐衣橱店',
    price: 399.0,
    soldCount: 1120,
    description: '高支混纺双面呢垂顺保暖，微落肩剪裁包容身形且自带清冷气质。',
    shape: 'jacket',
    imageUrl: '/src/assets/images/shop_photo_apparel_coat_1796448513966.jpg',
    accentColor: '#18181b',
    bgTint: '#f4f4f5',
    tagLabel: '冬日大衣',
  },
  {
    name: '软牛皮极简通勤单肩水桶包',
    category: '美妆服饰',
    shopName: '素皮手工社',
    price: 258.0,
    soldCount: 1420,
    description: '包身轻盈不勒肩，装得下折叠伞、水杯与充电宝。',
    shape: 'bag',
    imageUrl: '/assets/shop/shop_leather_tote.jpg',
    accentColor: '#78350f',
    bgTint: '#fef3c7',
    tagLabel: '通勤百搭',
  },
  {
    name: '植鞣小牛皮复古邮差斜挎包',
    category: '美妆服饰',
    shopName: '素皮手工社',
    price: 298.0,
    soldCount: 1370,
    description: '头层植鞣革会随日常背戴越用越温润，装得下平板电脑、雨伞与相机。',
    shape: 'bag',
    imageUrl: '/src/assets/images/shop_photo_leather_bag_1796448514830.jpg',
    accentColor: '#78350f',
    bgTint: '#fef3c7',
    tagLabel: '复古邮差包',
  },
  {
    name: '双面羊羔绒保暖围巾（燕麦色）',
    category: '美妆服饰',
    shopName: '梧桐衣橱店',
    price: 68.0,
    soldCount: 4120,
    description: '软糯不掉毛，冷风天绕脖子上像埋进云朵里，配大衣很温柔。',
    shape: 'pillow',
    imageUrl: '/assets/shop/shop_oatmeal_scarf.jpg',
    accentColor: '#92400e',
    bgTint: '#fffbeb',
    tagLabel: '围巾保暖',
    hot: true,
  },
  {
    name: '炭黑色细羊绒百搭流苏围巾',
    category: '美妆服饰',
    shopName: '梧桐衣橱店',
    price: 88.0,
    soldCount: 3290,
    description: '水波纹顺滑不扎脖子，配大衣或卫衣随手一绕高级感直接拉满。',
    shape: 'pillow',
    imageUrl: '/assets/shop/shop_charcoal_scarf.jpg',
    accentColor: '#27272a',
    bgTint: '#f4f4f5',
    tagLabel: '暖绒围巾',
  },
  {
    name: '重磅纯棉宽松居家睡衣两件套',
    category: '美妆服饰',
    shopName: '暖阳织物家居社',
    price: 118.0,
    soldCount: 3580,
    description: '100%水洗精梳棉透气吸汗，藏青条纹在家懒散穿着最舒服。',
    shape: 'jacket',
    imageUrl: '/assets/shop/shop_navy_pajamas.jpg',
    accentColor: '#312e81',
    bgTint: '#eef2ff',
    tagLabel: '软棉家居',
  },
  {
    name: '复古哑光小牛皮乐福鞋',
    category: '美妆服饰',
    shopName: '素皮手工社',
    price: 249.0,
    soldCount: 1640,
    description: '柔韧头层牛皮鞋面搭配防滑橡胶跟底，久走不磨脚。',
    shape: 'shoe',
    imageUrl: '/assets/shop/shop_leather_loafers.jpg',
    accentColor: '#27272a',
    bgTint: '#f4f4f5',
    tagLabel: '经典皮鞋',
  },
  {
    name: '帆布斜挎轻便小托特包',
    category: '美妆服饰',
    shopName: '素皮手工社',
    price: 54.0,
    soldCount: 2890,
    description: '16安加厚帆布自立版型，出门买咖啡拿快递随手一拎就走。',
    shape: 'bag',
    imageUrl: '/assets/shop/shop_canvas_tote.jpg',
    accentColor: '#065f46',
    bgTint: '#ecfdf5',
    tagLabel: '随手拎包',
  },

  // 数码轻奢（新增 复古暗房冲印社）
  {
    name: '10000mAh 自带线轻薄充电宝',
    category: '数码轻奢',
    shopName: '极简数码屋',
    price: 119.0,
    soldCount: 5230,
    description: '22.5W快充自带Type-C线，放进小包里出门再也不焦虑电量。',
    shape: 'headphone',
    imageUrl: '/assets/shop/shop_powerbank.jpg',
    accentColor: '#1e293b',
    bgTint: '#e2e8f0',
    tagLabel: '快充必备',
    hot: true,
  },
  {
    name: '复古一次性胶片相机（含底片）',
    category: '数码轻奢',
    shopName: '复古暗房冲印社',
    price: 89.0,
    soldCount: 2640,
    description: '内置闪光灯随手按快门即可，适合一起出门散步定格胶片感瞬间。',
    shape: 'camera',
    imageUrl: '/src/assets/images/shop_film_camera_alone_1796701219103.jpg',
    accentColor: '#3f3f46',
    bgTint: '#f4f4f5',
    tagLabel: '纪念胶片',
  },
  {
    name: '主动降噪头戴式蓝牙耳机（玄黑）',
    category: '数码轻奢',
    shopName: '极简数码屋',
    price: 229.0,
    soldCount: 3180,
    description: '蛋白皮耳罩久戴不夹耳，通话抗风噪清晰，连麦打语音好用。',
    shape: 'headphone',
    imageUrl: '/assets/shop/shop_black_headphones.jpg',
    accentColor: '#0f172a',
    bgTint: '#f1f5f9',
    tagLabel: '降噪连麦',
  },
  {
    name: '富士银黑旁轴复古微单相机',
    category: '数码轻奢',
    shopName: '光影小站',
    price: 3890.0,
    soldCount: 640,
    description: '银黑复古军舰顶拨盘配大光圈定焦镜头，内置经典胶片模拟直出质感大片。',
    shape: 'camera',
    imageUrl: '/assets/shop/shop_retro_camera.jpg',
    accentColor: '#334155',
    bgTint: '#f1f5f9',
    tagLabel: '复古微单',
  },
  {
    name: '焦糖色编织快充数据线配皮扣 1.5m',
    category: '数码轻奢',
    shopName: '极简数码屋',
    price: 49.0,
    soldCount: 1790,
    description: '高密度尼龙焦糖编织线身防缠绕，附带黄铜按扣真皮理线带，支持100W快充。',
    shape: 'camera',
    imageUrl: '/assets/shop_extra/item_07.jpg',
    accentColor: '#78350f',
    bgTint: '#fef3c7',
    tagLabel: '编织快充',
  },
  {
    name: '925银黑曜石单只耳钉与素戒',
    category: '数码轻奢',
    shopName: 'Atelier 银匠铺',
    price: 480.0,
    soldCount: 620,
    description: '925纯银镀暗银精细镶嵌黑曜石，低调冷感贴耳点缀。',
    shape: 'ring',
    imageUrl: '/assets/shop/shop_obsidian_ring.jpg',
    accentColor: '#312e81',
    bgTint: '#e0e7ff',
    tagLabel: '纪念银饰',
  },
  {
    name: '黑曜金属纪念轻奢礼盒装',
    category: '数码轻奢',
    shopName: 'Atelier 银匠铺',
    price: 540.0,
    soldCount: 610,
    description: '黑绒礼盒盛放纯银饰品与木质香片，适合送给在乎的人当纪念日礼物。',
    shape: 'ring',
    imageUrl: '/src/assets/images/shop_photo_luxury_1796444922839.jpg',
    accentColor: '#18181b',
    bgTint: '#e4e4e7',
    tagLabel: '轻奢礼盒',
  },
  {
    name: '极简黑盘皮带机械腕表',
    category: '数码轻奢',
    shopName: 'Chrono 时计馆',
    price: 1680.0,
    soldCount: 285,
    description: '蓝宝石抗刮镜面配意大利头层牛皮带，礼盒装适合特别纪念日。',
    shape: 'watch',
    imageUrl: '/assets/shop/shop_mech_watch.jpg',
    accentColor: '#18181b',
    bgTint: '#e4e4f7',
    tagLabel: '礼盒腕表',
  },
  {
    name: '冷杉薄荷木质中性香水 50ml',
    category: '数码轻奢',
    shopName: 'Atelier 银匠铺',
    price: 560.0,
    soldCount: 840,
    description: '前调微凉碎冰薄荷，中后调缓缓散开沉静冷杉雪松，像他衣领的气息。',
    shape: 'perfume',
    imageUrl: '/src/assets/images/shop_cedar_perfume_alone_1796701218735.jpg',
    accentColor: '#1e1b4b',
    bgTint: '#eef2ff',
    tagLabel: '定制香调',
  },
  {
    name: '大吉岭与白茶居家香氛瓶',
    category: '数码轻奢',
    shopName: 'Atelier 银匠铺',
    price: 380.0,
    soldCount: 980,
    description: '清冽红茶与冷雪松交织，点缀房间角落安静温柔的气息。',
    shape: 'perfume',
    imageUrl: '/assets/shop/shop_perfume_bottle.jpg',
    accentColor: '#0f766e',
    bgTint: '#f0fdfa',
    tagLabel: '沙龙香氛',
  },
  {
    name: '暗银细链锁骨吊坠礼盒',
    category: '数码轻奢',
    shopName: 'Atelier 银匠铺',
    price: 420.0,
    soldCount: 530,
    description: '低敏纯银极简几何吊坠，配黑色丝绒盒与手写心意小卡。',
    shape: 'ring',
    imageUrl: '/src/assets/images/icon_photo_silver_jewelry_1796446274988.jpg',
    accentColor: '#3f3f46',
    bgTint: '#f4f4f5',
    tagLabel: '纪念礼物',
  },
];

const RAW_CATALOG: RawProductSeed[] = [...PHOTO_PRODUCTS, ...EXPANDED_SHOP_PRODUCTS];

export const SHOP_CATALOG: ShopProduct[] = RAW_CATALOG.map((item, idx) => ({
  id: `prod_${idx + 1}`,
  name: item.name,
  category: item.category,
  shopName: item.shopName,
  price: item.price,
  soldCount: item.soldCount,
  description: item.description,
  shape: item.shape,
  imageUrl: item.imageUrl,
  accentColor: item.accentColor,
  bgTint: item.bgTint,
  tagLabel: item.tagLabel,
  featured: item.featured,
  hot: item.hot,
}));

export function pickMallGiftForUser(
  queryOrReason?: string,
  weather?: WeatherSnapshot
): ShopProduct {
  const q = (queryOrReason || '').trim().toLowerCase();
  if (q) {
    const match = SHOP_CATALOG.find(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.tagLabel && p.tagLabel.toLowerCase().includes(q)) ||
        q.includes(p.name.toLowerCase())
    );
    if (match) return match;
  }

  const hour = new Date().getHours();
  if (weather?.isRainy) {
    return (
      SHOP_CATALOG.find((p) => p.shape === 'umbrella') ||
      SHOP_CATALOG.find((p) => p.name.includes('保温')) ||
      SHOP_CATALOG[0]
    );
  }
  if (weather?.isCold) {
    return (
      SHOP_CATALOG.find((p) => p.name.includes('围巾')) ||
      SHOP_CATALOG.find((p) => p.name.includes('保温')) ||
      SHOP_CATALOG[0]
    );
  }
  if (hour >= 22 || hour < 5) {
    return (
      SHOP_CATALOG.find((p) => p.name.includes('台灯')) ||
      SHOP_CATALOG.find((p) => p.name.includes('抱枕')) ||
      SHOP_CATALOG[0]
    );
  }
  const affordablePool = SHOP_CATALOG.filter((p) => p.price <= 135);
  return affordablePool[Math.floor(Math.random() * affordablePool.length)] || SHOP_CATALOG[0];
}

export const FICTIONAL_DISTRICT_POOL = [
  '雾港北区梧桐旧街17号',
  '南城银杏区静谧路402号',
  '圣安德鲁学园东侧3号',
  '半山林荫道19号',
  '钟楼广场暮光巷8号',
  '汐风海湾3号',
  '白昼车站星砂商业街88号',
];

export const DEFAULT_SHOP_ADDRESSES: ShopAddress[] = [
  {
    id: 'addr_default_1',
    recipient: '我',
    phone: '138****0419',
    districtName: '半山林荫道19号',
    streetDetail: '',
    mapSeed: 104,
    isDefault: true,
  },
  {
    id: 'addr_default_2',
    recipient: 'Load',
    phone: '139****0001',
    districtName: '圣安德鲁学园1号',
    streetDetail: '',
    mapSeed: 207,
  },
];

export interface ShopFunAvatarMeta {
  avatarUrl: string;
  moodTag: string;
  bgTint: string;
}

const makeEmblemAvatar = (svgBody: string) =>
  `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">${svgBody}</svg>`
  )}`;

const BAUHAUS_DIAL_AVATAR = makeEmblemAvatar(
  `<rect width="120" height="120" fill="#F4F1EA"/><circle cx="60" cy="60" r="44" fill="#1D4ED8"/><circle cx="60" cy="60" r="28" fill="#F4F1EA"/><path d="M60 16 A44 44 0 0 1 104 60 L60 60 Z" fill="#F59E0B"/><circle cx="60" cy="60" r="10" fill="#18181B"/><line x1="60" y1="60" x2="84" y2="36" stroke="#18181B" stroke-width="4" stroke-linecap="round"/>`
);

const ATELIER_SEAL_AVATAR = makeEmblemAvatar(
  `<rect width="120" height="120" fill="#141417"/><circle cx="60" cy="60" r="46" fill="none" stroke="#E4E4E7" stroke-width="1.4" stroke-dasharray="3 3"/><text x="53" y="75" font-family="Georgia, serif" font-size="48" font-style="italic" fill="#FAFAFA" text-anchor="middle">A</text><path d="M84 32 L86.8 40.2 L95 43 L86.8 45.8 L84 54 L81.2 45.8 L73 43 L81.2 40.2 Z" fill="#E4E4E7"/>`
);

const SHOP_FUN_AVATAR_POOL: string[] = [
  '/src/assets/images/shop_riso_sunface_1796996775307.jpg',
  '/src/assets/images/shop_neon_moon_sign_1796996778563.jpg',
  '/src/assets/images/shop_film_daisy_portrait_1796996777631.jpg',
  '/src/assets/images/icon_ins_white_window_1796634932582.jpg',
  '/src/assets/images/shop_ink_doodle_sketch_1796996775839.jpg',
  '/src/assets/images/checkin_vn_park_bench_1796817836759.jpg',
  '/src/assets/images/shop_y2k_mini_tv_1796996778235.jpg',
  '/assets/shop_avatars/avatar_04.jpg',
  '/src/assets/images/moment_vn_seaside_pier_1796817837665.jpg',
  '/assets/shop_avatars/avatar_01.jpg',
  '/src/assets/images/painterly_living_room_1796838321842.jpg',
  BAUHAUS_DIAL_AVATAR,
  '/src/assets/images/checkin_vn_arcade_alley_1796817837588.jpg',
  '/src/assets/images/shop_pixel_arcade_bot_1796996776107.jpg',
  '/assets/shop_avatars/avatar_09.jpg',
  '/src/assets/images/watercolor_bedroom_daylight_1796826401521.jpg',
  '/src/assets/images/icon_still_eye_polaroid_1796446950239.jpg',
  '/src/assets/images/secret_bg_slope_vn_1796817835892.jpg',
  '/assets/shop_avatars/avatar_07.jpg',
  '/src/assets/images/manga_checkin_rain_1796545414876.jpg',
  '/src/assets/images/emptybox_checkin_sky_1796631041346.jpg',
  ATELIER_SEAL_AVATAR,
  '/src/assets/images/icon_photo_night_sky_1796446275993.jpg',
];

const SHOP_FUN_AVATAR_MAP: Record<string, ShopFunAvatarMeta> = {
  '鲜果小站': { avatarUrl: SHOP_FUN_AVATAR_POOL[0], moodTag: '孔版眨眼日', bgTint: '#fef3c7' },
  '24h 便利店': { avatarUrl: SHOP_FUN_AVATAR_POOL[1], moodTag: '巷口弯月灯', bgTint: '#1f2937' },
  '生活家严选': { avatarUrl: SHOP_FUN_AVATAR_POOL[2], moodTag: '雏菊胶片君', bgTint: '#dbeafe' },
  '澄澈护理社': { avatarUrl: SHOP_FUN_AVATAR_POOL[3], moodTag: '晨光白窗', bgTint: '#f4f4f5' },
  '墨迹手账文具社': { avatarUrl: SHOP_FUN_AVATAR_POOL[4], moodTag: '墨水涂鸦人', bgTint: '#fef9c3' },
  '山野露营生活馆': { avatarUrl: SHOP_FUN_AVATAR_POOL[5], moodTag: '林荫长椅', bgTint: '#dcfce7' },
  '日常杂货铺': { avatarUrl: SHOP_FUN_AVATAR_POOL[6], moodTag: '迷你信号机', bgTint: '#ede9fe' },
  '旧街文具室': { avatarUrl: SHOP_FUN_AVATAR_POOL[7], moodTag: '羊毛毡幽灵', bgTint: '#f5f5f4' },
  '气泡微醺铺': { avatarUrl: SHOP_FUN_AVATAR_POOL[8], moodTag: '栈桥日落', bgTint: '#ffedd5' },
  '北街便利店': { avatarUrl: SHOP_FUN_AVATAR_POOL[9], moodTag: '墨镜酷橘', bgTint: '#fde68a' },
  '栖云家居馆': { avatarUrl: SHOP_FUN_AVATAR_POOL[10], moodTag: '油画午后', bgTint: '#e7e5e4' },
  '极简小家电馆': { avatarUrl: SHOP_FUN_AVATAR_POOL[11], moodTag: '包豪斯旋钮', bgTint: '#e0e7ff' },
  '极简数码屋': { avatarUrl: SHOP_FUN_AVATAR_POOL[12], moodTag: '霓虹街角', bgTint: '#cffafe' },
  '星轨电玩社': { avatarUrl: SHOP_FUN_AVATAR_POOL[13], moodTag: '像素街机仔', bgTint: '#e0e7ff' },
  '软糖玩偶屋': { avatarUrl: SHOP_FUN_AVATAR_POOL[14], moodTag: '玻璃笑脸花', bgTint: '#e0f2fe' },
  '暖阳织物家居社': { avatarUrl: SHOP_FUN_AVATAR_POOL[15], moodTag: '水彩日光房', bgTint: '#fef3c7' },
  '素色美妆屋': { avatarUrl: SHOP_FUN_AVATAR_POOL[16], moodTag: '复古拍立得', bgTint: '#e4e4e7' },
  '梧桐衣橱店': { avatarUrl: SHOP_FUN_AVATAR_POOL[17], moodTag: '暮色坡道', bgTint: '#fed7aa' },
  '素皮手工社': { avatarUrl: SHOP_FUN_AVATAR_POOL[18], moodTag: '青苔小陶蛙', bgTint: '#d1fae5' },
  '复古暗房冲印社': { avatarUrl: SHOP_FUN_AVATAR_POOL[19], moodTag: '黑白雨夜格', bgTint: '#d4d4d8' },
  '光影小站': { avatarUrl: SHOP_FUN_AVATAR_POOL[20], moodTag: '晴空云海', bgTint: '#bae6fd' },
  'Atelier 银匠铺': { avatarUrl: SHOP_FUN_AVATAR_POOL[21], moodTag: '暗银印章', bgTint: '#27272a' },
  'Chrono 时计馆': { avatarUrl: SHOP_FUN_AVATAR_POOL[22], moodTag: '深空星幕', bgTint: '#cbd5e1' },
};

export function getShopFunAvatar(shopName: string): ShopFunAvatarMeta {
  const direct = SHOP_FUN_AVATAR_MAP[shopName];
  if (direct) return direct;
  const hash = Array.from(shopName || 'shop').reduce((acc, ch) => acc + ch.charCodeAt(0) * 17, 0);
  return {
    avatarUrl: SHOP_FUN_AVATAR_POOL[hash % SHOP_FUN_AVATAR_POOL.length],
    moodTag: '趣味店长',
    bgTint: '#f4f4f5',
  };
}

