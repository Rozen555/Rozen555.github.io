// 赤锋工作室 · CrimsonEdge Studio 永久作品档案馆 & 网页直玩大厅配置
// -----------------------------------------------------------------------------
// 【防下架死链维护指南】
// 1. 凡带 playUrl 的作品均已部署到本站同域网页游乐厅 (https://rozen555.github.io/arcade/...)，
//    并配齐离线一键启动压缩包 (downloadUrl)，彻底摆脱第三方平台限制，点开即玩、随时可下载！
// 2. 后续如果某款仍在架的游戏从 TapTap 永久下架：只需把 status 从 "live" 改为 "archived"
//    （或把下方 archiveAllTapTap 改为 true 一键全切），自动隐藏 TapTap 链接，保留网页直玩、下载与画廊。
// -----------------------------------------------------------------------------

const ARCADE_BASE = "https://rozen555.github.io/arcade";
const RELEASE_BASE = "https://github.com/Rozen555/arcade/releases/download/v1.0-offline";

export const STUDIO_CONFIG = {
  nameCn: "赤锋工作室",
  nameEn: "CRIMSONEDGE",
  alias: "CrimsonEdge",
  archiveAllTapTap: false,
  tagline: "一锋破局，只做让玩家真正上头的独立游戏",
  subTagline: "收录全部 17 部独立游戏作品——其中 10 款网页版现已直接部署至本站，点开浏览器零安装免费畅玩并支持离线包下载，不因平台下架而失传。",
  taptapDeveloperUrl: "https://www.taptap.cn/developer/467456",
  githubUrl: "https://github.com/Rozen555",
  email: "17734010980@163.com",
  stats: [
    { value: "10", suffix: "款", label: "网页零安装直接开玩" },
    { value: "17", suffix: "部", label: "永久归档原创游戏作品" },
    { value: "6.1", suffix: "万+", label: "累计真实玩家关注" },
    { value: "9.4", suffix: "分", label: "代表作最高 TapTap 评分" }
  ]
};

