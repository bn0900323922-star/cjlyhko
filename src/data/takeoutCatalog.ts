import { buildTakeoutDishPhoto, buildTakeoutShopCover, TakeoutCuisineVisual } from '../utils/takeoutVisuals';

export interface TakeoutDiscountTier {
  threshold: number;
  cut: number;
}

export interface TakeoutMenuDish {
  id: string;
  shopId: string;
  shopName: string;
  title: string;
  category: string;
  price: number;
  deliveryFee: number;
  prepHint: string;
  photo: string;
}

export interface TakeoutShopAddon {
  id: string;
  title: string;
  price: number;
  photo: string;
}

export interface TakeoutShop {
  id: string;
  name: string;
  cuisine: string;
  visual: TakeoutCuisineVisual;
  rating: string;
  etaMinutes: number;
  deliveryFee: number;
  minOrder: number;
  tagline: string;
  coverPhoto: string;
  discountTiers: TakeoutDiscountTier[] | null;
  dishes: TakeoutMenuDish[];
  addons: TakeoutShopAddon[];
}

interface RawDishSeed {
  title: string;
  category: string;
  price: number;
  prepHint: string;
}

interface RawShopSeed {
  id: string;
  name: string;
  cuisine: string;
  visual: TakeoutCuisineVisual;
  rating: string;
  etaMinutes: number;
  deliveryFee: number;
  minOrder: number;
  tagline: string;
  discountTiers: TakeoutDiscountTier[] | null;
  dishes: RawDishSeed[];
  addons: Array<{ title: string; price: number }>;
}

