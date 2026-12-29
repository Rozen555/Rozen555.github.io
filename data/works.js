// 赤锋工作室 · CrimsonEdge Studio 全量作品与策划档案配置
// 后续新增游戏只需在此列表添加一条记录即可自动渲染

export const STUDIO_CONFIG = {
  nameCn: "赤锋工作室",
  nameEn: "CRIMSONEDGE",
  alias: "CrimsonEdge",
  tagline: "一锋破局，只做让玩家真正上头的独立游戏",
  subTagline: "专注高爽感核心循环、鲜明美术辨识度与完整单机体验的独立游戏工作室与系统策划作品集。",
  taptapDeveloperUrl: "https://www.taptap.cn/developer/467456",
  githubUrl: "https://github.com/Rozen555",
  email: "17734010980@163.com",
  stats: [
    { value: "13", suffix: "+", label: "TapTap 线上公开作品" },
    { value: "5.8", suffix: "万+", label: "累计真实玩家关注" },
    { value: "9.3", suffix: "分", label: "代表作 TapTap 评分" },
    { value: "100", suffix: "%", label: "核心玩法自主原创设计" }
  ]
};

export const GAMES = [
  // ================= C 位三大主力作品 =================
  {
    id: "1007974",
    featured: true,
    featuredRank: 1,
    featuredBadge: "代表作 · 动作榜 #29",
    title: "吞天：我从蝼蚁吞成上古妖神",
    shortTitle: "吞天",
    category: "action",
    categoryLabel: "山海动作 ARPG",
    rating: "9.3",
    fans: 37702,
    fansText: "3.77万 关注",
    platform: "TapTap（移动端 / PC）",
    tags: ["山海经", "吞噬进化", "动作肉鸽", "横屏即时制"],
    pitch: "从一只蝼蚁起步，捕食积累血脉走向不同破茧分支，把山海异兽的狩猎本能与器官传承焊进爽快即时动作里。",
    highlights: [
      "9 阶血脉进化树与多路线破茧形态：盘绞、吸吞、振翅俯冲各自拥有独立本相被动与专属狩猎手感。",
      "旧形态器官传承 + 局内成长三选一构筑，彻底避免“换皮升数值”，让每一世进化都有质变打法。",
      "累计收获 3.77 万+ TapTap 玩家关注，曾登 TapTap 动作榜第 29 名，稳定保持 9.3 高口碑。"
    ],
    designNote: "核心系统设计重点解决“大鱼吃小鱼中后期单调”问题：将成长拆解为【捕食积累血脉 → 阶段三选一微变 → 破茧形态质变 + 妖王招式机制博弈】，并用脚底支点程序动画与 Lua GC 帧率治理稳住手机端流畅度。",
    banner: "assets/games/banner_1007974.jpg",
    icon: "assets/games/icon_1007974.jpg",
    url: "https://www.taptap.cn/app/1007974",
    ctaText: "前往 TapTap 游玩"
  },
  {
    id: "1124694",
    featured: true,
    featuredRank: 2,
    featuredBadge: "暗黑美学代表作",
    title: "失理少女 I：猩红修道院",
    shortTitle: "失理少女 I",
    category: "action",
    categoryLabel: "暗黑哥特回合 RPG",
    rating: "8.9",
    fans: 916,
    fansText: "916 关注",
    platform: "TapTap（横屏 1080p）",
    tags: ["暗黑哥特", "战术回合", "纯单机养成", "16位少女"],
    pitch: "踏入代罪的猩红修道院，与十六位身负诅咒的少女并肩作战——削韧破防、唤起狂渊黑化，撕碎延续三百年的契约枷锁。",
    highlights: [
      "纯单机良心体验：无付费数值墙，全图鉴 16 位暗黑哥特少女与全套 SSR 均可通过游玩寻访集齐。",
      "独创「理智值 × 狂渊黑化 × 削韧处决」策略回合框架，在压迫感与爆发翻盘之间建立强节奏张力。",
      "高统一度的猩红彩窗哥特视觉与沉浸式四幕交互剧场，TapTap 评分 8.9。"
    ],
    designNote: "立项核心在于用强风格化视觉与“风险收益双刃剑（理智消耗换取狂渊爆发）”拉开与普通回合制卡牌的体验差距，同时把局外养成与圣堂保底节奏做成零焦虑的单机闭环。",
    banner: "assets/games/banner_1124694.jpg",
    icon: "assets/games/icon_1124694.jpg",
    url: "https://www.taptap.cn/app/1124694",
    ctaText: "前往 TapTap 查看"
  },
  {
    id: "1019402",
    featured: true,
    featuredRank: 3,
    featuredBadge: "手绘经营 · Steam 筹备中",
    title: "仙门捡漏王",
    shortTitle: "仙门捡漏王",
    category: "sim",
    categoryLabel: "手绘修仙模拟经营",
    rating: "7.8",
    fans: 1424,
    fansText: "1,424 关注",
    platform: "TapTap / Steam 筹备",
    tags: ["淡墨手绘", "格子背包", "估价竞拍", "四身份剧本"],
    pitch: "修仙也要还债过日子！拆盲袋、拼异形储物袋、摆摊砍价、赌仓房竞拍，用一件件旧物逆天改命。",
    highlights: [
      "四大差异化开局身份（外门杂役、直播散修、落魄少主、宗门弃徒），各有独立还款压力与致富曲线。",
      "异形格子背包 × 载重取舍 × 坊市行情波动 × 盲盒仓房竞拍，构成极易上头的日循环决策流。",
      "标志性的“淡、简、平、松弛”淡墨手绘画风，并同步打造买断制横屏 Steam 扩展版。"
    ],
    designNote: "从零重构了回收经营类的中后期经济曲线：通过“身份专属经营手段 + 延迟到账/仓房竞拍高风险博弈 + 收藏图鉴长线目标”，避免同类游戏前 10 天爽完后迅速数值膨胀崩盘。",
    banner: "assets/games/banner_1019402.jpg",
    icon: "assets/games/icon_1019402.jpg",
    url: "https://www.taptap.cn/app/1019402",
    ctaText: "前往 TapTap 游玩"
  },

  // ================= 全系列其余作品 =================
  {
    id: "953233",
    featured: false,
    title: "杀死大海",
    category: "jam",
    categoryLabel: "横版动作肉鸽 · GameJam",
    rating: "9.1",
    fans: 4988,
    fansText: "4,988 关注",
    platform: "TapTap 聚光灯 GameJam",
    tags: ["9.1 高分", "轮回剧情", "三武器切换", "单人开发"],
    pitch: "黑潮吞没城市，你一次次回到灾难之夜。抡沉锚、挥潮刃、张长弓，跨世界七大流派自由混搭杀穿黑潮巨兽。",
    highlights: [
      "TapTap 聚光灯 GameJam 单人全栈独立开发作品，斩获 9.1 高分与近 5,000 关注。",
      "潮刃连斩 / 沉锚重击 / 长弓远射三种截然不同的动作节奏，配合翻滚弹反直面巨型首领。",
      "修仙、赛博、魔法、武侠、旧日、星际七大世界观词条同局碰撞。"
    ],
    designNote: "在极限 GameJam 周期内验证了“三武器手感差异化 + 轮回叙事钩子 + 跨世界构筑词条”的最小可行乐趣闭环。",
    banner: "assets/games/banner_953233.jpg",
    icon: "assets/games/icon_953233.jpg",
    url: "https://www.taptap.cn/app/953233",
    ctaText: "前往 TapTap 游玩"
  },
  {
    id: "997644",
    featured: false,
    title: "修仙：我能垂钓诸天万界",
    category: "xianxia",
    categoryLabel: "异物钓鱼 × 修仙模拟",
    rating: "8.9",
    fans: 5071,
    fansText: "5,071 关注",
    platform: "TapTap",
    tags: ["8.9 高分", "诸天异物", "张力提竿", "修仙养成"],
    pitch: "别人钓鱼，你从古井里钓诸天——飞剑、赛博义体，甚至泥头车都能上钩！",
    highlights: [
      "突破常规钓鱼边界的脑洞图鉴体系：修仙法宝、江湖秘籍、赛博义体、星际残骸全可入网。",
      "手感紧凑的浮漂抓机与拉锯张力博弈，搭配图鉴羁绊与境界突破的轻放置长线成长。",
      "累计 5,071 关注、8.9 高分好评。"
    ],
    designNote: "将强玩梗的“诸天离谱掉落奇观”与经典钓鱼拉锯正反馈结合，用极低上手门槛做出强社交晒图传播力。",
    banner: "assets/games/banner_997644.jpg",
    icon: "assets/games/icon_997644.jpg",
    url: "https://www.taptap.cn/app/997644",
    ctaText: "前往 TapTap 游玩"
  },
  {
    id: "1024038",
    featured: false,
    title: "昆墟人模拟器",
    category: "sim",
    categoryLabel: "赛博修仙人生模拟",
    rating: "8.0",
    fans: 4805,
    fansText: "4,805 关注",
    platform: "TapTap",
    tags: ["人生模拟", "黑色幽默", "手绘讽刺", "4,805 关注"],
    pitch: "在昆墟，修仙是一门生意。出生即背养育账本，考筑基证、挤高考飞升台，用一世选择活出自己的出路。",
    highlights: [
      "犀利又接地气的“现代现实 × 修仙体系”黑色幽默世界观，引发玩家强烈共鸣与社区热议。",
      "投胎十选三命格 + 童年到宗门全阶段规则切换 + 账单借贷与潜力预支机制。",
      "收获 4,805 玩家关注、8.0 口碑评分。"
    ],
    designNote: "用极强生活代入感的账单与阶段门槛包装人生模拟器，让每一个事件选项都直击现实取舍而非无聊堆属性。",
    banner: "assets/games/banner_1024038.jpg",
    icon: "assets/games/icon_1024038.jpg",
    url: "https://www.taptap.cn/app/1024038",
    ctaText: "前往 TapTap 游玩"
  },
  {
    id: "1143558",
    featured: false,
    title: "掌中仙宗：开局一座破山门",
    category: "xianxia",
    categoryLabel: "像素修仙策略自走棋",
    rating: "",
    fans: 865,
    fansText: "865 关注",
    platform: "TapTap（移动端 / PC）",
    tags: ["抢牌缝合", "九大宗门", "像素军团", "横屏策略"],
    pitch: "开局只有 3×3 破山门！打赢直接明抢敌宗秘牌，把剑阵、万魂幡、毒蛊缝在同一张棋盘上打穿 33 年天劫。",
    highlights: [
      "100 张秘牌、27 条开宗大道、40 组跨宗奇观合阵、36 件法宝与 48 道仙诏深度构筑。",
      "核心爽点“打赢抢牌 + 跨宗合阵”：让正道剑阵与魔道万魂幡撞出规则级连锁反应。",
      "九大修仙宗门拥有完全独立的底层规则与护山神兽，绝无数值换皮。"
    ],
    designNote: "打造了高密度涌现式策略棋盘：把传统自走棋的“买牌升星”重构为“征伐缴获敌宗建筑 + 跨宗叠放触发奇观质变”，并实现了 500+ 精绘像素素材零复用与广播级音频动态限幅。",
    banner: "assets/games/banner_1143558.jpg",
    icon: "assets/games/icon_1143558.jpg",
    url: "https://www.taptap.cn/app/1143558",
    ctaText: "前往 TapTap 查看"
  },
  {
    id: "1166662",
    featured: false,
    title: "万蛊灵境",
    category: "xianxia",
    categoryLabel: "奇虫嫁接 × 即时斗虫",
    rating: "8.1",
    fans: 701,
    fansText: "701 关注",
    platform: "TapTap",
    tags: ["8.1 高分", "跨种嫁接", "即时物理斗虫", "抓宠"],
    pitch: "收服 35 种奇虫，把不同物种的口器、翅翼与尾器自由跨种嫁接到一只虫身上，上台斗出离谱物理奇观！",
    highlights: [
      "19 种口器 × 13 种翅翼 × 14 种尾器自由跨物种拼接，外形与招式动作实时改写。",
      "巴掌大的孔雀跳蛛装上吞天巨口能活吞巨兜撞壁，13 组实战物理奇观自带名场面。",
      "TapTap 评分 8.1，主打明快奇幻博物联赛体验。"
    ],
    designNote: "以“部件级组装驱动物理招式涌现”为核心架构，避免纯比战力数值，让玩家把乐趣集中在发现离谱生态组合。",
    banner: "assets/games/banner_1166662.jpg",
    icon: "assets/games/icon_1166662.jpg",
    url: "https://www.taptap.cn/app/1166662",
    ctaText: "前往 TapTap 游玩"
  },
  {
    id: "1124676",
    featured: false,
    title: "我在末日焊战车",
    category: "action",
    categoryLabel: "网格拼装 × 公路肉鸽",
    rating: "",
    fans: 515,
    fansText: "515 关注",
    platform: "TapTap（移动端 / PC）",
    tags: ["车架即背包", "电焊融合", "末日飙车", "手绘漫画"],
    pitch: "把战车车架当背包！在有限格子里焊满机枪、炮台与异变核，踩死油门一路撞穿末日尸潮与机械巨兽。",
    highlights: [
      "融合「空间网格背包拼装」与「横屏公路飙车动作」双核玩法。",
      "同类武器电焊升星、异变核心邻接连携质变，以及 12 种蓝图传说融合武器。",
      "自带十大战区首领与完整 B 站 10 集全流程实况验证。"
    ],
    designNote: "将静态背包构筑转译到动态公路推进战场，让车架上的空间排布直接决定火力扇区、承伤结构与核心邻接加成。",
    banner: "assets/games/banner_1124676.jpg",
    icon: "assets/games/icon_1124676.jpg",
    url: "https://www.taptap.cn/app/1124676",
    ctaText: "前往 TapTap 游玩"
  },
  {
    id: "1104223",
    featured: false,
    title: "护航俱乐部模拟器",
    category: "sim",
    categoryLabel: "电竞搜打撤 × 大楼经营",
    rating: "",
    fans: 905,
    fansText: "905 关注",
    platform: "TapTap",
    tags: ["搜打撤", "双栋大楼", "55位手绘角色", "俱乐部经营"],
    pitch: "从街角破旧机房起步，招募电竞打手接单护航、亲自指挥搜打撤摸大红，一步步扩建成双栋豪门大厦！",
    highlights: [
      "8 阶总部 × A/B 双栋 12 大功能房与 16 组楼层共鸣，44 名 Q 版角色在大楼内活态穿梭互动。",
      "55 位原创手绘角色立绘（王牌打手、星探候选人、特色 VIP 金主）与红品拍卖行经济循环。",
      "将“摸金搜打撤刺激感”与“俱乐部经营扩建”无缝咬合。"
    ],
    designNote: "围绕“高风险高回报摸大红订单”搭建双层循环：微观单局撤离收益反哺宏观大楼功能房共鸣与王牌梯队建设。",
    banner: "assets/games/banner_1104223.jpg",
    icon: "assets/games/icon_1104223.jpg",
    url: "https://www.taptap.cn/app/1104223",
    ctaText: "前往 TapTap 查看"
  },
  {
    id: "1171842",
    featured: false,
    title: "荒山仙境",
    category: "xianxia",
    categoryLabel: "治愈像素 × 造景养成",
    rating: "",
    fans: 94,
    fansText: "94 关注",
    platform: "TapTap",
    tags: ["一雨绿荒山", "像素治愈", "65脉星图", "放置造景"],
    pitch: "开局只有一座光秃秃的云巅荒山！引泉蓄湖、拖云降雨，亲眼看枯崖一寸寸化作桃林绿洲与碧波瑶池。",
    highlights: [
      "极具治愈正反馈的地形实时绿化与引水蓄湖演出：手指拖云到哪，甘霖与花海便铺开到哪。",
      "65 脉洞天星图驱动四向扩张：灵木花海、瑶池大湖、晶石矿脉与御风自动采收。"
    ],
    designNote: "用极直观的“荒芜→葱郁”实时地貌视觉变化替代冰冷的数值跳字，拉满轻度休闲玩家的即时成就感。",
    banner: "assets/games/banner_1171842.jpg",
    icon: "assets/games/icon_1171842.jpg",
    url: "https://www.taptap.cn/app/1171842",
    ctaText: "前往 TapTap 查看"
  },
  {
    id: "1089991",
    featured: false,
    title: "今天一定出隐藏",
    category: "action",
    categoryLabel: "35秒高能拆包动作",
    rating: "",
    fans: 90,
    fansText: "90 关注",
    platform: "TapTap",
    tags: ["35秒一局", "93位角色", "6大流派", "连环翻牌"],
    pitch: "化身直播间主播，35 秒一局单指拖光圈狂拆满桌盲袋，下播许愿碰对连环翻牌冲刺隐藏烫金！",
    highlights: [
      "35 秒高密度超短单局，追击逃跑金包与护盾重包，蓄满热度一键全屏超载爆破。",
      "6 孔左轮弹巢配 93 位独立角色与 6 大羁绊流派，爽快易懂、碎片时间随时开一把。"
    ],
    designNote: "将盲盒拆包的赌性爽感浓缩为“35 秒动作抢拆 + 下播碰对加拆”双拍节奏，实现极速多巴胺循环。",
    banner: "assets/games/banner_1089991.jpg",
    icon: "assets/games/icon_1089991.jpg",
    url: "https://www.taptap.cn/app/1089991",
    ctaText: "前往 TapTap 查看"
  },
  {
    id: "1209196",
    featured: false,
    title: "拖车模拟器：滨海救援",
    category: "sim",
    categoryLabel: "3D 第一人称驾驶救援",
    rating: "",
    fans: 17,
    fansText: "最新上线",
    platform: "TapTap（3D 横屏）",
    tags: ["真3D驾驶", "物理拖车", "开放滨海", "第一人称"],
    pitch: "接手滨海 4S 清障汽修厂，驾平板拖车驰援沙滩陷车、跨海夜桥抛锚与花坛超跑，体验硬核物理清障救援。",
    highlights: [
      "支持座舱第一人称 / 第三人称自由切换，内置车载导航、实时后视镜、雨刮雷暴与车辙反馈。",
      "真实吨位悬挂惯性与下车拨动液压杆实操，打造极具沉浸感的 3D 职业驾驶体验。"
    ],
    designNote: "在轻量化小游戏引擎中探索真 3D 开放公路、载具物理悬挂与推门下车交互的一体化职业模拟体验。",
    banner: "assets/games/banner_1209196.jpg",
    icon: "assets/games/icon_1209196.jpg",
    url: "https://www.taptap.cn/app/1209196",
    ctaText: "前往 TapTap 查看"
  },
  {
    id: "anchor",
    featured: false,
    title: "锚定者 (Anchor)",
    category: "jam",
    categoryLabel: "CIGA GameJam · 单人原型",
    rating: "",
    fans: 0,
    fansText: "GitHub 开源",
    platform: "PC / GitHub 开源 Demo",
    tags: ["CIGA GameJam", "单人开发", "系统原型", "开源仓库"],
    pitch: "CIGA GameJam 单人独立参赛作品，围绕空间锚定与高压生存机制构建的精炼动作原型，配套完整策划案与开源代码。",
    highlights: [
      "单人独立完成从核心机制原型设计、关卡节奏编排到可玩 Demo 实现的全流程。",
      "配套完整公开系统策划文档与 GitHub 开源仓库，直观展现核心玩法抽象与落地能力。"
    ],
    designNote: "在 48 小时极限约束下，以单一核心交互动词“锚定”撬动移动、防御与风险控制的三重玩法博弈。",
    banner: "assets/games/banner_anchor.svg",
    icon: "assets/brand/avatar_red_256.png",
    url: "https://github.com/Rozen555/survivor-game",
    ctaText: "查看 GitHub 仓库"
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
    title: "从 0 到 3.77 万关注：《吞天》与多品类系统落地实践",
    summary: "聚焦系统/玩法设计一线实战：如何用“形态本相差异化 + 阶段成长三选一 + 跨宗合阵涌现”根治中小团队游戏的中后期玩法枯竭，跑通从原型到商业上线的完整闭环。",
    tags: ["玩法涌现", "留存节奏", "全链路交付"],
    actionGameId: "1007974",
    linkLabel: "查看《吞天》项目复盘"
  }
];