export const GAMES = [
  // ================= C 位三大主力作品 =================
  {
    id: "1007974",
    status: "live",
    featured: true,
    featuredRank: 1,
    featuredBadge: "代表作 · 网页直玩 / 动作榜 #29",
    title: "吞天：我从蝼蚁吞成上古妖神",
    shortTitle: "吞天",
    category: "action",
    categoryLabel: "山海动作 ARPG",
    rating: "9.3",
    fans: 38950,
    fansText: "3.89万 关注",
    platform: "网页直接开玩 / TapTap / 离线下载",
    tags: ["网页直玩", "山海经", "吞噬进化", "动作肉鸽"],
    pitch: "从一只蝼蚁起步，捕食积累血脉走向不同破茧分支，把山海异兽的狩猎本能与器官传承焊进爽快即时动作里。",
    highlights: [
      "9 阶血脉进化树与多路线破茧形态：盘绞、吸吞、振翅俯冲各自拥有独立本相被动与专属狩猎手感。",
      "旧形态器官传承 + 局内成长三选一构筑，彻底避免“换皮升数值”，让每一世进化都有质变打法。",
      "累计收获 3.89 万+ 真实玩家关注，曾登 TapTap 动作榜第 29 名；现已同步提供中文网页直玩版、国际英文网页版与离线下载包。"
    ],
    designNote: "核心系统设计重点解决“大鱼吃小鱼中后期单调”问题：将成长拆解为【捕食积累血脉 → 阶段三选一微变 → 破茧形态质变 + 妖王招式机制博弈】，并用脚底支点程序动画与 GC 帧率治理稳住流畅度。",
    banner: "assets/games/banner_1007974.jpg",
    icon: "assets/games/icon_1007974.jpg",
    screenshots: [
      "assets/shots/shot_1007974_1.jpg",
      "assets/shots/shot_1007974_2.jpg",
      "assets/shots/shot_1007974_3.jpg",
      "assets/shots/shot_1007974_4.jpg"
    ],
    playUrl: `${ARCADE_BASE}/tuntian/`,
    downloadUrl: `${RELEASE_BASE}/tuntian-offline-web.zip`,
    externalUrl: `${ARCADE_BASE}/mythic-devourer/`,
    externalLabel: "国际英文网页版",
    taptapUrl: "https://www.taptap.cn/app/1007974"
  },
  {
    id: "1124694",
    status: "live",
    featured: true,
    featuredRank: 2,
    featuredBadge: "暗黑美学 · 9.4 最高分",
    title: "失理少女 I：猩红修道院",
    shortTitle: "失理少女 I",
    category: "action",
    categoryLabel: "暗黑哥特回合 RPG",
    rating: "9.4",
    fans: 1214,
    fansText: "1,214 关注",
    platform: "TapTap（横屏 1080p）",
    tags: ["9.4 高分", "暗黑哥特", "战术回合", "纯单机16角色"],
    pitch: "踏入代罪的猩红修道院，与十六位身负诅咒的少女并肩作战——削韧破防、唤起狂渊黑化，撕碎延续三百年的契约枷锁。",
    highlights: [
      "纯单机良心体验：无付费数值墙，全图鉴 16 位暗黑哥特少女与全套 SSR 均可通过游玩寻访集齐。",
      "独创「理智值 × 狂渊黑化 × 削韧处决」策略回合框架，在压迫感与爆发翻盘之间建立强节奏张力。",
      "高统一度的猩红彩窗哥特视觉与四幕交互寻访剧场，斩获 TapTap 9.4 高口碑评分。"
    ],
    designNote: "立项核心在于用强风格化视觉与“风险收益双刃剑（理智消耗换取狂渊爆发）”拉开与普通回合制卡牌的体验差距，同时把局外养成与圣堂保底节奏做成零焦虑的单机闭环。",
    banner: "assets/games/banner_1124694.jpg",
    icon: "assets/games/icon_1124694.jpg",
    screenshots: [
      "assets/shots/shot_1124694_1.jpg",
      "assets/shots/shot_1124694_2.jpg",
      "assets/shots/shot_1124694_3.jpg",
      "assets/shots/shot_1124694_4.jpg"
    ],
    taptapUrl: "https://www.taptap.cn/app/1124694"
  },
  {
    id: "1019402",
    status: "live",
    featured: true,
    featuredRank: 3,
    featuredBadge: "网页直玩 · 手绘修仙经营",
    title: "仙门捡漏王",
    shortTitle: "仙门捡漏王",
    category: "sim",
    categoryLabel: "手绘修仙模拟经营",
    rating: "7.8",
    fans: 1667,
    fansText: "1,667 关注",
    platform: "网页直接开玩 / TapTap / 离线下载",
    tags: ["网页直玩", "淡墨手绘", "格子背包", "四身份剧本"],
    pitch: "修仙也要还债过日子！拆盲袋、拼异形储物袋、摆摊砍价、赌仓房竞拍，用一件件旧物逆天改命。",
    highlights: [
      "四大差异化开局身份（外门杂役、直播散修、落魄少主、宗门弃徒），各有独立还款压力与致富曲线。",
      "异形格子背包 × 载重取舍 × 坊市行情波动 × 盲盒仓房竞拍，构成极易上头的日循环决策流。",
      "标志性的淡墨手绘画风，现已开放网页即点即玩与离线可玩包下载。"
    ],
    designNote: "从零重构了回收经营类的中后期经济曲线：通过“身份专属经营手段 + 延迟到账/仓房竞拍高风险博弈 + 收藏图鉴长线目标”，避免同类游戏前 10 天爽完后迅速数值膨胀崩盘。",
    banner: "assets/games/banner_1019402.jpg",
    icon: "assets/games/icon_1019402.jpg",
    screenshots: [
      "assets/shots/shot_1019402_1.jpg",
      "assets/shots/shot_1019402_2.jpg",
      "assets/shots/shot_1019402_3.jpg",
      "assets/shots/shot_1019402_4.jpg"
    ],
    playUrl: `${ARCADE_BASE}/jianlouwang/`,
    downloadUrl: `${RELEASE_BASE}/jianlouwang-offline-web.zip`,
    taptapUrl: "https://www.taptap.cn/app/1019402"
  },

  // ================= 全部其余作品（含已下架复活直玩 + 新作 + 网页原创） =================
  {
    id: "1143558",
    status: "archived",
    featured: false,
    title: "掌中仙宗：开局一座破山门",
    category: "xianxia",
    categoryLabel: "像素修仙策略自走棋",
    rating: "",
    fans: 865,
    fansText: "网页复活直玩",
    platform: "网页直接开玩 / 离线下载",
    archiveNote: "本作已从 TapTap 下架，完整中文网页版与离线可玩包已永久安置在本站，点击下方「网页直接开玩」即可秒开畅玩！",
    tags: ["网页直玩", "抢牌缝合", "九大宗门", "100张秘牌"],
    pitch: "开局只有 3×3 破山门！打赢直接明抢敌宗秘牌，把剑阵、万魂幡、毒蛊缝在同一张棋盘上打穿 33 年天劫。",
    highlights: [
      "100 张秘牌、27 条开宗大道、40 组跨宗奇观合阵、36 件法宝与 48 道仙诏深度构筑。",
      "核心爽点“打赢抢牌 + 跨宗合阵”：让正道剑阵与魔道万魂幡撞出规则级连锁反应。",
      "九大修仙宗门拥有完全独立的底层规则与护山神兽，已完整搬入官网永久在线畅玩。"
    ],
    designNote: "打造了高密度涌现式策略棋盘：把传统自走棋的“买牌升星”重构为“征伐缴获敌宗建筑 + 跨宗叠放触发奇观质变”。",
    banner: "assets/games/banner_1143558.jpg",
    icon: "assets/games/icon_1143558.jpg",
    screenshots: [
      "assets/shots/shot_1143558_1.jpg",
      "assets/shots/shot_1143558_2.jpg",
      "assets/shots/shot_1143558_3.jpg",
      "assets/shots/shot_1143558_4.jpg"
    ],
    playUrl: `${ARCADE_BASE}/pocket-sects/`,
    downloadUrl: `${RELEASE_BASE}/pocket-sects-offline-web.zip`
  },
  {
    id: "1124676",
    status: "archived",
    featured: false,
    title: "我在末日焊战车",
    category: "action",
    categoryLabel: "网格拼装 × 公路肉鸽",
    rating: "",
    fans: 515,
    fansText: "网页复活直玩",
    platform: "网页直接开玩 / 离线下载 / B站实况",
    archiveNote: "本作已从 TapTap 下架，完整网页可玩版、离线一键包与 B 站 10 集 1080p 官方全流程实况均已永久安置在本站。",
    tags: ["网页直玩", "车架即背包", "电焊融合", "10集实况"],
    pitch: "把战车车架当背包！在有限格子里焊满机枪、炮台与异变核，踩死油门一路撞穿末日尸潮与机械巨兽。",
    highlights: [
      "融合「空间网格背包拼装」与「横屏公路飙车动作」双核玩法，浏览器点开即玩。",
      "同类武器电焊升星、异变核心邻接连携质变，以及 12 种蓝图传说融合武器。",
      "同步留存 B 站 10 集原生 1080p 全主线实况录像与离线可玩压缩包。"
    ],
    designNote: "将静态背包构筑转译到动态公路推进战场，让车架上的空间排布直接决定火力扇区、承伤结构与核心邻接加成。",
    banner: "assets/games/banner_1124676.jpg",
    icon: "assets/games/icon_1124676.jpg",
    screenshots: [
      "assets/shots/shot_1124676_1.jpg",
      "assets/shots/shot_1124676_2.jpg",
      "assets/shots/shot_1124676_3.jpg",
      "assets/shots/shot_1124676_4.jpg"
    ],
    playUrl: `${ARCADE_BASE}/tieji-zhanche/`,
    downloadUrl: `${RELEASE_BASE}/tieji-zhanche-offline-web.zip`,
    externalUrl: "https://www.bilibili.com/video/BV1BTCPzKEd4",
    externalLabel: "B 站 10 集实况"
  },
  {
    id: "1171842",
    status: "archived",
    featured: false,
    title: "荒山仙境",
    category: "xianxia",
    categoryLabel: "治愈像素 × 造景养成",
    rating: "",
    fans: 94,
    fansText: "网页复活直玩",
    platform: "网页直接开玩 / 离线下载",
    archiveNote: "本作已从 TapTap 下架，完整网页可玩版与离线压缩包已永久安置在本站，随时可体验拖云降雨、引泉蓄湖的治愈仙境。",
    tags: ["网页直玩", "一雨绿荒山", "像素治愈", "65脉星图"],
    pitch: "开局只有一座光秃秃的云巅荒山！引泉蓄湖、拖云降雨，亲眼看枯崖一寸寸化作桃林绿洲与碧波瑶池。",
    highlights: [
      "极具治愈正反馈的地形实时绿化与引水蓄湖演出：手指/鼠标拖云到哪，甘霖与花海便铺开到哪。",
      "65 脉洞天星图驱动四向扩张：灵木花海、瑶池大湖、晶石矿脉与御风自动采收。"
    ],
    designNote: "用极直观的“荒芜→葱郁”实时地貌视觉变化替代冰冷的数值跳字，拉满轻度玩家的即时成就感。",
    banner: "assets/games/banner_1171842.jpg",
    icon: "assets/games/icon_1171842.jpg",
    screenshots: [
      "assets/shots/shot_1171842_1.jpg",
      "assets/shots/shot_1171842_2.jpg",
      "assets/shots/shot_1171842_3.jpg",
      "assets/shots/shot_1171842_4.jpg"
    ],
    playUrl: `${ARCADE_BASE}/xianshan/`,
    downloadUrl: `${RELEASE_BASE}/xianshan-offline-web.zip`
  },
  {
    id: "ink-elixir",
    status: "web",
    isNew: true,
    featured: false,
    title: "墨韵丹青：天仙炼丹铺 (Ink & Elixir)",
    category: "sim",
    categoryLabel: "水墨物理炼丹模拟",
    rating: "",
    fans: 0,
    fansText: "纯网页原创",
    platform: "网页直接开玩 / 离线下载（EN）",
    tags: ["网页直玩", "水墨版画", "物理捣药", "五行炼丹"],
    pitch: "明清水墨版画风物理炼丹铺！在青玉药臼亲手研磨 32 味灵草、搅动太极药鼎走卷轴行丹、铜秤砍价并引天劫赌双倍仙丹。",
    highlights: [
      "全触感物理炼丹工作台：鼠标真实揉磨草药、太极药鼎搅动寻路、风箱控火与五行相生相克化学反应。",
      "三大活态丹方卷轴 × 36 味仙丹 × 12 秘方 × 48 组民俗奇客谜题砍价与竹园育药系统。",
      "面向海外 Web 平台打造的原创英文独立佳作，本站免外网 SDK 零延迟秒开即玩。"
    ],
    designNote: "结合触觉模拟与空间路径规划，将传统炼丹从“点按钮读条”改造成充满手感与风险博弈（引三道天雷博双倍神丹）的沉浸工艺体验。",
    banner: "assets/games/banner_ink_elixir.jpg",
    icon: "assets/games/icon_ink_elixir.jpg",
    screenshots: [
      "assets/shots/shot_ink_elixir_1.jpg",
      "assets/shots/shot_ink_elixir_2.jpg",
      "assets/shots/shot_ink_elixir_3.jpg",
      "assets/shots/shot_ink_elixir_4.jpg"
    ],
    playUrl: `${ARCADE_BASE}/ink-elixir/`,
    downloadUrl: `${RELEASE_BASE}/ink-elixir-offline-web.zip`
  },
  {
    id: "997644",
    status: "live",
    featured: false,
    title: "修仙：我能垂钓诸天万界",
    category: "xianxia",
    categoryLabel: "异物钓鱼 × 修仙模拟",
    rating: "8.9",
    fans: 5083,
    fansText: "5,083 关注",
    platform: "网页直接开玩 / TapTap / 离线下载",
    tags: ["网页直玩", "8.9 高分", "诸天异物", "张力提竿"],
    pitch: "别人钓鱼，你从古井里钓诸天——飞剑、赛博义体，甚至泥头车都能上钩！",
    highlights: [
      "突破常规钓鱼边界的脑洞图鉴体系：修仙法宝、江湖秘籍、赛博义体、星际残骸全可入网。",
      "手感紧凑的浮漂抓机与拉锯张力博弈，搭配图鉴羁绊与境界突破的轻放置长线成长。",
      "累计 5,083 关注、8.9 高分好评，现已同步支持网页直玩与离线下载。"
    ],
    designNote: "将强玩梗的“诸天离谱掉落奇观”与经典钓鱼拉锯正反馈结合，用极低上手门槛做出强社交晒图传播力。",
    banner: "assets/games/banner_997644.jpg",
    icon: "assets/games/icon_997644.jpg",
    screenshots: [
      "assets/shots/shot_997644_1.jpg",
      "assets/shots/shot_997644_2.jpg",
      "assets/shots/shot_997644_3.jpg",
      "assets/shots/shot_997644_4.jpg"
    ],
    playUrl: `${ARCADE_BASE}/chuidiao/`,
    downloadUrl: `${RELEASE_BASE}/chuidiao-offline-web.zip`,
    taptapUrl: "https://www.taptap.cn/app/997644"
  },
  {
    id: "1104223",
    status: "live",
    featured: false,
    title: "护航俱乐部模拟器",
    category: "sim",
    categoryLabel: "电竞搜打撤 × 大楼经营",
    rating: "",
    fans: 940,
    fansText: "940 关注",
    platform: "网页直接开玩 / TapTap / 离线下载",
    tags: ["网页直玩", "搜打撤", "双栋大楼", "55位手绘角色"],
    pitch: "从街角破旧机房起步，招募电竞打手接单护航、亲自指挥搜打撤摸大红，一步步扩建成双栋豪门大厦！",
    highlights: [
      "8 阶总部 × A/B 双栋 12 大功能房与 16 组楼层共鸣，44 名 Q 版角色在大楼内活态穿梭互动。",
      "55 位原创手绘角色立绘（王牌打手、星探候选人、特色 VIP 金主）与红品拍卖行经济循环。",
      "完整网页版与离线包均已部署在本站，手机电脑随时畅玩。"
    ],
    designNote: "围绕“高风险高回报摸大红订单”搭建双层循环：微观单局撤离收益反哺宏观大楼功能房共鸣与王牌梯队建设。",
    banner: "assets/games/banner_1104223.jpg",
    icon: "assets/games/icon_1104223.jpg",
    screenshots: [
      "assets/shots/shot_1104223_1.jpg",
      "assets/shots/shot_1104223_2.jpg",
      "assets/shots/shot_1104223_3.jpg",
      "assets/shots/shot_1104223_4.jpg"
    ],
    playUrl: `${ARCADE_BASE}/escort-club/`,
    downloadUrl: `${RELEASE_BASE}/escort-club-offline-web.zip`,
    taptapUrl: "https://www.taptap.cn/app/1104223"
  },
  {
    id: "1166662",
    status: "live",
    featured: false,
    title: "万蛊灵境",
    category: "xianxia",
    categoryLabel: "奇虫嫁接 × 即时斗虫",
    rating: "8.1",
    fans: 809,
    fansText: "809 关注",
    platform: "网页直接开玩 / TapTap / 离线下载",
    tags: ["网页直玩", "8.1 高分", "跨种嫁接", "物理斗虫"],
    pitch: "收服 35 种奇虫，把不同物种的口器、翅翼与尾器自由跨种嫁接到一只虫身上，上台斗出离谱物理奇观！",
    highlights: [
      "19 种口器 × 13 种翅翼 × 14 种尾器自由跨物种拼接，外形与招式动作实时改写。",
      "巴掌大的孔雀跳蛛装上吞天巨口能活吞巨兜撞壁，13 组实战物理奇观自带名场面。",
      "TapTap 评分 8.1，现已支持网页直接开玩与离线包下载。"
    ],
    designNote: "以“部件级组装驱动物理招式涌现”为核心架构，避免纯比战力数值，让玩家把乐趣集中在发现离谱生态组合。",
    banner: "assets/games/banner_1166662.jpg",
    icon: "assets/games/icon_1166662.jpg",
    screenshots: [
      "assets/shots/shot_1166662_1.jpg",
      "assets/shots/shot_1166662_2.jpg",
      "assets/shots/shot_1166662_3.jpg",
      "assets/shots/shot_1166662_4.jpg"
    ],
    playUrl: `${ARCADE_BASE}/wangu-lingjing/`,
    downloadUrl: `${RELEASE_BASE}/wangu-lingjing-offline-web.zip`,
    taptapUrl: "https://www.taptap.cn/app/1166662"
  },
  {
    id: "1199422",
    status: "live",
    isNew: true,
    featured: false,
    title: "主神公证",
    category: "action",
    categoryLabel: "无限流奇幻刷宝 RPG",
    rating: "",
    fans: 68,
    fansText: "新作上线",
    platform: "TapTap（移动端 / PC）",
    tags: ["无限流", "多武器连斩", "十六血统", "水墨绝学"],
    pitch: "从一纸冷峻的 YES/NO 契约踏入主神空间，实持十二诸天名刃、双修十六血统，打通基因锁直面二十大位面巨型霸主。",
    highlights: [
      "12 把实持诸天名刃涵盖太刀、重剑、猩红巨镰、磁轨重刃与双刃五大动作体系，打击节奏干脆利落。",
      "5 槽位 15 门手绘全屏水墨绝学 + 即时制精准弹反处刑 + 基因锁爆发，兼顾轻松刷宝与高能操作感。",
      "十六血统自由双修触发跨系化学反应，向十一重轮回与千层界限发起挑战。"
    ],
    designNote: "面向无限流刷宝玩家重构了开局前 3 秒反馈节奏（0.48s 落地即斩）与“多武器动作体系 × 双血统化学反应”长线构筑。",
    banner: "assets/games/banner_1199422.jpg",
    icon: "assets/games/icon_1199422.jpg",
    screenshots: [
      "assets/shots/shot_1199422_1.jpg",
      "assets/shots/shot_1199422_2.jpg",
      "assets/shots/shot_1199422_3.jpg",
      "assets/shots/shot_1199422_4.jpg"
    ],
    taptapUrl: "https://www.taptap.cn/app/1199422"
  },
  {
    id: "1239291",
    status: "live",
    isNew: true,
    featured: false,
    title: "暗金猎团：黑雾裂隙",
    category: "action",
    categoryLabel: "暗黑像素刷宝放置 RPG",
    rating: "",
    fans: 22,
    fansText: "新作上线",
    platform: "TapTap（竖屏单手）",
    tags: ["暗黑刷宝", "三人共库", "符文之语", "硬派像素"],
    pitch: "给盾卫刷了半天剑，结果弓手先换上了暗金长弓！三名猎手共享秘库，一边在营地翻行囊配符文之语，上屏战斗不停歇。",
    highlights: [
      "三猎手（盾卫 / 弓手 / 游侠）5 级解锁共享秘库，打出来的跨职业极品装备绝不浪费，越刷越齐整。",
      "即时自动战斗与底部行囊/锻造/换装同屏无缝并行，随时试剑看血条，零切换割裂感。",
      "深耕暗黑刷宝核心乐趣：词缀取舍、符文之语底材组合与职业套装长线追逐。"
    ],
    designNote: "瞄准竖屏刷宝放置 RPG 玩家的纯正“出货 + 配装”爽点，以三角色共享秘库放大每一次暗金掉落的有效惊喜率。",
    banner: "assets/games/banner_1239291.jpg",
    icon: "assets/games/icon_1239291.jpg",
    screenshots: [
      "assets/shots/shot_1239291_1.jpg",
      "assets/shots/shot_1239291_2.jpg",
      "assets/shots/shot_1239291_3.jpg",
      "assets/shots/shot_1239291_4.jpg"
    ],
    taptapUrl: "https://www.taptap.cn/app/1239291"
  },
  {
    id: "953233",
    status: "live",
    featured: false,
    title: "杀死大海",
    category: "jam",
    categoryLabel: "横版动作肉鸽 · GameJam",
    rating: "9.1",
    fans: 5028,
    fansText: "5,028 关注",
    platform: "TapTap 聚光灯 GameJam",
    tags: ["9.1 高分", "轮回剧情", "三武器切换", "单人开发"],
    pitch: "黑潮吞没城市，你一次次回到灾难之夜。抡沉锚、挥潮刃、张长弓，跨世界七大流派自由混搭杀穿黑潮巨兽。",
    highlights: [
      "TapTap 聚光灯 GameJam 单人全栈独立开发作品，斩获 9.1 高分与 5,000+ 玩家关注。",
      "潮刃连斩 / 沉锚重击 / 长弓远射三种截然不同的动作节奏，配合翻滚弹反直面巨型首领。",
      "修仙、赛博、魔法、武侠、旧日、星际七大世界观词条同局碰撞。"
    ],
    designNote: "在极限 GameJam 周期内验证了“三武器手感差异化 + 轮回叙事钩子 + 跨世界构筑词条”的最小可行乐趣闭环。",
    banner: "assets/games/banner_953233.jpg",
    icon: "assets/games/icon_953233.jpg",
    screenshots: [
      "assets/shots/shot_953233_1.jpg",
      "assets/shots/shot_953233_2.jpg",
      "assets/shots/shot_953233_3.jpg",
      "assets/shots/shot_953233_4.jpg"
    ],
    taptapUrl: "https://www.taptap.cn/app/953233"
  },
  {
    id: "1024038",
    status: "live",
    featured: false,
    title: "昆墟人模拟器",
    category: "sim",
    categoryLabel: "赛博修仙人生模拟",
    rating: "7.9",
    fans: 4836,
    fansText: "4,836 关注",
    platform: "TapTap",
    tags: ["人生模拟", "黑色幽默", "手绘讽刺", "4,836 关注"],
    pitch: "在昆墟，修仙是一门生意。出生即背养育账本，考筑基证、挤高考飞升台，用一世选择活出自己的出路。",
    highlights: [
      "犀利又接地气的“现代现实 × 修仙体系”黑色幽默世界观，引发玩家强烈共鸣与社区热议。",
      "投胎十选三命格 + 童年到宗门全阶段规则切换 + 账单借贷与潜力预支机制。",
      "累计收获 4,836 玩家关注与 7.9 口碑评分。"
    ],
    designNote: "用极强生活代入感的账单与阶段门槛包装人生模拟器，让每一个事件选项都直击现实取舍而非无聊堆属性。",
    banner: "assets/games/banner_1024038.jpg",
    icon: "assets/games/icon_1024038.jpg",
    screenshots: [
      "assets/shots/shot_1024038_1.jpg",
      "assets/shots/shot_1024038_2.jpg",
      "assets/shots/shot_1024038_3.jpg",
      "assets/shots/shot_1024038_4.jpg"
    ],
    taptapUrl: "https://www.taptap.cn/app/1024038"
  },
  {
    id: "1209196",
    status: "live",
    featured: false,
    title: "拖车模拟器：滨海救援",
    category: "sim",
    categoryLabel: "3D 第一人称驾驶救援",
    rating: "",
    fans: 938,
    fansText: "938 关注",
    platform: "TapTap（3D 横屏）",
    tags: ["真3D驾驶", "物理拖车", "开放滨海", "第一人称"],
    pitch: "接手滨海 4S 清障汽修厂，驾平板拖车驰援沙滩陷车、跨海夜桥抛锚与花坛超跑，体验硬核物理清障救援。",
    highlights: [
      "支持座舱第一人称 / 第三人称自由切换，内置车载导航、双实时后视镜、雨刮雷暴与沙滩雪地双道车辙。",
      "推门下车实操：拨动液压杆放下 13° 斜板绞盘拉车、亲手持风炮换胎与搭电应急点火。",
      "上线后快速攀升至 938+ 玩家关注。"
    ],
    designNote: "在轻量化 3D 引擎中跑通开放公路、吨位物理悬挂、双 RTT 后视镜与下车第一人称作业工具的一体化职业模拟闭环。",
    banner: "assets/games/banner_1209196.jpg",
    icon: "assets/games/icon_1209196.jpg",
    screenshots: [
      "assets/shots/shot_1209196_1.jpg",
      "assets/shots/shot_1209196_2.jpg",
      "assets/shots/shot_1209196_3.jpg",
      "assets/shots/shot_1209196_4.jpg"
    ],
    taptapUrl: "https://www.taptap.cn/app/1209196"
  },
  {
    id: "1089991",
    status: "archived",
    featured: false,
    title: "今天一定出隐藏",
    category: "action",
    categoryLabel: "35秒高能拆包动作",
    rating: "",
    fans: 90,
    fansText: "永久归档",
    platform: "永久档案留存（原 TapTap 发行）",
    archiveNote: "本作已从 TapTap 下架并完成站内永久图文与实机画廊归档（仅 Lua 引擎工程，暂未做网页移植）。",
    tags: ["官网归档", "35秒一局", "93位角色", "连环翻牌"],
    pitch: "化身直播间主播，35 秒一局单指拖光圈狂拆满桌盲袋，下播许愿碰对连环翻牌冲刺隐藏烫金！",
    highlights: [
      "35 秒高密度超短单局，追击逃跑金包与护盾重包，蓄满热度一键全屏超载爆破。",
      "6 孔左轮弹巢配 93 位独立角色与 6 大羁绊流派，爽快易懂、碎片时间随时开一把。"
    ],
    designNote: "将盲盒拆包的赌性爽感浓缩为“35 秒动作抢拆 + 下播碰对加拆”双拍节奏，实现极速多巴胺循环。",
    banner: "assets/games/banner_1089991.jpg",
    icon: "assets/games/icon_1089991.jpg",
    screenshots: [
      "assets/shots/shot_1089991_1.jpg",
      "assets/shots/shot_1089991_2.jpg",
      "assets/shots/shot_1089991_3.jpg",
      "assets/shots/shot_1089991_4.jpg"
    ]
  },
  {
    id: "anchor",
    status: "open",
    featured: false,
    title: "锚定者 (Anchor)",
    category: "jam",
    categoryLabel: "CIGA GameJam · 单人原型",
    rating: "",
    fans: 0,
    fansText: "GitHub 开源",
    platform: "PC / GitHub 开源 Demo",
    tags: ["开源原型", "CIGA GameJam", "单人开发", "系统原型"],
    pitch: "CIGA GameJam 单人独立参赛作品，围绕空间锚定与高压生存机制构建的精炼动作原型，配套完整策划案与开源代码。",
    highlights: [
      "单人独立完成从核心机制原型设计、关卡节奏编排到可玩 Demo 实现的全流程。",
      "配套完整公开系统策划文档与 GitHub 开源仓库，直观展现核心玩法抽象与落地能力。"
    ],
    designNote: "在 48 小时极限约束下，以单一核心交互动词“锚定”撬动移动、防御与风险控制的三重玩法博弈。",
    banner: "assets/games/banner_anchor.svg",
    icon: "assets/brand/avatar_red_256.png",
    screenshots: [],
    externalUrl: "https://github.com/Rozen555/survivor-game",
    externalLabel: "查看 GitHub 原型"
  }
];