const RAW_SHOPS: RawShopSeed[] = [
  {
    id: 'shop_beef_noodle',
    name: '南街老坛牛肉面',
    cuisine: '面食汤粉',
    visual: 'noodle',
    rating: '4.9',
    etaMinutes: 24,
    deliveryFee: 2,
    minOrder: 18,
    tagline: '文火炖煮牛骨高汤 · 现拉手工宽面',
    discountTiers: [
      { threshold: 28, cut: 3 },
      { threshold: 52, cut: 7 },
    ],
    addons: [
      { title: '五香虎皮卤蛋', price: 3.5 },
      { title: '凉拌爽口海带丝', price: 6 },
      { title: '老卤金钱牛肚小份', price: 14 },
      { title: '冰镇酸梅山楂汁', price: 7 },
    ],
    dishes: [
      { title: '秘制红烧大块牛肉面', category: '招牌汤面', price: 32, prepHint: '牛腩文火慢炖 · 汤面分装' },
      { title: '老坛酸菜牛腩捞面', category: '招牌汤面', price: 34, prepHint: '脆爽老坛酸菜 · 香浓微酸' },
      { title: '金汤藤椒肥牛宽面', category: '招牌汤面', price: 35, prepHint: '鲜麻青花椒 · 现切谷饲肥牛' },
      { title: '清炖白汤牛杂粉丝煲', category: '招牌汤面', price: 31, prepHint: '鲜甜原味高汤 · 配白萝卜' },
      { title: '番茄浓汁嫩滑牛柳面', category: '招牌汤面', price: 30, prepHint: '鲜切沙瓤番茄现炒浇头' },
      { title: '油泼蒜香牛腱拌宽面', category: '香浓拌面', price: 29, prepHint: '热油泼蒜蓉 · 配溏心蛋' },
      { title: '麻酱红油炸酱干拌面', category: '香浓拌面', price: 24, prepHint: '石磨芝麻酱配肉末炸酱' },
      { title: '葱油开洋脆虾干拌面', category: '香浓拌面', price: 25, prepHint: '焦香小葱熬油配海米' },
      { title: '黑椒牛排菌菇炒细面', category: '香浓拌面', price: 33, prepHint: '猛火铁板急炒 · 焦香锅气' },
      { title: '椒麻鸡丝凉拌荞麦面', category: '香浓拌面', price: 26, prepHint: '冰爽麻香 · 低脂劲道' },
      { title: '牛骨鲜汤手打牛肉丸米线', category: '汤粉粉丝', price: 28, prepHint: '手捶弹牙牛肉丸六颗' },
      { title: '香辣牛肚笋丝砂锅米线', category: '汤粉粉丝', price: 32, prepHint: '爽脆毛肚配酸笋鲜汤' },
      { title: '招牌卤味牛腱双拼盖饭', category: '配菜小吃', price: 36, prepHint: '厚切卤牛腱配浇汁米饭' },
      { title: '脆炸椒盐酥肉小食盘', category: '配菜小吃', price: 16, prepHint: '现炸金黄配花椒辣粉' },
      { title: '酱卤牛筋拼豆腐干拼盘', category: '配菜小吃', price: 18, prepHint: '浓卤入味 · 下饭必点' },
      { title: '红糖糍粑撒黄豆粉六条', category: '配菜小吃', price: 12, prepHint: '外脆内糯 · 配醇厚红糖浆' },
      { title: '蒜蓉清炒时蔬脆青菜', category: '配菜小吃', price: 11, prepHint: '清爽解腻现炒青菜' },
      { title: '炭烤桂花冰镇酸梅露', category: '解腻饮品', price: 8, prepHint: '古法慢熬解辣开胃' },
    ],
  },
  {
    id: 'shop_yoshoku',
    name: '南街洋食屋',
    cuisine: '日式洋食',
    visual: 'bento',
    rating: '4.8',
    etaMinutes: 27,
    deliveryFee: 3,
    minOrder: 22,
    tagline: '黄金厚切炸猪排 · 流心滑蛋蛋包饭',
    discountTiers: [
      { threshold: 38, cut: 4 },
      { threshold: 68, cut: 9 },
    ],
    addons: [
      { title: '金黄芝士可乐饼一块', price: 9 },
      { title: '千岛脆切丝高丽菜碗', price: 7 },
      { title: '日式海带豆腐味增汤', price: 6 },
      { title: '焦糖海盐脆脆布丁', price: 11 },
    ],
    dishes: [
      { title: '厚切黄金炸猪排蛋包饭', category: '蛋包饭', price: 42, prepHint: '脆皮厚切里脊 · 双倍红酒酱' },
      { title: '红酒炖牛肉流心蛋包饭', category: '蛋包饭', price: 46, prepHint: '慢炖牛腩肉块配滑嫩蛋皮' },
      { title: '黑松露野菌奶油蛋包饭', category: '蛋包饭', price: 44, prepHint: '松露菌菇白汁 · 蛋香浓郁' },
      { title: '明太子鲜虾滑蛋盖饭', category: '蛋包饭', price: 40, prepHint: '手剥鲜虾仁拌炙烤明太子' },
      { title: '番茄鸡肉炒饭嫩滑蛋包饭', category: '蛋包饭', price: 36, prepHint: '经典洋食屋微酸番茄风味' },
      { title: '金奖日式黑咖喱猪排饭', category: '咖喱定食', price: 39, prepHint: '熬煮十二小时深色醇香咖喱' },
      { title: '慢炖牛筋甘口黄金咖喱饭', category: '咖喱定食', price: 41, prepHint: '带筋牛腩绵密土豆胡萝卜' },
      { title: '香煎汉堡肉排配温泉蛋饭', category: '咖喱定食', price: 43, prepHint: '牛肉猪肉七三黄金配比手打排' },
      { title: '炭香照烧鸡腿排定食盒', category: '咖喱定食', price: 35, prepHint: '酥脆鸡皮配秘制甜咸照烧汁' },
      { title: '香酥炸虾天妇罗双拼定食', category: '咖喱定食', price: 45, prepHint: '两条黑虎虾配南瓜藕片天妇罗' },
      { title: '蒜香黄油煎三文鱼排便当', category: '洋食主菜', price: 52, prepHint: '挪威厚切鱼排配柠檬黄油汁' },
      { title: '香草面包糠酥炸鸡排盒', category: '洋食主菜', price: 32, prepHint: '塔塔酱蘸料 · 外酥多汁' },
      { title: '芝士肉酱焗千层意面碗', category: '洋食主菜', price: 38, prepHint: '马苏里拉拉丝烤制番茄肉酱' },
      { title: '培根菠菜白汁奶油管面', category: '洋食主菜', price: 35, prepHint: '香浓淡奶油配烟熏培根片' },
      { title: '洋食屋炸薯角拼鸡块盘', category: '洋食小吃', price: 19, prepHint: '配蜂蜜芥末酱与番茄酱' },
      { title: '蟹籽黄瓜玉米土豆泥沙拉', category: '洋食小吃', price: 15, prepHint: '绵密土豆泥点缀爽脆蟹籽' },
      { title: '酥皮玉米奶油热浓汤碗', category: '洋食小吃', price: 14, prepHint: '奶香清甜 · 配烤面包丁' },
      { title: '昭和复古香草冰淇淋苏打', category: '洋食特饮', price: 16, prepHint: '冰甜哈密瓜气泡配奶香雪球' },
    ],
  },
  {
    id: 'shop_luna_bistro',
    name: 'LUNA 小馆',
    cuisine: '西式简餐',
    visual: 'pasta',
    rating: '4.9',
    etaMinutes: 30,
    deliveryFee: 4,
    minOrder: 25,
    tagline: '现煮意面 · 慢烤肉排 · 轻食碗',
    discountTiers: null, // 不参加满减
    addons: [
      { title: '蒜香黄油烤法棍片四枚', price: 8 },
      { title: '罗勒青酱蘑菇小食碗', price: 12 },
      { title: '主厨油醋芝麻叶小沙拉', price: 10 },
      { title: '冰鲜柠檬海盐气泡水', price: 9 },
    ],
    dishes: [
      { title: '低温慢烤迷迭香鸡胸碗', category: '招牌简餐', price: 38, prepHint: '嫩滑多汁配藜麦烤彩椒' },
      { title: '安格斯骰子牛排黑椒饭', category: '招牌简餐', price: 54, prepHint: '七分熟嫩牛肉配黄油玉米粒' },
      { title: '香煎鸭胸橙香烤南瓜餐盒', category: '招牌简餐', price: 52, prepHint: '酸甜鲜橙酱汁 · 配杂粮饭' },
      { title: '脆皮三文鱼牛油果能量碗', category: '招牌简餐', price: 49, prepHint: '刺身级熟煎鱼排 · 和风芝麻酱' },
      { title: '经典意式肉酱直面盒', category: '现煮意面', price: 36, prepHint: '牛肉番茄慢熬两小时红酱' },
      { title: '蒜香蛤蜊白酒橄榄油意面', category: '现煮意面', price: 44, prepHint: '鲜甜白蛤 · 微辣干辣椒碎' },
      { title: '培根蛋黄帕玛森奶油意面', category: '现煮意面', price: 39, prepHint: '罗马经典蛋奶浓汁挂面' },
      { title: '黑松露蘑菇鹅肝酱宽面', category: '现煮意面', price: 56, prepHint: '浓郁菌香丝滑宽面' },
      { title: '香辣墨鱼汁海鲜扁意面', category: '现煮意面', price: 48, prepHint: '鲜鱿鱼圈大虾仁配辣番茄' },
      { title: '罗勒松子青酱烤鸡意面', category: '现煮意面', price: 41, prepHint: '新鲜甜罗勒现打青酱' },
      { title: '四重芝士玛格丽特薄饼披萨', category: '窑烤薄饼', price: 46, prepHint: '水牛芝士配手撕罗勒叶' },
      { title: '帕尔马火腿芝麻菜薄披萨', category: '窑烤薄饼', price: 54, prepHint: '咸香风干火腿片配清爽生菜' },
      { title: '凯撒烟熏鸡肉罗马生菜盘', category: '健康沙拉', price: 32, prepHint: '凤尾鱼凯撒酱配现刨奶酪' },
      { title: '油醋烤甜菜根山羊奶酪沙律', category: '健康沙拉', price: 34, prepHint: '核桃仁配陈年黑醋汁' },
      { title: '意式南瓜核桃奶油热浓汤', category: '汤品前菜', price: 22, prepHint: '金黄香浓 · 附烘焙面包脆片' },
      { title: '炙烤蜜汁蒜香鸡翅六只', category: '汤品前菜', price: 26, prepHint: '柠檬百里香腌制入味' },
      { title: '西班牙火腿脆饼塔帕斯', category: '汤品前菜', price: 28, prepHint: '番茄碎橄榄油抹烤脆面包' },
      { title: '冷萃百香果蜂蜜气泡冷饮', category: '精选饮品', price: 17, prepHint: '鲜挖百香果果肉 · 清凉解腻' },
    ],
  },
  {
    id: 'shop_deer_tea',
    name: '鹿角甜饮店',
    cuisine: '鲜果奶茶',
    visual: 'drink',
    rating: '4.9',
    etaMinutes: 20,
    deliveryFee: 2,
    minOrder: 15,
    tagline: '现萃原叶茶底 · 新鲜果肉手捣',
    discountTiers: null, // 无满减优惠
    addons: [
      { title: '现煮黑糖寒天脆波波', price: 3 },
      { title: '绵密海盐重芝士奶盖', price: 4 },
      { title: '手工慢炖焦香软珍珠', price: 3 },
      { title: '鲜切多肉去皮青提冻', price: 4 },
    ],
    dishes: [
      { title: '蜜桃乌龙海盐气泡鲜果茶', category: '果茶鲜饮', price: 18, prepHint: '水蜜桃果肉配炭焙乌龙' },
      { title: '手捣香水柠檬四季春冰茶', category: '果茶鲜饮', price: 16, prepHint: '暴打香水柠檬 · 清冽回甘' },
      { title: '多肉杨枝甘露冰沙大杯', category: '果茶鲜饮', price: 22, prepHint: '台农芒果西柚粒小西米' },
      { title: '鲜榨阳光青提脆波波绿茶', category: '果茶鲜饮', price: 21, prepHint: '去籽绿提果肉加寒天冻' },
      { title: '百香凤梨满杯维C金桔饮', category: '果茶鲜饮', price: 19, prepHint: '酸甜鲜爽 · 大颗凤梨块' },
      { title: '黑糖焦香珍珠醇厚鲜奶茶', category: '手作奶茶', price: 18, prepHint: '鹿儿岛黑糖现熬 · 挂壁纹理' },
      { title: '幽兰拿铁碧根果碎鲜奶茶', category: '手作奶茶', price: 20, prepHint: '红茶拿铁顶覆奶油坚果碎' },
      { title: '桂花龙井轻乳低脂鲜奶茶', category: '手作奶茶', price: 17, prepHint: '清幽干桂花配明前茶香' },
      { title: '芋泥麻薯紫米奥利奥奶绿', category: '手作奶茶', price: 22, prepHint: '手捣大荔芋泥配拉丝麻薯' },
      { title: '烤布蕾炙烤焦糖红茶拿铁', category: '手作奶茶', price: 21, prepHint: '喷枪微炙焦糖脆壳奶盖' },
      { title: '宇治千目抹茶红豆牛乳茶', category: '浓郁奶霜', price: 20, prepHint: '石磨微苦抹茶融合绵密红豆' },
      { title: '草莓大福碎奶盖乌龙冰沙', category: '浓郁奶霜', price: 23, prepHint: '新鲜草莓配糯米雪媚娘皮' },
      { title: '桑葚车厘子芝士奶霜冰茶', category: '浓郁奶霜', price: 22, prepHint: '紫红爆汁果粒搭咸香芝士' },
      { title: '生椰斑斓冻芒芒冰椰乳', category: '浓郁奶霜', price: 19, prepHint: '东南亚斑斓粉冻配厚椰乳' },
      { title: '金橘柠檬热姜茶暖冬杯', category: '温暖热饮', price: 16, prepHint: '鲜榨老姜汁配颗颗脆金橘' },
      { title: '红枣枸杞阿胶桂圆牛乳茶', category: '温暖热饮', price: 19, prepHint: '温润甜香 · 冬日暖手必选' },
      { title: '原叶冷泡高山乌龙纯茶杯', category: '纯茶原叶', price: 13, prepHint: '零糖零卡 · 茶韵清冽干净' },
      { title: '琥珀茉莉雪芽清香纯冰茶', category: '纯茶原叶', price: 13, prepHint: '五窨茉莉花茶 · 解渴清爽' },
    ],
  },
  {
    id: 'shop_midnight_diner',
    name: '火町深夜食堂',
    cuisine: '夜宵热煮',
    visual: 'hotpot',
    rating: '4.8',
    etaMinutes: 26,
    deliveryFee: 3,
    minOrder: 20,
    tagline: '温热关东煮 · 炭烤盐烧 · 深夜暖胃',
    discountTiers: [
      { threshold: 30, cut: 4 },
      { threshold: 58, cut: 8 },
    ],
    addons: [
      { title: '昆布汤煮溏心玉子一颗', price: 4 },
      { title: '厚切入味白萝卜两块', price: 5 },
      { title: '秘制黄芥末风味蘸料碟', price: 2 },
      { title: '烤海苔蟹柳脆手卷', price: 10 },
    ],
    dishes: [
      { title: '昆布高汤暖心关东煮全家福', category: '招牌热煮', price: 29, prepHint: '萝卜福袋魔芋丝配七种丸料' },
      { title: '香辣牛肚墨鱼丸关东煮锅', category: '招牌热煮', price: 33, prepHint: '红汤微辣暖身 · 附粉丝' },
      { title: '芝士年糕福袋海带结拼盘', category: '招牌热煮', price: 24, prepHint: '拉丝芝士年糕爆汁豆皮福袋' },
      { title: '黑毛猪五花寿喜烧一人锅', category: '暖心锅物', price: 44, prepHint: '甜酱油汤底配魔芋丝菌菇' },
      { title: '肥牛金针菇豆腐昆布锅', category: '暖心锅物', price: 42, prepHint: '配无菌生食级鸡蛋蘸碟' },
      { title: '奶油味噌三文鱼石狩小锅', category: '暖心锅物', price: 48, prepHint: '北海道风味浓汤配玉米土豆' },
      { title: '盐烤秋刀鱼配柠檬萝卜泥', category: '深夜烧物', price: 28, prepHint: '鱼皮酥焦多脂 · 去腥解腻' },
      { title: '酱烤鳗鱼蒲烧厚玉子饭', category: '深夜烧物', price: 49, prepHint: '活鳗刷秘制甜酱炭烤收汁' },
      { title: '炙烤鸡皮葱段鸡腿肉串拼', category: '深夜烧物', price: 26, prepHint: '盐烧炭火香气 · 四串现烤' },
      { title: '香烤杏鲍菇拼明太子西葫芦', category: '深夜烧物', price: 18, prepHint: '咸鲜微炙 · 鲜嫩多汁' },
      { title: '梅子紫苏海苔茶渍热泡饭', category: '主食饭团', price: 22, prepHint: '解酒暖胃 · 附咸酸梅干' },
      { title: '烤三文鱼松炭烤海苔三角团', category: '主食饭团', price: 14, prepHint: '表层涂酱烤出焦脆锅巴香' },
      { title: '猪软骨豚骨浓汤拉面碗', category: '主食饭团', price: 36, prepHint: '猪大骨熬八小时配木耳笋片' },
      { title: '蒜香铁板黄油炒乌冬面', category: '主食饭团', price: 28, prepHint: '撒飞舞木鱼花配海苔丝' },
      { title: '日式脆皮炸鸡块配柠檬角', category: '深夜小食', price: 21, prepHint: '姜蒜酱油腌制后脆炸' },
      { title: '焦香炸软骨拼毛豆盐水碗', category: '深夜小食', price: 20, prepHint: '鸡膝脆骨嘎吱作响' },
      { title: '芥末章鱼脆海苔下酒小碟', category: '深夜小食', price: 19, prepHint: '鲜脆微冲 · 深夜绝配' },
      { title: '温热清酒风味白桃乌龙饮', category: '食堂饮品', price: 11, prepHint: '不含酒精 · 果香温润' },
    ],
  },
  {
    id: 'shop_forest_bakery',
    name: '森畔烘焙工坊',
    cuisine: '蛋糕烘焙',
    visual: 'bakery',
    rating: '4.9',
    etaMinutes: 28,
    deliveryFee: 3,
    minOrder: 22,
    tagline: '当日现烤欧包 · 动物奶油手作切片',
    discountTiers: [{ threshold: 42, cut: 5 }],
    addons: [
      { title: '法式黄油原味小羊角一只', price: 7 },
      { title: '海盐开心果脆曲奇两片', price: 8 },
      { title: '不锈钢金色甜品叉勺一套', price: 2 },
      { title: '无糖冰美式浓缩咖啡液包', price: 6 },
    ],
    dishes: [
      { title: '宇治抹茶千层奶油切块蛋糕', category: '招牌蛋糕', price: 28, prepHint: '十八层可丽饼皮 · 入口即化' },
      { title: '海盐焦糖海绵脆可丽蛋糕', category: '招牌蛋糕', price: 29, prepHint: '咸甜焦糖流心配烤巴旦木碎' },
      { title: '浓郁双层巴斯克焦香芝士', category: '招牌蛋糕', price: 32, prepHint: '内芯半熟流心 · 奶酪醇厚' },
      { title: '栗子蒙布朗奶油塔切片', category: '招牌蛋糕', price: 31, prepHint: '法式糖渍栗泥配朗姆奶油' },
      { title: '新鲜红颜草莓动物奶油卷', category: '招牌蛋糕', price: 27, prepHint: '现切大颗草莓配轻盈戚风' },
      { title: '70%黑巧甘纳许熔岩小蛋糕', category: '招牌蛋糕', price: 30, prepHint: '微温浓浆可可 · 不腻口' },
      { title: '厚切北海道奶香吐司四片', category: '现烤面包', price: 22, prepHint: '拉丝柔软可直接手撕' },
      { title: '海盐芝士红豆碱水结面包', category: '现烤面包', price: 15, prepHint: '韧性麦香包裹甜而不腻蜜豆' },
      { title: '蒜香法式黄油酥脆法棍片', category: '现烤面包', price: 16, prepHint: '现烤焦香脆片 · 零食极佳' },
      { title: '黑麦核桃蔓越莓低糖欧包', category: '现烤面包', price: 24, prepHint: '大块烘烤核桃仁无油配方' },
      { title: '肉松咸蛋黄拉丝脆皮面包', category: '现烤面包', price: 18, prepHint: '海苔肉松裹满蛋黄流沙' },
      { title: '蜂巢千层黄油可颂两只装', category: '现烤面包', price: 20, prepHint: '法国发酵黄油 · 掉渣起酥' },
      { title: '伯爵红茶无花果司康两枚', category: '现烤面包', price: 19, prepHint: '配凝脂奶油与果酱小盒' },
      { title: '焦糖肉桂核桃酥脆肉桂卷', category: '现烤面包', price: 17, prepHint: '淡淡肉桂香气淋奶酪糖霜' },
      { title: '法式香草荚烤鸡蛋布丁杯', category: '小甜点盒', price: 16, prepHint: '底藏微苦焦糖液' },
      { title: '手挤原味香草卡仕达泡芙三个', category: '小甜点盒', price: 18, prepHint: '菠萝脆皮现点现挤内馅' },
      { title: '马斯卡彭浓酒香提拉米苏', category: '小甜点盒', price: 29, prepHint: '咖啡手指饼干分层浸泡' },
      { title: '冷泡玫瑰荔枝气泡乌龙饮', category: '烘焙佐饮', price: 14, prepHint: '搭配蛋糕清爽解甜' },
    ],
  },
  {
    id: 'shop_daylight_cafe',
    name: '白昼咖啡厅',
    cuisine: '精品咖啡',
    visual: 'coffee',
    rating: '4.9',
    etaMinutes: 22,
    deliveryFee: 3,
    minOrder: 18,
    tagline: '浅中烘SOE拼配 · 手冲冰滴 · 早午餐三明治',
    discountTiers: null, // 无满减优惠
    addons: [
      { title: '额外双倍浓缩咖啡液加浓', price: 4 },
      { title: '燕麦奶植物基基底替换', price: 3 },
      { title: '现烤核桃布朗尼迷你块', price: 9 },
      { title: '法式酥脆扁桃仁玛德琳', price: 8 },
    ],
    dishes: [
      { title: '冰镇鲜萃冷萃黑咖啡大杯', category: '黑咖冷萃', price: 22, prepHint: '耶加雪菲拼配 · 柑橘微酸' },
      { title: '冰博客海盐香草拿铁', category: '奶咖特调', price: 24, prepHint: '奶香绵滑回甜 · 丝绒口感' },
      { title: '生椰斑斓丝绒冰拿铁杯', category: '奶咖特调', price: 23, prepHint: '冷榨椰浆融合深烘意式浓缩' },
      { title: '澳白FlatWhite热鲜奶咖啡', category: '奶咖特调', price: 22, prepHint: '双份精萃浓缩配薄绵奶泡' },
      { title: '青柠西柚气泡冷萃美式', category: '特调风味', price: 25, prepHint: '清爽果酸唤醒午后精神' },
      { title: '接骨木花接白桃美式冰饮', category: '特调风味', price: 25, prepHint: '花果香与黑咖的清甜平衡' },
      { title: '肉桂燕麦脆脆热焦糖拿铁', category: '奶咖特调', price: 26, prepHint: '低卡燕麦奶配焦糖肉桂脆' },
      { title: '埃塞花魁手冲冰咖啡壶装', category: '黑咖冷萃', price: 32, prepHint: '莓果草莓风味 · 单品手冲' },
      { title: '哥伦比亚厌氧酒香冷滴瓶', category: '黑咖冷萃', price: 34, prepHint: '低温慢滴八小时风味集中' },
      { title: '脏咖啡Dirty浓郁冰博克', category: '奶咖特调', price: 24, prepHint: '冰牛奶直承热浓缩 · 分层喝' },
      { title: '薄荷冰川巧克力摩卡冰杯', category: '特调风味', price: 26, prepHint: '72%黑巧融合清凉鲜薄荷叶' },
      { title: '烟熏火鸡牛油果恰巴塔三明治', category: '咖啡轻食', price: 29, prepHint: '酥脆意式面包配蜂蜜芥末' },
      { title: '滑蛋帕玛森火腿碱水贝果', category: '咖啡轻食', price: 28, prepHint: '烘烤脆热贝果夹厚炒嫩蛋' },
      { title: '黑松露蘑菇煎蛋全麦可颂', category: '咖啡轻食', price: 31, prepHint: '奶香酥松配嫩滑欧姆蛋' },
      { title: '蓝莓酸奶奇亚籽脆燕麦杯', category: '咖啡轻食', price: 21, prepHint: '希腊厚酸奶配烤枫糖燕麦片' },
      { title: '浓郁榛子可可千层酥蛋挞', category: '咖啡配点', price: 14, prepHint: '咬下酥脆千层酥皮配滑馅' },
      { title: '柠檬糖霜湿润磅蛋糕切片', category: '咖啡配点', price: 18, prepHint: '酸甜鲜柠檬皮屑糖衣' },
      { title: '冰蜜桃红玉乌龙无咖冷茶', category: '无咖饮品', price: 19, prepHint: '适合晚间不想摄取咖啡因' },
    ],
  },
  {
    id: 'shop_sichuan_maocai',
    name: '蜀香麻辣冒菜铺',
    cuisine: '川味冒菜',
    visual: 'hotpot',
    rating: '4.8',
    etaMinutes: 26,
    deliveryFee: 2,
    minOrder: 20,
    tagline: '老油红汤现烫 · 鲜脆毛肚鸭肠',
    discountTiers: [
      { threshold: 32, cut: 5 },
      { threshold: 56, cut: 10 },
      { threshold: 88, cut: 18 },
    ],
    addons: [
      { title: '脆爽鲜切千层肚一份', price: 12 },
      { title: '手工现炸豆皮油条卷', price: 5 },
      { title: '劲道四川宽粉条加份', price: 4 },
      { title: '地道成都冰红糖冰粉', price: 8 },
    ],
    dishes: [
      { title: '蜀香红油千层肚牛肉冒菜锅', category: '经典冒菜', price: 38, prepHint: '内含肥牛脆肚藕片土豆莲藕' },
      { title: '成都麻酱干拌牛杂冒菜钵', category: '经典冒菜', price: 36, prepHint: '香浓花生芝麻酱 · 少汤更入味' },
      { title: '老妈蹄花白汤炖煮冒菜碗', category: '经典冒菜', price: 39, prepHint: '乳白浓郁大骨汤配雪豆青菜' },
      { title: '金汤酸菜鱼片鲜嫩冒菜锅', category: '经典冒菜', price: 37, prepHint: '无刺黑鱼片配爽脆金针菇' },
      { title: '藤椒鲜鸡腿肉脆笋冒菜碗', category: '经典冒菜', price: 33, prepHint: '现熬青花椒油清香鲜麻' },
      { title: '极品黑毛肚鸭肠双脆加辣锅', category: '荤菜加料', price: 46, prepHint: '七上八下现烫脆嫩不老' },
      { title: '澳洲谷饲雪花肥牛满肉冒菜', category: '荤菜加料', price: 41, prepHint: '纯肉双倍分量超满足' },
      { title: '麻辣嫩滑巴沙鱼片虾滑锅', category: '荤菜加料', price: 42, prepHint: '鲜打青虾滑配嫩滑鱼柳' },
      { title: '四川经典午餐肉小酥肉冒菜', category: '荤菜加料', price: 34, prepHint: '香软淀粉火腿配现炸酥肉' },
      { title: '川式香肠嫩鸭血豆花冒菜碗', category: '荤菜加料', price: 35, prepHint: '嫩滑鸭血吸满红油辣汁' },
      { title: '乐山钵钵鸡藤椒冷串串12串', category: '冷锅串串', price: 30, prepHint: '鸡爪郡肝土豆海带满浸鲜汁' },
      { title: '红油脆藕片黑木耳冷串串', category: '冷锅串串', price: 24, prepHint: '白芝麻红油香辣开胃' },
      { title: '手工鲜熬老红糖花生冰粉', category: '解辣甜品', price: 11, prepHint: '冰爽糍粑醪糟山楂碎' },
      { title: '四川现炸麻辣狼牙土豆条', category: '川味小吃', price: 13, prepHint: '折耳根葱花辣椒面香拌' },
      { title: '红油鲜虾肉抄手十二只', category: '川味主食', price: 24, prepHint: '秘制复制甜红油配葱花' },
      { title: '宜宾碎米芽菜燃面干拌碗', category: '川味主食', price: 18, prepHint: '花生碎配老字号芽菜' },
      { title: '椒麻凉拌手撕藤椒鸭掌盘', category: '川味小吃', price: 22, prepHint: '脱骨Q弹爽脆下饭' },
      { title: '冰镇青提椰果鲜豆奶瓶装', category: '解辣饮品', price: 8, prepHint: '柔和解辣不刺激胃' },
    ],
  },
  {
    id: 'shop_busan_bibimbap',
    name: '釜山石锅拌饭屋',
    cuisine: '韩式料理',
    visual: 'korean',
    rating: '4.8',
    etaMinutes: 28,
    deliveryFee: 3,
    minOrder: 22,
    tagline: '焦脆锅巴拌饭 · 嫩豆腐锅 · 脆炸甜辣鸡',
    discountTiers: [
      { threshold: 36, cut: 4 },
      { threshold: 62, cut: 8 },
    ],
    addons: [
      { title: '现腌脆爽辣白菜泡菜小盒', price: 4 },
      { title: '流心金黄太阳煎蛋一个', price: 3.5 },
      { title: '紫菜碎香油拌海苔小包', price: 3 },
      { title: '韩式冰镇白葡萄果肉汁', price: 6 },
    ],
    dishes: [
      { title: '招牌釜山雪花肥牛石锅拌饭', category: '拌饭系列', price: 36, prepHint: '配六色时蔬 · 另附甜辣拌饭酱' },
      { title: '黑椒烤五花肉双拼石锅饭', category: '拌饭系列', price: 38, prepHint: '焦香厚切五花配泡菜萝卜丝' },
      { title: '炭烤脆皮辣鸡腿排拌饭碗', category: '拌饭系列', price: 34, prepHint: '烤汁拌饭超下饭 · 配玉米粒' },
      { title: '芝士瀑布泡菜肥牛石锅拌饭', category: '拌饭系列', price: 41, prepHint: '浓郁拉丝芝士裹满热米饭' },
      { title: '香煎鳗鱼照烧流心蛋拌饭', category: '拌饭系列', price: 46, prepHint: '厚嫩鳗鱼配爽脆海苔丝' },
      { title: '辣白菜嫩豆腐海鲜大酱汤锅', category: '热汤火锅', price: 33, prepHint: '大虾蛤蜊嫩豆腐 · 配白米饭' },
      { title: '韩式传统部队辛拉面热锅', category: '热汤火锅', price: 42, prepHint: '火腿肠芝士年糕辣白菜满锅' },
      { title: '参鸡汤半只嫩鸡糯米滋补煲', category: '热汤火锅', price: 49, prepHint: '清鲜鸡汤配红枣板栗糯米' },
      { title: '韩式甜辣蒜香炸鸡中翅八只', category: '脆皮炸鸡', price: 34, prepHint: '双拼酱汁裹脆 · 附腌白萝卜' },
      { title: '蜂蜜黄油撒粉脆皮炸鸡块', category: '脆皮炸鸡', price: 33, prepHint: '咸甜酥香奶酪粉风味' },
      { title: '芝士拉丝韩式甜辣炒年糕条', category: '韩式小吃', price: 24, prepHint: '鱼饼片配水煮蛋糯叽叽' },
      { title: '海鲜韭菜脆边煎饼一份', category: '韩式小吃', price: 26, prepHint: '鱿鱼须虾仁配特调酱油醋' },
      { title: '金枪鱼沙拉牛油果紫菜包饭', category: '韩式小吃', price: 22, prepHint: '扎实十块切卷 · 脆黄萝卜条' },
      { title: '烤五花肉辣白菜生菜包肉盘', category: '韩式热菜', price: 44, prepHint: '配蒜片青椒圈及包饭酱' },
      { title: '韩式铁板辣炒八爪鱼五花肉', category: '韩式热菜', price: 47, prepHint: '鲜脆小章鱼配Q弹年糕条' },
      { title: '冷面冰沙梨丝牛肉汤荞麦面', category: '冷面主食', price: 29, prepHint: '带碎冰酸甜牛肉清汤' },
      { title: '芝麻油拌海带芽爽口小菜碟', category: '韩式小吃', price: 9, prepHint: '爽滑鲜美解腻开胃' },
      { title: '釜山鲜橙蜂蜜柚子冰气泡茶', category: '韩式饮品', price: 14, prepHint: '真实柚子皮果酱调制' },
    ],
  },
  {
    id: 'shop_canton_dimsum',
    name: '荔枝湾早茶点心坊',
    cuisine: '广式早茶',
    visual: 'dimsum',
    rating: '4.9',
    etaMinutes: 27,
    deliveryFee: 3,
    minOrder: 22,
    tagline: '全天现蒸虾饺皇 · 蜜汁叉烧 · 绵滑生滚粥',
    discountTiers: null, // 无满减优惠
    addons: [
      { title: '广式香酥炸油条一根', price: 4 },
      { title: '秘制XO海鲜微辣蘸酱小盒', price: 5 },
      { title: '清脆蒜蓉油淋白灼菜心', price: 9 },
      { title: '冰镇冻港式锡兰奶茶袋装', price: 11 },
    ],
    dishes: [
      { title: '晶莹水晶鲜虾饺皇四只蒸笼', category: '现蒸点心', price: 28, prepHint: '每只包入三颗脆弹整虾仁' },
      { title: '蟹籽鲜肉黑豚烧卖皇四只', category: '现蒸点心', price: 26, prepHint: '香菇手切肉粒顶部点缀蟹籽' },
      { title: '酱皇豉汁蒸凤爪软糯一份', category: '现蒸点心', price: 24, prepHint: '一抿脱骨虎皮酱香入味' },
      { title: '蒜香陈皮豉汁蒸排骨笼', category: '现蒸点心', price: 27, prepHint: '芋头垫底吸收排骨鲜香汁' },
      { title: '蜜汁肥瘦相间烤叉烧包三个', category: '现蒸点心', price: 18, prepHint: '雪白松软老面开花包子皮' },
      { title: '黄金流沙咸蛋黄奶黄包三只', category: '现蒸点心', price: 20, prepHint: '掰开即流浓香咸蛋黄沙' },
      { title: '脆皮金网鲜虾红米肠粉', category: '肠粉米品', price: 29, prepHint: '外滑内脆包裹整虾配花生酱' },
      { title: '传统鸡蛋碎牛肉石磨拉肠', category: '肠粉米品', price: 22, prepHint: '米浆薄透滑嫩配甜酱油' },
      { title: '干炒滑牛肉脆豆芽广式河粉', category: '肠粉米品', price: 32, prepHint: '猛火快炒镬气十足不粘连' },
      { title: '明炉挂炉蜜汁脆皮烧鹅饭', category: '烧腊煲仔', price: 46, prepHint: '皮脆肉香配冰梅酱小盒' },
      { title: '广式腊味双拼焦香煲仔饭', category: '烧腊煲仔', price: 38, prepHint: '东莞腊肠腊肉淋秘制豉油' },
      { title: '滑蛋叉烧肉嫩双拼饭盒', category: '烧腊煲仔', price: 35, prepHint: '软嫩半熟滑蛋盖厚切叉烧' },
      { title: '荔湾艇仔料足绵滑生滚粥', category: '广式绵粥', price: 24, prepHint: '鱼片瘦肉鱿鱼丝配炸花生' },
      { title: '皮蛋瘦肉瑶柱慢熬浓粥碗', category: '广式绵粥', price: 21, prepHint: '米花熬至融化鲜香暖胃' },
      { title: '老火雪梨海底椰炖排骨例汤', category: '广式绵粥', price: 26, prepHint: '清润回甘去燥不油腻' },
      { title: '香煎腊味萝卜糕四块装', category: '广式煎炸', price: 18, prepHint: '外焦里软带白萝卜清甜' },
      { title: '酥皮24层港式蛋挞三只', category: '广式甜点', price: 19, prepHint: '酥脆挞底摇晃颤动滑嫩奶冻' },
      { title: '桂花马蹄爽清甜陈皮糖水', category: '广式甜点', price: 14, prepHint: '脆爽马蹄粒配清淡马蹄露' },
    ],
  },
  {
    id: 'shop_izakaya',
    name: '夜市炭烤居酒屋',
    cuisine: '炭火烧鸟',
    visual: 'izakaya',
    rating: '4.8',
    etaMinutes: 29,
    deliveryFee: 3,
    minOrder: 24,
    tagline: '备长炭现烤鸡肉串 · 酥炸天妇罗 · 深夜串烧',
    discountTiers: null, // 无满减优惠
    addons: [
      { title: '盐烤香甜厚切片玉米一串', price: 6 },
      { title: '冰镇柠檬爽口醋渍黄瓜段', price: 8 },
      { title: '特调七味粉美乃滋蘸料盒', price: 2 },
      { title: '冰爽朝日零酒精麦芽黑啤味饮', price: 10 },
    ],
    dishes: [
      { title: '备长炭烤京葱鸡腿肉串两串', category: '炭烤烧鸟', price: 18, prepHint: '大葱甜脆鸡肉多汁炭火香' },
      { title: '现烤焦香脆皮鸡胗鸡心双串', category: '炭烤烧鸟', price: 17, prepHint: '爽脆弹牙 · 撒海盐胡椒粉' },
      { title: '手打鸡肉棒配无菌生鸡蛋黄', category: '炭烤烧鸟', price: 22, prepHint: '鸡肉末拌入脆骨蘸浓甜酱' },
      { title: '炙烤明太子紫苏鸡胸肉串', category: '炭烤烧鸟', price: 19, prepHint: '清香紫苏包裹咸鲜明太子' },
      { title: '香烤黑猪五花肉小番茄串', category: '炭烤烧鸟', price: 20, prepHint: '爆汁小番茄中和五花油脂' },
      { title: '黄油酱油炭烤牛舌厚切片', category: '炭烤烧鸟', price: 38, prepHint: 'Q弹脆嫩牛舌根 · 配青柠' },
      { title: '炙烤焦糖鹅肝配脆法棍两枚', category: '炭烤烧鸟', price: 48, prepHint: '入口即化浓香配甜莓酱' },
      { title: '现炸脆浆章鱼小丸子六颗装', category: '夜宵小食', price: 20, prepHint: '大块章鱼脚撒海量木鱼花' },
      { title: '蒜香椒盐炸鸡膝软骨小篮', category: '夜宵小食', price: 22, prepHint: '脆爽下酒菜 · 附鲜柠檬片' },
      { title: '蟹肉棒干贝玉子厚烧蛋卷', category: '夜宵小食', price: 21, prepHint: '四层蓬松蛋卷挤明太子酱' },
      { title: '酥脆天妇罗大虾拼香菇盛合', category: '天妇罗物', price: 34, prepHint: '薄脆面衣配萝卜泥天妇罗汁' },
      { title: '香酥炸竹荚鱼排配塔塔酱', category: '天妇罗物', price: 26, prepHint: '外酥内嫩无刺海鱼肉' },
      { title: '辣白菜海鲜铁板炒烧乌冬', category: '热腾主食', price: 31, prepHint: '弹牙面条裹紧焦香酱汁' },
      { title: '肥牛温泉蛋寿喜汁烧肉饭', category: '热腾主食', price: 36, prepHint: '戳破流心蛋拌浓汁米饭' },
      { title: '炙烧三文鱼鹅肝散寿司饭', category: '热腾主食', price: 48, prepHint: '喷火枪微炙出油脂焦香' },
      { title: '冰鲜甜虾北极贝刺身小拼盘', category: '冰鲜刺身', price: 45, prepHint: '配现磨山葵泥及冰袋保鲜' },
      { title: '盐水清煮带荚毛豆大份盒', category: '夜宵小食', price: 12, prepHint: '清爽解腻基础下酒小豆' },
      { title: '熊本冰酿白桃无醇碳酸清饮', category: '气泡特饮', price: 15, prepHint: '清冽桃香气泡感充足' },
    ],
  },
  {
    id: 'shop_sushi_omakase',
    name: '浅草握寿司专卖店',
    cuisine: '日料寿司',
    visual: 'sushi',
    rating: '4.9',
    etaMinutes: 29,
    deliveryFee: 4,
    minOrder: 28,
    tagline: '每日现切刺身 · 手握醋饭 · 脆海苔手卷',
    discountTiers: [{ threshold: 55, cut: 6 }],
    addons: [
      { title: '海胆鱼籽小茶碗蒸蛋杯', price: 14 },
      { title: '中华爽脆海草芝麻沙拉', price: 8 },
      { title: '现磨山葵泥加购一份', price: 3 },
      { title: '玄米焙香无糖热大麦茶', price: 6 },
    ],
    dishes: [
      { title: '挪威厚切三文鱼腩握四贯', category: '经典握寿司', price: 38, prepHint: '肥美雪花纹理 · 现点现握' },
      { title: '焦糖炙烤三文鱼芝士握四贯', category: '经典握寿司', price: 40, prepHint: '蛋黄酱芝士片炙烤微焦' },
      { title: '黑松露左口鱼裙边炙烧三贯', category: '经典握寿司', price: 44, prepHint: '油脂丰盈入口即化' },
      { title: '甜虾鲜贝金枪鱼中腹五贯拼', category: '经典握寿司', price: 58, prepHint: '主厨当日鲜切拼盘' },
      { title: '蒲烧鳗鱼大虾手握四贯组合', category: '经典握寿司', price: 39, prepHint: '浓郁甜鳗鱼酱刷表面' },
      { title: '牛油果鳗鱼加州反卷八粒', category: '创意卷物', price: 34, prepHint: '裹满橙亮飞鱼籽 · 爽脆黄瓜' },
      { title: '炸虾天妇罗芒果龙卷八粒', category: '创意卷物', price: 36, prepHint: '脆虾配鲜甜芒果片' },
      { title: '蟹肉棒玉米鲜虾军舰六枚', category: '创意卷物', price: 28, prepHint: '奶香蟹肉泥配爆脆海苔' },
      { title: '三文鱼牛油果波奇海鲜饭', category: '刺身盖饭', price: 48, prepHint: '配毛豆芒果青瓜醋饭碗' },
      { title: '金枪鱼碎葱花温泉蛋盖饭', category: '刺身盖饭', price: 46, prepHint: '细腻红肉搭配脆紫菜' },
      { title: '火炙五品海鲜盖饭豪华碗', category: '刺身盖饭', price: 59, prepHint: '三文鱼带子蟹柳星鳗' },
      { title: '烤脆海苔大脂金枪鱼手卷', category: '现做手卷', price: 26, prepHint: '紫菜分开防潮包装保持脆度' },
      { title: '海胆三文鱼籽双鲜军舰两枚', category: '精品加点', price: 42, prepHint: '清甜马粪海胆配咸香鱼籽' },
      { title: '极上厚切挪威三文鱼刺身八片', category: '冰鲜刺身', price: 52, prepHint: '附紫苏叶白萝卜丝冰袋' },
      { title: '甜虾北极贝金枪鱼刺身拼盘', category: '冰鲜刺身', price: 64, prepHint: '清冽甘甜海鲜切片组合' },
      { title: '日式鲜虾蛤蜊海苔味增热汤', category: '暖胃汤品', price: 14, prepHint: '信州赤味噌加嫩豆腐粒' },
      { title: '日式玉子烧厚切蜂蜜蛋卷', category: '小食副菜', price: 15, prepHint: '凉食清甜嫩滑四片' },
      { title: '静冈无糖冰玄米绿茶瓶装', category: '日料佐饮', price: 10, prepHint: '清淡米香中和生食味蕾' },
    ],
  },
  {
    id: 'shop_burger_joint',
    name: '黑铁美式汉堡屋',
    cuisine: '美式汉堡',
    visual: 'burger',
    rating: '4.7',
    etaMinutes: 25,
    deliveryFee: 3,
    minOrder: 20,
    tagline: '现煎手拍纯牛肉饼 · 脆皮粗薯 · 秘制酱汁',
    discountTiers: [
      { threshold: 35, cut: 4 },
      { threshold: 65, cut: 9 },
    ],
    addons: [
      { title: '粗切带皮现炸海盐大薯条', price: 12 },
      { title: '香脆炸鸡洋葱圈六只拼盒', price: 11 },
      { title: '烟熏培根片额外加层一份', price: 6 },
      { title: '冰爽原味柠檬可乐大罐装', price: 6 },
    ],
    dishes: [
      { title: '双层焦香手拍纯牛肉堡', category: '手拍牛肉堡', price: 42, prepHint: '200克澳洲牛肉配车打芝士' },
      { title: '黑松露野菌芝士厚牛肉堡', category: '手拍牛肉堡', price: 45, prepHint: '现炒口蘑碎融合松露沙拉酱' },
      { title: '烟熏厚切培根烤菠萝牛堡', category: '手拍牛肉堡', price: 44, prepHint: '多汁炙烤凤梨片解腻增香' },
      { title: '墨西哥风味辣牛肉辣椒芝士堡', category: '手拍牛肉堡', price: 41, prepHint: '酸辣辣椒圈配浓郁玉米片碎' },
      { title: '花生酱脆培根经典复古牛堡', category: '手拍牛肉堡', price: 43, prepHint: '颗粒香浓花生酱遇上焦糖洋葱' },
      { title: '酥脆脆皮辣鸡腿多汁汉堡', category: '鸡肉汉堡', price: 32, prepHint: '去骨鸡腿整块腌制脆炸' },
      { title: '蜂蜜芥末炸鸡胸牛油果堡', category: '鸡肉汉堡', price: 34, prepHint: '软嫩鲜牛油果泥配生菜番茄' },
      { title: '手撕烤猪肩肉烟熏烧烤堡', category: '特色汉堡', price: 37, prepHint: '慢烤八小时手撕肉丝配酸椰菜' },
      { title: '香煎大虾排塔塔酱酥脆堡', category: '特色汉堡', price: 38, prepHint: '整只鲜虾仁可见弹牙肉排' },
      { title: '芝士牛肉酱热狗脆香肠卷', category: '热点热狗', price: 28, prepHint: '爆汁德式烤肠淋肉酱拉丝芝士' },
      { title: '水牛城酸辣脆炸鸡翅六个装', category: '炸鸡小吃', price: 29, prepHint: '配清爽蓝纹芝士蔬菜蘸酱' },
      { title: '香酥无骨炸鸡米花大份桶', category: '炸鸡小吃', price: 24, prepHint: '喀嚓酥香外壳配甜辣鸡酱' },
      { title: '墨西哥牛肉酱芝士玉米脆片', category: '炸鸡小吃', price: 26, prepHint: '酥脆玉米片蘸酸奶油番茄莎莎' },
      { title: '拉丝马苏里拉炸芝士棒五根', category: '炸鸡小吃', price: 22, prepHint: '香脆面包糠包裹整条软奶酪' },
      { title: '海盐松露油风味细薯条碗', category: '炸鸡小吃', price: 18, prepHint: '炸至酥脆趁热拌撒帕玛森粉' },
      { title: '烤玉米甜豌豆凉拌卷心菜杯', category: '清爽配菜', price: 12, prepHint: '美式经典Coleslaw脆口解腻' },
      { title: '奥利奥曲奇浓香香草奶昔', category: '美式奶昔', price: 22, prepHint: '浓稠牛乳冰沙拌酥饼碎' },
      { title: '鲜榨青柠薄荷莫吉托气泡水', category: '清爽特饮', price: 16, prepHint: '零酒精 · 气泡冰透清爽' },
    ],
  },
  {
    id: 'shop_thai_kitchen',
    name: '清迈酸辣泰厨坊',
    cuisine: '东南亚菜',
    visual: 'seafood',
    rating: '4.8',
    etaMinutes: 28,
    deliveryFee: 3,
    minOrder: 22,
    tagline: '现熬冬阴功汤 · 炭烤猪颈肉 · 香浓黄咖喱',
    discountTiers: [{ threshold: 40, cut: 5 }],
    addons: [
      { title: '泰式鲜柠檬鱼露小米辣碟', price: 2 },
      { title: '泰国香米茉莉蒸米饭一碗', price: 4 },
      { title: '现炸酥脆虾片迷你袋', price: 6 },
      { title: '冰鲜泰式手标绿奶茶袋装', price: 12 },
    ],
    dishes: [
      { title: '皇室大头虾冬阴功酸辣汤锅', category: '泰式热汤', price: 48, prepHint: '南姜香茅柠檬叶熬浓椰浆红汤' },
      { title: '清甜椰奶鸡肉南姜汤碗', category: '泰式热汤', price: 38, prepHint: '柔和椰香微酸完全不呛辣' },
      { title: '碳烤脆边泰式猪颈肉饭', category: '泰式盖饭', price: 39, prepHint: '切片肥瘦均匀配泰式酸辣蘸水' },
      { title: '打抛罗勒叶碎牛肉煎蛋饭', category: '泰式盖饭', price: 34, prepHint: '大火急炒碎牛末配脆边太阳蛋' },
      { title: '黄咖喱软壳蟹大虾滑蛋饭', category: '泰式盖饭', price: 52, prepHint: '咖喱裹蛋液香浓配香米饭' },
      { title: '青咖喱嫩鸡肉茄子笋片饭', category: '泰式盖饭', price: 36, prepHint: '鲜青椒椰浆微甜带着香茅辣' },
      { title: '热带鲜菠萝腰果肉松炒饭', category: '泰式炒饭', price: 35, prepHint: '粒粒分明大虾仁配脆腰果' },
      { title: '泰式鲜虾仁酸甜炒金边粉', category: '炒粉米线', price: 34, prepHint: '罗望子酱配碎花生韭菜芽菜' },
      { title: '冬阴功海鲜大虾妈妈面煲', category: '炒粉米线', price: 36, prepHint: '大虾鱿鱼蛤蜊蛋配浓酸汤底' },
      { title: '泰式凉拌青木瓜脆虾干沙拉', category: '开胃凉拌', price: 24, prepHint: '现捣青木瓜丝酸辣爽口' },
      { title: '酸辣柠檬无骨凤爪海鲜碗', category: '开胃凉拌', price: 28, prepHint: '百香果鲜柠泡透脆嫩脱骨爪' },
      { title: '金黄香脆金钱虾饼四枚装', category: '泰式炸物', price: 32, prepHint: '手打纯虾肉饼配泰式甜梅酱' },
      { title: '香兰叶包碳烤嫩鸡块五份', category: '泰式炸物', price: 29, prepHint: '带淡淡草本清香不干柴' },
      { title: '泰式炭烤沙爹鸡肉串六串', category: '泰式炸物', price: 26, prepHint: '配浓香现磨花生沙爹酱' },
      { title: '飞天蒜蓉虾酱空心菜小炒', category: '蔬菜时蔬', price: 22, prepHint: '猛火快炒保留脆嫩菜梗' },
      { title: '泰国芒果三色糯米饭甜品盒', category: '椰浆甜品', price: 28, prepHint: '现切甜芒果配咸椰浆饭' },
      { title: '西米椰汁马蹄千层糕四块', category: '椰浆甜品', price: 16, prepHint: 'Q弹浓椰奶香清凉滑爽' },
      { title: '手标炼奶泰式橘红冰奶茶', category: '泰式特饮', price: 14, prepHint: '经典浓郁焦糖炼乳茶韵' },
    ],
  },
  {
    id: 'shop_salad_green',
    name: '微风轻食能量屋',
    cuisine: '轻食沙拉',
    visual: 'salad',
    rating: '4.9',
    etaMinutes: 23,
    deliveryFee: 2,
    minOrder: 18,
    tagline: '低卡低脂高蛋白 · 冷链每日鲜切鲜蔬',
    discountTiers: null, // 无满减优惠
    addons: [
      { title: '低温慢煮鸡胸加片80克', price: 9 },
      { title: '水煮剥壳流心蛋两颗装', price: 5 },
      { title: '烘焙混合坚果奇亚籽包', price: 4 },
      { title: '冷压羽衣甘蓝青苹果汁', price: 13 },
    ],
    dishes: [
      { title: '照烧三文鱼牛油果藜麦碗', category: '暖谷物碗', price: 46, prepHint: '高蛋白低GI · 配和风烘焙芝麻酱' },
      { title: '黑胡椒嫩烤牛排糙米能量碗', category: '暖谷物碗', price: 44, prepHint: '烤南瓜西蓝花玉米配黑醋汁' },
      { title: '罗勒慢煮鸡胸甜玉米藜麦碗', category: '暖谷物碗', price: 32, prepHint: '鸡肉嫩滑不柴 · 约380千卡' },
      { title: '香煎鲜虾贝贝南瓜杂粮饭盒', category: '暖谷物碗', price: 36, prepHint: '粉糯板栗南瓜配红腰豆生菜' },
      { title: '法式油封鸭腿蘑菇荞麦面碗', category: '暖谷物碗', price: 42, prepHint: '无油清炒杏鲍菇配全麦荞麦' },
      { title: '地中海菲达奶酪鹰嘴豆沙拉', category: '鲜脆沙拉', price: 30, prepHint: '橄榄小番茄黄瓜配柠檬油醋' },
      { title: '炙烤鸡肉培根经典凯撒沙拉', category: '鲜脆沙拉', price: 33, prepHint: '现烤全麦面包粒配罗马生菜' },
      { title: '烟熏三文鱼水波蛋羽衣沙拉', category: '鲜脆沙拉', price: 45, prepHint: '爽脆羽衣甘蓝配酸奶莳萝酱' },
      { title: '蟹柳芒果虾仁和风凉拌沙律', category: '鲜脆沙拉', price: 35, prepHint: '清新香甜鲜果遇上Q弹虾仁' },
      { title: '全麦鸡胸牛油果滑蛋卷饼', category: '全麦卷饼', price: 27, prepHint: '薄软全麦卷紧裹丰富内馅' },
      { title: '烟熏牛肉芝麻菜芝士帕尼尼', category: '全麦卷饼', price: 31, prepHint: '压烤焦香斜切方便拿取' },
      { title: '全麦黑椒金枪鱼玉米脆吐司', category: '全麦卷饼', price: 24, prepHint: '零反式脂肪轻卡高蛋白早餐' },
      { title: '高蛋白鲜打鸡胸西兰花浓汤', category: '轻食热汤', price: 19, prepHint: '零淡奶油配方温润浓稠' },
      { title: '番茄红扁豆杂蔬低脂热浓汤', category: '轻食热汤', price: 18, prepHint: '高膳食纤维饱腹暖胃' },
      { title: '隔夜酸奶奇亚籽莓果罐', category: '健康代餐', price: 22, prepHint: '零蔗糖酸奶分层黑莓蓝莓' },
      { title: '无油烤红薯条紫薯脆条拼盒', category: '轻食加餐', price: 15, prepHint: '天然甘甜烤制零负担零嘴' },
      { title: '鲜切火龙果橙子奇异果双拼盒', category: '鲜切果盒', price: 20, prepHint: '现切直装补充每日维C' },
      { title: '冷压红菜头草莓甜橙鲜果饮', category: '冷压果蔬', price: 16, prepHint: '不加一滴水纯鲜榨果蔬汁' },
    ],
  },
  {
    id: 'shop_congee_pot',
    name: '老火砂锅粥与点心',
    cuisine: '暖胃砂锅粥',
    visual: 'congee',
    rating: '4.8',
    etaMinutes: 29,
    deliveryFee: 2,
    minOrder: 18,
    tagline: '现点现熬绵密白粥 · 潮汕海鲜砂锅 · 佐粥小碟',
    discountTiers: [{ threshold: 30, cut: 3 }],
    addons: [
      { title: '潮汕老菜脯榄菜拌粥碟', price: 4 },
      { title: '金黄香酥脆炸小油条段', price: 5 },
      { title: '红油脆拌萝卜干小碟', price: 4 },
      { title: '鲜磨微糖香浓现磨热豆浆', price: 6 },
    ],
    dishes: [
      { title: '潮汕鲜活基围虾干贝砂锅粥', category: '招牌海鲜粥', price: 42, prepHint: '现开鲜虾入锅 · 冬菜葱花提鲜' },
      { title: '青蟹膏黄瑶柱鲜味绵砂锅粥', category: '招牌海鲜粥', price: 56, prepHint: '整只嫩青蟹炖煮满锅鲜黄' },
      { title: '黑鱼片姜丝香菜滚鲜生粥', category: '生滚绵粥', price: 29, prepHint: '鲜滑无刺鱼片出锅前烫熟' },
      { title: '香菇滑鸡肉干贝暖胃砂锅粥', category: '生滚绵粥', price: 27, prepHint: '鲜嫩鸡腿丁配花菇厚片' },
      { title: '嫩牛肉窝蛋姜丝养生绵粥', category: '生滚绵粥', price: 28, prepHint: '热粥烫熟流心嫩滑鸡蛋' },
      { title: '猪肝瘦肉粉肠及第状元粥', category: '生滚绵粥', price: 26, prepHint: '处理干净爽嫩零异味' },
      { title: '金银南瓜小米红枣养颜甜粥', category: '清润甜粥', price: 18, prepHint: '软糯绵滑适合清淡胃口' },
      { title: '咸蛋肉末青菜碎清爽白粥锅', category: '清润甜粥', price: 19, prepHint: '简单家常暖心米香扑鼻' },
      { title: '酱爆潮汕手工脆鱼丸粿条汤', category: '潮汕主食', price: 26, prepHint: '清淡鲜美配炸蒜酥与紫菜' },
      { title: '沙茶酱牛肉拌弹牙潮汕粿条', category: '潮汕主食', price: 30, prepHint: '特调浓香沙茶裹满滑粿条' },
      { title: '金黄脆皮酥炸普宁嫩豆腐块', category: '佐粥小菜', price: 16, prepHint: '外脆内嫩像果冻般蘸韭菜盐水' },
      { title: '五香卤鹅翅拼卤豆腐干拼盘', category: '佐粥小菜', price: 28, prepHint: '澄海陈年老卤慢浸入味' },
      { title: '蚝烙金黄酥脆海蛎鸡蛋煎饼', category: '佐粥小菜', price: 26, prepHint: '小鲜海蛎配番薯粉香煎蘸鱼露' },
      { title: '潮汕牛肉丸炸腐竹拼海带结', category: '佐粥小菜', price: 22, prepHint: '多汁弹牙肉丸 · 清汤浸煮' },
      { title: '葱油爆炒花蛤嫩海鲜小碟', category: '佐粥小菜', price: 24, prepHint: '肥美无沙爆炒香辣鲜嫩' },
      { title: '红桃粿煎香双拼芋泥粿盒', category: '传统茶粿', price: 16, prepHint: '香糯外皮内含香菇虾米糯米' },
      { title: '黑芝麻核桃香浓暖胃糊碗', category: '甜品糊汤', price: 14, prepHint: '石磨现熬香滑浓稠' },
      { title: '潮汕清心苦瓜柠檬甘草水果饮', category: '解腻茶饮', price: 12, prepHint: '爽脆凉瓜酸甜开胃去火' },
    ],
  },
  {
    id: 'shop_taiwan_bento',
    name: '巷口古早味台铁便当',
    cuisine: '台湾料理',
    visual: 'rice_bowl',
    rating: '4.9',
    etaMinutes: 23,
    deliveryFee: 2,
    minOrder: 18,
    tagline: '手切黑金卤肉 · 香酥现炸鸡排 · 手工盐酥鸡',
    discountTiers: null, // 无满减优惠
    addons: [
      { title: '古早味老卤入味油豆腐两块', price: 4 },
      { title: '卤香入味圆滚大贡丸两颗', price: 5 },
      { title: '台式脆爽甜酸泡菜一小碟', price: 4 },
      { title: '冰镇古早味焦香冬瓜露杯', price: 7 },
    ],
    dishes: [
      { title: '招牌黑金手切卤肉控肉便当', category: '招牌便当', price: 32, prepHint: '肥而不腻胶质满满配酸菜卤蛋' },
      { title: '夜市比脸大酥炸香鸡排饭盒', category: '招牌便当', price: 34, prepHint: '甘梅地瓜粉外衣脆酥多汁' },
      { title: '古早味现卤大排骨台铁便当', category: '招牌便当', price: 33, prepHint: '先炸后卤厚猪排配高丽菜丝' },
      { title: '台南香煎无刺虱目鱼肚便当', category: '招牌便当', price: 42, prepHint: '鱼肚脂香滑嫩配柠檬胡椒盐' },
      { title: '九层塔三杯鸡腿块砂锅便当', category: '招牌便当', price: 36, prepHint: '麻油老姜米酒焖出浓郁罗勒香' },
      { title: '香肠油葱鸡丝双拼古早饭盒', category: '招牌便当', price: 31, prepHint: '台湾爆汁黑猪肉肠切片' },
      { title: '台湾经典红烧半筋半肉牛肉面', category: '面汤小食', price: 38, prepHint: '宽汤挂汁配酸菜大把葱花' },
      { title: '大肠鲜蚵仔手工面线热碗', category: '面汤小食', price: 26, prepHint: '卤香大肠配乌醋蒜泥香菜' },
      { title: '新竹清甜炒米粉配手工贡丸汤', category: '面汤小食', price: 24, prepHint: '香菇肉丝胡萝卜爆炒干米粉' },
      { title: '九层塔香酥脆无骨盐酥鸡篮', category: '夜市炸物', price: 22, prepHint: '炸九层塔叶配蒜片辣胡椒粉' },
      { title: '外酥内绵甘梅撒粉炸地瓜条', category: '夜市炸物', price: 14, prepHint: '黄心甜红薯条撒酸甜话梅粉' },
      { title: '脆弹炸花枝丸拼酥炸甜不辣', category: '夜市炸物', price: 20, prepHint: '真材实料墨鱼浆Q弹脆香' },
      { title: '蒜泥九层塔脆炸百叶豆腐盘', category: '夜市炸物', price: 15, prepHint: '膨松多汁吸满微甜酱油膏' },
      { title: '香煎古早味脆皮菜脯嫩蛋饼', category: '台式小食', price: 16, prepHint: '脆甜老萝卜干粒配松软蛋香' },
      { title: '酥脆蛋饼皮夹芝士肉松卷', category: '台式小食', price: 15, prepHint: '淋上清酱油膏与甜辣酱' },
      { title: '脆口凉拌青木瓜百香果小碗', category: '清爽配菜', price: 11, prepHint: '酸甜解炸物油腻超顺口' },
      { title: '台南冰滑手工黑糖粉粿豆花', category: '台式甜汤', price: 14, prepHint: '滑嫩传统石膏豆花配绿豆沙' },
      { title: '古早味冰鲜甘蔗青四季春杯', category: '台式手摇', price: 13, prepHint: '清甜白甘蔗原汁调清香青茶' },
    ],
  },
  {
    id: 'shop_northwest_bbq',
    name: '西域孜然烤串摊',
    cuisine: '烧烤烤串',
    visual: 'izakaya',
    rating: '4.8',
    etaMinutes: 27,
    deliveryFee: 3,
    minOrder: 25,
    tagline: '新鲜羔羊肉现串现烤 · 烤冷面 · 锡纸粉丝',
    discountTiers: [
      { threshold: 45, cut: 6 },
      { threshold: 78, cut: 12 },
    ],
    addons: [
      { title: '现烤金黄脆甜烤玉米粒串', price: 6 },
      { title: '烤蒜蓉酥香脆面包片两片', price: 5 },
      { title: '孜然辣椒面加料干碟一包', price: 2 },
      { title: '冰爽新疆大窑菠萝汽水瓶', price: 6 },
    ],
    dishes: [
      { title: '草原肥瘦相间烤羊腿串六串', category: '招牌烤肉', price: 32, prepHint: '红柳枝大块炭火快烤零膻味' },
      { title: '黑椒黄油炭烤奶香小牛肉串', category: '招牌烤肉', price: 30, prepHint: '每串六块嫩肩牛肉多汁弹滑' },
      { title: '炭火烤蜜汁脆皮鸡翅中四串', category: '招牌烤肉', price: 26, prepHint: '刷两层蜂蜜酱烤到皮焦肉嫩' },
      { title: '碳烤黑猪五花肉夹酸菜六串', category: '招牌烤肉', price: 24, prepHint: '五花焦香酥脆完全不油腻' },
      { title: '烤脆嫩牛板筋拼牛血管八串', category: '招牌烤肉', price: 26, prepHint: '越嚼越香 · 重孜然白芝麻' },
      { title: '蒜蓉粉丝碳烤生蚝大只四枚', category: '烤海鲜类', price: 38, prepHint: '满铺金银蒜蓉小米辣鲜汁' },
      { title: '整只铁板铁锹脆烤大鱿鱼须', category: '烤海鲜类', price: 29, prepHint: '刷秘制甜辣蒜蓉酱香气四溢' },
      { title: '盐烤饱满盐水大明虾六串装', category: '烤海鲜类', price: 34, prepHint: '外壳酥脆虾肉紧实甘甜' },
      { title: '锡纸金针菇花蛤粉丝烧烤盒', category: '锡纸美味', price: 25, prepHint: '鲜汤滚煮粉丝吸足蒜蓉花蛤汁' },
      { title: '锡纸酸甜辣汁烤脆嫩鸭血盒', category: '锡纸美味', price: 21, prepHint: '滑嫩鸭血配脆豆腐泡香菜' },
      { title: '炭烤爆汁蒜香圆茄子整条盒', category: '素菜烤串', price: 16, prepHint: '铺厚层香酥蒜蓉撒葱花' },
      { title: '烤千叶豆腐韭菜金针菇素串', category: '素菜烤串', price: 18, prepHint: '刷甜面辣酱炭香味浓' },
      { title: '东北铁板烤冷面加烤肠鸡蛋', category: '烧烤主食', price: 17, prepHint: '洋葱碎香菜酸甜蒜蓉辣酱' },
      { title: '烤焦脆馕饼夹烤羊肉丁拼盘', category: '烧烤主食', price: 28, prepHint: '芝麻酥饼切块铺满喷香肉粒' },
      { title: '老长沙臭豆腐爆汁炸物六片', category: '烧烤小菜', price: 16, prepHint: '酸萝卜丁配秘制蒜椒鲜汤' },
      { title: '冰鲜凉拌花生米拍脆黄瓜碗', category: '烧烤小菜', price: 14, prepHint: '爽脆蒜泥香醋下酒开胃' },
      { title: '新疆拉条子过油肉拌宽面盘', category: '烧烤主食', price: 29, prepHint: '洋葱青椒滑炒羊肉配拉面' },
      { title: '新疆风味浓郁奶皮子酸奶杯', category: '解腻饮品', price: 12, prepHint: '厚醇微酸配杏仁碎解辣' },
    ],
  },
  {
    id: 'shop_yunnan_mixian',
    name: '滇味过桥小锅米线',
    cuisine: '云南菜',
    visual: 'noodle',
    rating: '4.9',
    etaMinutes: 25,
    deliveryFee: 2,
    minOrder: 18,
    tagline: '老母鸡滚汤 · 铜锅臭豆腐米线 · 鲜花奶冻',
    discountTiers: [{ threshold: 30, cut: 4 }],
    addons: [
      { title: '现炸酥香猪油脆油渣一小份', price: 4 },
      { title: '云南特色腌菜酸萝卜一小盒', price: 3 },
      { title: '加鲜滑草鱼片半份装', price: 9 },
      { title: '冰爽玫瑰花瓣冰酿甜米露', price: 8 },
    ],
    dishes: [
      { title: '云南经典菊花老鸡汤过桥米线', category: '过桥米线', price: 34, prepHint: '汤料米线分离 · 附火腿鸡肉鹌鹑蛋' },
      { title: '野生松茸菌菇鸡汤过桥米线', category: '过桥米线', price: 39, prepHint: '牛肝菌老人头菌浓鲜金汤' },
      { title: '铜锅香辣臭豆腐肉末小锅米线', category: '小锅米线', price: 29, prepHint: '韭菜酸腌菜鲜肉酱浓郁浓汤' },
      { title: '酸木瓜鲜切嫩牛肉小锅米线', category: '小锅米线', price: 32, prepHint: '天然果酸开胃 · 嫩牛肉滑爽' },
      { title: '焖肉酥脆响铃卷番茄小锅米线', category: '小锅米线', price: 28, prepHint: '五花软糯焖肉化入番茄浓汤' },
      { title: '曲靖蒸饵丝肉帽酸菜干拌碗', category: '地方米品', price: 26, prepHint: '软糯有嚼劲配香辣芝麻油辣子' },
      { title: '建水烧豆腐配辣腐乳拌凉米线', category: '地方米品', price: 25, prepHint: '凉滑清爽配花椒油甜酱油' },
      { title: '傣味柠檬香茅手撕鸡米线冷捞', category: '地方米品', price: 29, prepHint: '新鲜小米辣柠檬汁爽滑开胃' },
      { title: '云南黑三剁炒肉末茄子盖饭', category: '滇味饭食', price: 31, prepHint: '大头菜红椒肉末超级下饭菜' },
      { title: '铜锅洋芋焖饭配火腿青豆粒', category: '滇味饭食', price: 28, prepHint: '云腿丁配金黄绵软土豆块锅巴' },
      { title: '香烤傣家香茅草包烤罗非鱼', category: '云南特色菜', price: 46, prepHint: '鱼肚填满姜蒜薄荷炭烤微焦' },
      { title: '薄荷叶香酥脆炸小排骨一份', category: '云南特色菜', price: 34, prepHint: '薄荷炸出酥香脆感独特美味' },
      { title: '焦黄外脆内嫩包浆豆腐八块', category: '云南小吃', price: 18, prepHint: '折耳根葱花辣椒干碟蘸食' },
      { title: '云南脆皮土豆饼撒胡椒盐块', category: '云南小吃', price: 13, prepHint: '外脆内粉老奶洋芋风味' },
      { title: '现烤重瓣玫瑰鲜花酥饼两枚', category: '云南甜点', price: 15, prepHint: '酥皮层层包裹新鲜蜂蜜玫瑰酱' },
      { title: '傣族香椰烤糯米紫米菠萝饭', category: '云南甜点', price: 24, prepHint: '清新凤梨清甜配Q弹紫糯米' },
      { title: '冰爽红豆绿豆冰稀饭椰奶露', category: '云南甜点', price: 13, prepHint: '绵滑甜冰粥配软软红豆粒' },
      { title: '滇红玫瑰鲜乳冻顶乌龙奶茶', category: '云南饮品', price: 15, prepHint: '清雅花香融合滇红茶厚韵' },
    ],
  },
  {
    id: 'shop_poke_kitchen',
    name: '夏威夷鲜果波奇馆',
    cuisine: '波奇海鲜',
    visual: 'salad',
    rating: '4.9',
    etaMinutes: 24,
    deliveryFee: 3,
    minOrder: 24,
    tagline: '现拌三文鱼波奇饭 · 牛油果鲜果泥 · 手摇冷饮',
    discountTiers: null, // 无满减优惠
    addons: [
      { title: '鲜切大块哈斯牛油果半颗', price: 7 },
      { title: '脆海苔丝天妇罗碎撒料包', price: 3 },
      { title: '日系脆脆蟹籽加勺一份', price: 6 },
      { title: '冰鲜椰青水清爽直饮杯', price: 12 },
    ],
    dishes: [
      { title: '经典酱油三文鱼夏威夷波奇碗', category: '招牌波奇碗', price: 46, prepHint: '熟糙米配毛豆菠萝蟹籽黄瓜' },
      { title: '芥末蛋黄酱辣金枪鱼波奇碗', category: '招牌波奇碗', price: 48, prepHint: '鲜红金枪鱼粒拌微辣飞鱼籽' },
      { title: '黑椒香煎蒜香虾仁芒果波奇碗', category: '招牌波奇碗', price: 42, prepHint: '全熟大虾配甜玉米海草沙拉' },
      { title: '炙烤蒲烧鳗鱼牛油果波奇饭', category: '招牌波奇碗', price: 49, prepHint: '热米饭配嫩鳗鱼丝及紫甘蓝' },
      { title: '照烧鸡腿块凤梨羽衣甘蓝碗', category: '招牌波奇碗', price: 36, prepHint: '热烹鲜嫩鸡块淋甜咸芝麻汁' },
      { title: '双倍三文鱼北极贝海鲜波奇', category: '招牌波奇碗', price: 54, prepHint: '双拼生鲜海产 · 另附柚子醋' },
      { title: '炙烧芝士蟹柳明太子波奇碗', category: '熟食波奇', price: 39, prepHint: '适合偏好熟食海鲜的味蕾' },
      { title: '煎牛排块红薯泥温泉蛋波奇', category: '熟食波奇', price: 47, prepHint: '熟烤牛排粒配绵密蜜薯泥' },
      { title: '泰式青柠蒜香鱿鱼须波奇饭', category: '熟食波奇', price: 38, prepHint: 'Q弹脆鱿鱼配清爽酸甜酱' },
      { title: '全素烤鹰嘴豆脆豆腐波奇碗', category: '轻食素食', price: 30, prepHint: '香煎坚果豆腐配紫米糙米饭' },
      { title: '海盐海苔三文鱼牛油果卷饼', category: '紫菜手握', price: 33, prepHint: '巨无霸整条紫菜饭卷切两段' },
      { title: '鳗鱼玉子天妇罗虾卷饼大份', category: '紫菜手握', price: 35, prepHint: '酥脆炸虾融合酱烤鳗鱼香' },
      { title: '鲜榨牛油果羽衣甘蓝奶昔杯', category: '鲜榨奶昔', price: 24, prepHint: '细腻滑润含坚果巴旦木香' },
      { title: '热带芒果百香果椰奶冰沙碗', category: '鲜榨奶昔', price: 25, prepHint: '顶铺新鲜香蕉片蓝莓脆谷物' },
      { title: '巴西莓蓝莓花生酱能量碗', category: '鲜榨奶昔', price: 29, prepHint: '抗氧化浆果冰沙配奇亚籽' },
      { title: '日式鲜虾豆腐昆布味增汤杯', category: '波奇配汤', price: 11, prepHint: '清淡解生冷的暖心小碗汤' },
      { title: '脆烤玉米脆片蘸牛油果泥盒', category: '波奇小吃', price: 19, prepHint: '现捣牛油果番茄洋葱碎莎莎' },
      { title: '海盐西柚青柠气泡冰饮大杯', category: '波奇特饮', price: 15, prepHint: '大片红西柚清爽生津' },
    ],
  },
];