export const DESIGN_DOCS = [
  {
    code: "DOC // 01",
    type: "系统与关卡拆解",
    title: "《艾尔登法环》系统与关卡设计深度拆解案",
    summary: "从开放世界视觉引导、箱庭地牢立体动线、赐福节奏与战斗成长正反馈出发，系统性拆解魂系开放世界的关卡结构与系统耦合方法。",
    tags: ["关卡动线", "开放世界引导", "系统耦合"],
    link: "https://kcn8o859fn9p.feishu.cn/wiki/JJR0wZ6TNi4XZIkhJQIcwks1nvh",
    linkLabel: "阅读飞书拆解案"
  },
  {
    code: "DOC // 02",
    type: "原创系统策划案",
    title: "《锚定者》CIGA GameJam 完整系统设计文档",
    summary: "单人参赛独立作品的完整核心循环、机制验证表、风险收益模型与原型迭代记录，并附带可直接拉取运行的 GitHub 开源 Demo 仓库。",
    tags: ["核心循环", "GameJam", "机制原型"],
    link: "https://kcn8o859fn9p.feishu.cn/wiki/XfYcwAX6CioXE1kLBcacxuhRnDc",
    linkLabel: "阅读飞书策划案",
    secondaryLink: "https://github.com/Rozen555/survivor-game",
    secondaryLabel: "GitHub Demo"
  },
  {
    code: "DOC // 03",
    type: "商业化上线复盘",
    title: "从 0 到 3.89 万关注：《吞天》与多品类系统落地实践",
    summary: "聚焦系统/玩法设计一线实战：如何用“形态本相差异化 + 阶段成长三选一 + 跨宗合阵涌现”根治中小团队游戏的中后期玩法枯竭，跑通从原型到商业上线的完整闭环。",
    tags: ["玩法涌现", "留存节奏", "全链路交付"],
    actionGameId: "1007974",
    linkLabel: "体验《吞天》网页版与复盘"
  }
];