export const TAKEOUT_SHOPS: TakeoutShop[] = RAW_SHOPS.map((shop, shopIdx) => {
  const coverPhoto = buildTakeoutShopCover({
    id: shop.id,
    name: shop.name,
    cuisine: shop.cuisine,
    visual: shop.visual,
    index: shopIdx,
  });

  const usedPhotosInShop = new Set<string>();

  const dishes: TakeoutMenuDish[] = shop.dishes.map((d, dishIdx) => {
    const id = `${shop.id}_d_${dishIdx + 1}`;
    return {
      id,
      shopId: shop.id,
      shopName: shop.name,
      title: d.title,
      category: d.category,
      price: d.price,
      deliveryFee: shop.deliveryFee,
      prepHint: d.prepHint,
      photo: buildTakeoutDishPhoto({
        id,
        title: d.title,
        visual: shop.visual,
        shopIndex: shopIdx,
        dishIndex: dishIdx,
        usedPhotosInShop,
      }),
    };
  });

  const addons: TakeoutShopAddon[] = shop.addons.map((a, aIdx) => {
    const id = `${shop.id}_ad_${aIdx + 1}`;
    return {
      id,
      title: a.title,
      price: a.price,
      photo: buildTakeoutDishPhoto({
        id,
        title: a.title,
        visual: shop.visual,
        shopIndex: shopIdx,
        dishIndex: 100 + aIdx,
        usedPhotosInShop,
      }),
    };
  });

  return {
    id: shop.id,
    name: shop.name,
    cuisine: shop.cuisine,
    visual: shop.visual,
    rating: shop.rating,
    etaMinutes: shop.etaMinutes,
    deliveryFee: shop.deliveryFee,
    minOrder: shop.minOrder,
    tagline: shop.tagline,
    coverPhoto,
    discountTiers: shop.discountTiers,
    dishes,
    addons,
  };
});

export function getTakeoutShopById(shopId: string): TakeoutShop | undefined {
  return TAKEOUT_SHOPS.find((s) => s.id === shopId);
}

export function getTakeoutShopByName(shopName: string): TakeoutShop | undefined {
  return TAKEOUT_SHOPS.find((s) => s.name === shopName);
}

export function getShopDiscountSummaryBadge(shopName: string): string | null {
  const shop = getTakeoutShopByName(shopName);
  const tiers = shop?.discountTiers;
  if (!tiers || tiers.length === 0) return null;
  return tiers.map((t) => `满${t.threshold}减${t.cut}`).join(' · ');
}

export function computeThresholdDiscount(
  shopName: string,
  goodsSubtotal: number
): {
  hasPromo: boolean;
  discount: number;
  tierLabel: string;
  nextHint: string;
} {
  const shop = getTakeoutShopByName(shopName);
  const tiers = shop?.discountTiers || null;
  if (!tiers || tiers.length === 0) {
    return {
      hasPromo: false,
      discount: 0,
      tierLabel: '本店暂无满减活动',
      nextHint: '支持单点直配',
    };
  }
  const sorted = [...tiers].sort((a, b) => a.threshold - b.threshold);
  let matched: TakeoutDiscountTier | null = null;
  let nextTier: TakeoutDiscountTier | null = null;
  for (const tier of sorted) {
    if (goodsSubtotal >= tier.threshold) {
      matched = tier;
    } else if (!nextTier) {
      nextTier = tier;
    }
  }
  if (!matched) {
    const first = sorted[0];
    const gap = Number(Math.max(0.1, first.threshold - goodsSubtotal).toFixed(2));
    return {
      hasPromo: true,
      discount: 0,
      tierLabel: `满 ¥${first.threshold} 可减 ¥${first.cut}`,
      nextHint: `再加购 ¥${gap} 减 ¥${first.cut}`,
    };
  }
  if (!nextTier) {
    return {
      hasPromo: true,
      discount: matched.cut,
      tierLabel: `已享满 ¥${matched.threshold} 减 ¥${matched.cut}`,
      nextHint: '已达最高优惠档位',
    };
  }
  const gap = Number(Math.max(0.1, nextTier.threshold - goodsSubtotal).toFixed(2));
  return {
    hasPromo: true,
    discount: matched.cut,
    tierLabel: `已享满 ¥${matched.threshold} 减 ¥${matched.cut}`,
    nextHint: `再加购 ¥${gap} 享满 ¥${nextTier.threshold} 减 ¥${nextTier.cut}`,
  };
}

export function inferTakeoutCustomDishPhoto(foodTitle: string): string {
  const t = foodTitle.trim();
  let visual: TakeoutCuisineVisual = 'bento';
  if (/面|粉|米线|牛肉面/.test(t)) visual = 'noodle';
  else if (/冒菜|麻辣|红油|火锅/.test(t)) visual = 'hotpot';
  else if (/拌饭|韩式|石锅/.test(t)) visual = 'korean';
  else if (/虾饺|烧卖|早茶|小笼|生煎/.test(t)) visual = 'dimsum';
  else if (/烤串|烧烤|居酒屋|章鱼/.test(t)) visual = 'izakaya';
  else if (/咖啡|拿铁|美式/.test(t)) visual = 'coffee';
  else if (/茶|苏打|果汁|奶昔|饮/.test(t)) visual = 'drink';
  else if (/蛋糕|面包|吐司|布丁/.test(t)) visual = 'bakery';
  else if (/甜品|糖水|冰|芋圆/.test(t)) visual = 'dessert';
  else if (/寿司|刺身|波奇/.test(t)) visual = 'sushi';
  else if (/汉堡|薯条|炸鸡/.test(t)) visual = 'burger';
  else if (/意面|披萨/.test(t)) visual = 'pasta';
  else if (/沙拉|轻食/.test(t)) visual = 'salad';
  else if (/粥/.test(t)) visual = 'congee';

  return buildTakeoutDishPhoto({
    id: `custom_${t}`,
    title: t || '特选餐点',
    visual,
    shopIndex: 19,
    dishIndex: 200,
  });
}
