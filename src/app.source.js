/**
 * ============================================================
 * 陕西国钰演艺有限公司 · 抽屉式精简主页 & 场景速配交互引擎
 * 图片严格保持原8张不变，合并方案与设备至侧滑抽屉，彻底告别主页重复冗长
 * ============================================================
 */
const SITE_CONFIG = {
  brandName: "陕西国钰演艺有限公司",
  brandEn: "GUOYU CULTURE & STAGE ART",
  phoneRaw: "13609176488",
  phoneDisplay: "136-0917-6488",
  wechatId: "WX13609176488",
  serviceArea: "本市星级酒店及周边乡镇农村（全城及下乡均可免费勘测搭建）",
  workHours: "每日 08:30 - 22:00（节假日与吉日全天候接单）",
  address: "自有 2000㎡ 布幔桁架、专业舞美灯具、线阵音响与舞台设备仓（欢迎预约看样）",

  coupon: {
    enabled: true,
    amount: "¥ 600",
    tag: "LIMITED WEDDING VOUCHER · 档期礼遇",
    title: "新客预约锁档 · 专属舞美现金抵扣券",
    condition: "酒店/农村布幔布置或灯光音响组合满 ¥4,800 直接抵扣，另享免费上门勘测场地",
    remaining: 12,
    buttonText: "立即登记领取优惠券"
  },

  /* 主页四大核心业务横向手风琴画幅 */
  pillars: [
    {
      key: "decor",
      index: "01",
      en: "AUTHENTIC WEDDING SCENES",
      title: "婚礼现场实景布置",
      priceHint: "¥ 3,600 起",
      countText: "6 大实景风格色系",
      image: "assets/images/scene-champagne-dome.jpg",
      desc: "涵盖香槟水晶轻奢殿堂、暗场红丝绒星光T台、新中式红金扇韵、农村院坝露天红纱花塔、国风竹韵出阁礼宴与韩系奶油飘纱迎宾，酒店与乡村皆可实景落地。",
      tags: ["香槟水晶殿堂", "暗场红金舞美", "农村院坝红幔", "国风出阁礼宴"]
    },
    {
      key: "lighting",
      index: "02",
      en: "PRO STAGE LIGHTING",
      title: "专业舞美光束灯具",
      priceHint: "¥ 2,600 / 场起",
      countText: "2 套硬核灯具阵列",
      image: "assets/images/light-fixture-2.jpg",
      desc: "自有 380W 大口径光学光束摇头灯矩阵与 CRI≥92 高显指暖白面光灯，彻底告别顶灯昏黄与大棚偏暗，人物肤色清透自然、原图直出。",
      tags: ["380W光束矩阵", "高显指暖白面光", "资深灯光师驻场"]
    },
    {
      key: "audio",
      index: "03",
      en: "LINE-ARRAY ACOUSTICS",
      title: "演出级线阵音响系统",
      priceHint: "¥ 1,800 / 场起",
      countText: "2 套扩声与调音控台",
      image: "assets/images/audio-linearray.jpg",
      desc: "配备四联装高声压线性阵列主音箱、双 18 寸超重低音炮及 MIDAS 数字电动推子调音台，农村露天百桌流水席也能清澈饱满、绝不啸叫破音。",
      tags: ["四联线阵主箱", "双18寸超低音", "MIDAS数字调音"]
    },
    {
      key: "stage",
      index: "04",
      en: "MODULAR TRUSS & STAGE",
      title: "国标桁架与调平舞台",
      priceHint: "¥ 6,500 起",
      countText: "全地形龙门架与T台",
      image: "assets/images/stage-truss.jpg",
      desc: "高承重国标铝合金四柱方阵桁架与雷亚架毫米级调平主舞台，高低不平的水泥院坝同样稳如磐石，配套防滑镜面/黑晶T台与隐藏走线。",
      tags: ["国标铝合金方阵", "高低地面毫米调平", "镜面/黑晶T台"]
    }
  ],

  /* 展厅与侧滑大抽屉统一的「6款真实婚礼场景分类 + 5款硬核设备」合集 */
  catalog: [
    {
      id: "decor-champagne-dome",
      category: "decor",
      subCategory: "champagne",
      subCategoryLabel: "香槟轻奢系",
      typeBadge: "实景案例 · 香槟轻奢系",
      title: "香槟金穹顶垂幔 · 水晶吊灯轻奢殿堂",
      price: "¥ 6,800 起",
      image: "assets/images/scene-champagne-dome.jpg",
      summary: "挑高香槟金立柱与圆穹顶对称拉纱，搭配璀璨水晶珠帘立柱、欧式鎏金枝形吊灯与饱满白系花艺阶梯。",
      specs: ["香槟金立体穹顶幔", "璀璨水晶珠帘柱", "欧式鎏金枝形吊灯", "酒店/全包暗场通用"],
      features: [
        "高克重香槟金垂感冰丝圆穹顶与两侧对称挑高立柱布幔",
        "配套双侧通顶水晶珠帘柱、复古欧式金色水晶吊灯与纯白花艺簇",
        "适合星级酒店宴会厅或农村全包暗场大棚，尽显温柔殿堂仪式感"
      ]
    },
    {
      id: "decor-red-runway",
      category: "decor",
      subCategory: "red-dark",
      subCategoryLabel: "暗场红金系",
      typeBadge: "实景案例 · 暗场红金系",
      title: "暗场红丝绒高定垂幔 · 星光水晶T台盛典",
      price: "¥ 6,200 起",
      image: "assets/images/scene-red-runway.jpg",
      summary: "高克重正红丝绒垂幔与银色星光水晶帘交织，配合舞美光束图案投射T台与烛光路引，大气恢弘。",
      specs: ["高克重正红丝绒幔", "星光银色水晶帘", "图案光束投影T台", "专属字母花艺主景"],
      features: [
        "多组对称正红高定褶皱垂幔搭配竖向闪烁水晶珠帘，层次分明",
        "中央定制新人专属字母艺术标识与红金飘带花艺吊顶造型",
        "黑色礼宾T台配合顶部光束图案投射、透明烛台路引与玫瑰花瓣"
      ]
    },
    {
      id: "decor-redgold-fan",
      category: "decor",
      subCategory: "red-dark",
      subCategoryLabel: "暗场红金系",
      typeBadge: "实景案例 · 暗场红金系",
      title: "新中式红金亮片纱幔 · 流金扇韵光影主舞台",
      price: "¥ 5,800 起",
      image: "assets/images/scene-redgold-fan.jpg",
      imageFocus: "center 34%",
      summary: "璀璨红金星光褶皱大幕对称垂落，中央融合新中式鎏金折扇与双环花艺，顶部四联追光立体勾勒。",
      specs: ["红金星光亮片大幕", "鎏金折扇双环主景", "顶部四联光束打光", "饱满红金花艺路引"],
      features: [
        "高饱和红金星光质感对称大幕，在光束照射下呈现出华丽光泽",
        "主舞台中央定制新中式鎏金圆扇、飘逸金竹线条与霓虹灯牌",
        "通道两侧铺设浓郁红橙秋色繁花路引与暖光电子蜡烛阵列"
      ]
    },
    {
      id: "decor-rural-red",
      category: "decor",
      subCategory: "rural-outdoor",
      subCategoryLabel: "农村/户外红韵",
      typeBadge: "实景案例 · 农村/户外爆款",
      title: "农村院坝/户外晴空 · 双层红纱垂幔玫瑰花塔",
      price: "¥ 4,600 起",
      image: "assets/images/scene-rural-red.jpg",
      summary: "专为农村自建院坝、乡镇广场及户外露天婚宴打造，加厚抗风桁架搭双层波浪红幔与立体玫瑰花塔。",
      specs: ["加厚抗风桁架底座", "双层对称大波浪红幔", "中央立体玫瑰花塔", "满铺喜庆迎宾红毯"],
      features: [
        "国标铝合金架稳固搭建高挑正红拉纱背景，双侧对称大弧度波浪垂幔",
        "中央耸立立体红玫瑰花柱配定制新人字母牌、悬浮水晶球与欧式水晶路引灯",
        "户外自然阳光下正红浓郁喜庆，配套满铺红地毯与两侧饱满鲜花绿植造景"
      ]
    },
    {
      id: "decor-chinese-chuge",
      category: "decor",
      subCategory: "chinese-chuge",
      subCategoryLabel: "国风出阁礼宴",
      typeBadge: "实景案例 · 国风出阁/喜宴",
      title: "国风新中式出阁礼宴 · 竹韵双喜立体主背景",
      price: "¥ 4,200 起",
      image: "assets/images/scene-chinese-chuge.jpg",
      summary: "专为新娘出阁礼宴、回门宴及中式喜宴设计，朱砂红错层硬景融合水墨翠竹圆拱、立体大双喜与宫灯。",
      specs: ["朱砂红错层定制硬景", "水墨翠竹圆拱屏风", "立体大双喜与宫灯", "出阁/回门/订婚优选"],
      features: [
        "雅致朱砂红错层主题背景板（可定制出阁礼宴/新婚盛典及新人姓名）",
        "搭配国风水墨竹影拱形屏风、立体精雕大红双喜、金色宫灯与青花瓷珍珠摆件",
        "台前环绕中式红粉暖黄繁花花艺与喜字红灯笼，长辈亲友赞不绝口"
      ]
    },
    {
      id: "decor-cream-welcome",
      category: "decor",
      subCategory: "champagne",
      subCategoryLabel: "韩系清新飘纱",
      typeBadge: "实景案例 · 韩系清新飘纱",
      title: "韩系奶油香槟弧形飘纱 · 森系铃兰迎宾/仪式区",
      price: "¥ 3,600 起",
      image: "assets/images/scene-cream-welcome.jpg",
      summary: "温柔奶油香槟色多层弧形拉纱搭配垂挂铃兰花串与森系自然繁花，适合迎宾留影区、订婚或庭院仪式。",
      specs: ["奶油香槟多层弧形纱", "垂挂铃兰仙气花串", "森系白绿紫繁花瀑", "迎宾留影/庭院仪式"],
      features: [
        "轻盈柔滑的奶油香槟色布幔做不对称高低弧形垂挂，立体灵动不呆板",
        "点缀多串浪漫白色铃兰吊花、新人专属立体英文名牌与森系高低花丛",
        "既可作为酒店大厅独立高颜值迎宾合影区，也可作订婚宴/小院主仪式背景"
      ]
    },
    {
      id: "lighting-beam",
      category: "lighting",
      typeBadge: "专业灯具实拍 · 旗舰光影",
      title: "380W 光束摇头灯矩阵 · 殿堂舞美灯光套装",
      price: "¥ 5,800 / 场",
      image: "assets/images/light-fixture-2.jpg",
      summary: "大口径高透镀膜镜头 380W 光束摇头灯桁架阵列，打造极具震撼力的开场灯光秀与立体光束。",
      specs: ["380W光束灯16-32台", "双远程追光灯", "氛围薄雾机", "DMX专人编程控台"],
      features: [
        "350W/380W 光束摇头灯矩阵 + 染色帕灯组，光束锐利饱满",
        "针对新人入场、誓言、交杯酒等环节提前编程一键切换光效",
        "资深灯光师提前进场吊装对光，典礼全程一对一控台值守"
      ]
    },
    {
      id: "lighting-par",
      category: "lighting",
      typeBadge: "灯具细节实拍 · 显白补光",
      title: "高显指暖白面光与染色补光灯具套装",
      price: "¥ 2,600 / 场",
      image: "assets/images/light-fixture-1.jpg",
      summary: "精选 CRI≥92 高显色光学舞台灯具，彻底解决酒店顶灯发黄与大棚昏暗痛点，还原清透肤色。",
      specs: ["CRI≥92高显指光学", "静音散热灯体", "背景染色洗墙", "含灯光师控场"],
      features: [
        "纯正香槟暖白面光均匀铺光，跟拍照片与摄像机直出不偏色",
        "背景洗墙染色灯精准勾勒布幔褶皱立体层次感",
        "配备独立追光灯与 DMX512 调光控台，性价比极高"
      ]
    },
    {
      id: "audio-linearray",
      category: "audio",
      typeBadge: "线阵音响实拍 · 百桌扩声",
      title: "高声压专业线性阵列音响与双18寸超低音",
      price: "¥ 3,800 / 场",
      image: "assets/images/audio-linearray.jpg",
      summary: "四联装演出级线阵全频模块搭配双 18 寸超重低音炮，专为农村露天百桌大席与大型宴会厅配置。",
      specs: ["四联装线阵主箱", "双18寸超重低音", "舞台返听×2", "远程防啸叫无线麦"],
      features: [
        "高声压远射程均匀覆盖，前排不震耳、后排亲戚听得清清楚楚",
        "支持农村流水席大型歌舞演出、乐队伴奏及大场面婚礼扩声",
        "包含高功率功放机柜、返听音箱与专业调音师全程驻场"
      ]
    },
    {
      id: "audio-mixer",
      category: "audio",
      typeBadge: "数字调音台实拍 · 仪式扩声",
      title: "MIDAS 数字调音控台与酒店仪式音响套装",
      price: "¥ 1,800 / 场",
      image: "assets/images/audio-mixer.jpg",
      summary: "替代酒店老旧破音喇叭，采用 MIDAS 多路电动推子数字调音台与全频主箱，人声温暖透亮。",
      specs: ["MIDAS数字调音台", "智能防啸叫抑制", "一拖四高保真麦", "调音师配合切歌"],
      features: [
        "多路 EQ 与动态精细调校，彻底杜绝婚礼现场刺耳啸叫与断频",
        "配备全频主音箱 2-4 只 + 低音炮 + 新人隐形领夹麦",
        "调音师提前进场试音彩排，全程配合司仪丝滑切歌控音"
      ]
    },
    {
      id: "stage-truss",
      category: "stage",
      typeBadge: "桁架舞台实拍 · 硬核底座",
      title: "国标铝合金龙门桁架方阵 + 调平舞台T台",
      price: "¥ 6,500 起",
      image: "assets/images/stage-truss.jpg",
      summary: "进场装饰前的硬核骨架实景：四柱高承重铝合金桁架方阵与毫米级调平舞台、黑晶/镜面T台。",
      specs: ["国标铝合金方阵架", "雷亚架毫米级调平", "10-16m黑晶/镜面T台", "可选P2.6高清LED屏"],
      features: [
        "无论酒店光滑石材还是农村高低水泥院坝，均可精准调平零晃动",
        "整齐黑色折裥舞台礼宾裙边 + 全隐藏式安全电源走线",
        "支持按需加配高清 LED 主副屏及大型灯光音响吊挂龙门架"
      ]
    }
  ],

  /* 四大真实场景智能套餐速配 */
  scenes: {
    rural: {
      pill: "农村院坝 / 村口露天 · 30-80桌优选",
      budget: "组合参考价 ¥ 11,600 起",
      title: "农村院坝户外双层红幔花塔 + 线阵音响 + 调平舞台",
      desc: "采用国钰真实乡村户外爆款方案：加厚抗风铝合金架搭双层大波浪喜庆红幔与玫瑰花塔，配合雷亚架水泥地调平舞台与四联装线阵音响，在老家院坝办出震撼排面。",
      drawerKey: "decor",
      drawerBtnText: "查看全部 6 款婚礼实景",
      photos: [
        { catalogId: "decor-rural-red", label: "农村/户外红纱花塔实景" },
        { catalogId: "audio-linearray", label: "百桌覆盖线阵音响" }
      ],
      combo: [
        "户外抗风桁架双层对称大波浪红幔 + 玫瑰花塔",
        "雷亚架水泥地毫米级调平主舞台 + 满铺迎宾红毯",
        "四联装演出级线阵音响 + 双18寸超低音",
        "高显指暖白补光面光灯组 + 专人驻场调音控光"
      ]
    },
    hotel: {
      pill: "星级 / 本地酒店宴会厅 · 15-45桌优选",
      budget: "组合参考价 ¥ 14,400 起",
      title: "酒店香槟水晶穹顶 / 暗场红丝绒 + 380W光束秀 + 数字控音",
      desc: "可选温柔殿堂级「香槟金穹顶水晶吊灯」或恢弘大气「暗场红丝绒星光T台 / 新中式流金扇韵」实景布置，搭配 380W 光束矩阵与 MIDAS 数字控音，原图直出大片质感。",
      drawerKey: "decor",
      drawerBtnText: "查看香槟与暗场红金实景细节",
      photos: [
        { catalogId: "decor-champagne-dome", label: "香槟穹顶水晶殿堂实景" },
        { catalogId: "decor-red-runway", label: "暗场红丝绒光影T台实景" }
      ],
      combo: [
        "香槟金穹顶水晶珠帘 / 暗场红丝绒星光主舞台任选",
        "380W 光束摇头灯矩阵 + 图案投影与远程追光",
        "MIDAS 数字调音控台 + 高保真防啸叫无线麦",
        "配套韩系奶油飘纱迎宾区 + 灯光调音双师驻场"
      ]
    },
    chuge: {
      pill: "女方出阁宴 / 回门宴 / 订婚仪式专享",
      budget: "组合参考价 ¥ 7,600 起",
      title: "国风竹韵双喜出阁主舞台 + 韩系奶油飘纱迎宾留影 + 仪式音响",
      desc: "专为新娘出阁礼宴、回门喜宴及精致订婚宴搭配：内场采用朱砂红竹韵双喜新中式立体背景，厅外搭配韩系奶油香槟弧形飘纱合影区，中式喜庆与清新出片一步到位。",
      drawerKey: "decor",
      drawerBtnText: "查看出阁礼宴与迎宾区实拍",
      photos: [
        { catalogId: "decor-chinese-chuge", label: "国风新中式出阁礼宴实景" },
        { catalogId: "decor-cream-welcome", label: "韩系奶油飘纱迎宾区实景" }
      ],
      combo: [
        "国风新中式「出阁礼宴」竹韵双喜宫灯立体主舞台",
        "韩系奶油香槟弧形飘纱 + 铃兰森系鲜花迎宾留影区",
        "MIDAS 数字调音仪式音响套装（人声清亮不啸叫）",
        "高显指暖白面光补光灯组（新娘敬茶合影显白清透）"
      ]
    },
    rental: {
      pill: "婚庆同行 / 企业庆典 / 单项租赁直出",
      budget: "单项直租 ¥ 1,800 / 场起",
      title: "自有 2000㎡ 舞美仓直出 · 灯光音响架子灵活单租",
      desc: "已有婚庆花艺方案，只需单独升级现场灯光、专业音响或舞台桁架？国钰自有仓储直出无中间商加价，包运输、包进场吊装搭建、包专业技术员全程控台。",
      drawerKey: "stage",
      drawerBtnText: "查看全系硬件单租报价",
      photos: [
        { catalogId: "stage-truss", label: "国标铝合金方阵与舞台" },
        { catalogId: "audio-mixer", label: "MIDAS专业数字调音台" }
      ],
      combo: [
        "单租演出级线阵音响 / 仪式音响（含调音师）",
        "单租 380W 光束灯 / 高显指面光帕灯（含灯光师）",
        "单租国标铝合金龙门桁架 / 雷亚架调平舞台T台",
        "按场次透明计价 · 提前进场联调零失误保障"
      ]
    }
  },

  /* 新增板块：手风琴抽屉式常见筹备问答 */
  faqs: [
    {
      q: "农村院坝地面不平、旁边有砖墙杂物不好看，真能搭出酒店那种效果吗？",
      a: "完全可以，这正是我们的拿手强项！我们会先用雷亚架可调底座将高低不平的水泥院坝做毫米级水平调平，确保舞台稳固不晃；再用铝合金架子配合高克重不透光冰丝顶幔与四周遮丑围幔做360°包裹，杂乱背景全部遮严实，配上暖白面光灯一打，内部视觉和星级宴会厅几乎无异。"
    },
    {
      q: "如果婚礼当天遇到刮风下雨天气，户外和农村架子布幔、灯光音响怎么保障安全？",
      a: "安全永远是第一底线。农村与户外搭建我们一律采用国标加厚铝合金桁架并配备重型防风压舱配重块及斜拉加固结构；所有户外电源接口均做离地防潮防水包裹保护，并在勘测场地时同步制定雨棚防雨导水与应急预案。"
    },
    {
      q: "我可以不要全套布置，单独租你们的音响、灯光或者舞台架子吗？包技术员吗？",
      a: "当然支持！我们拥有 2000㎡ 自有设备仓，既接全案婚礼布置，也常年提供灯光、线阵音响、舞台桁架的单项直租。所有租赁套餐均已包含专车往返运输、提前进场安装调试，以及婚礼当天专业灯光师/调音师全程驻场控台，无需您再额外找人操作。"
    },
    {
      q: "上门看场地测量收费吗？报价单写好之后会不会临时加收运输费或加班费？",
      a: "本市酒店及周边乡镇农村我们均提供免费上门实地勘测服务。测量完成后会给您出具列明灯具台数、音箱型号、舞台米数及布幔范围的一口价明细单，所有运输装卸与驻场人工均写明在内，绝无任何现场临时坐地起价或隐形消费。"
    },
    {
      q: "好日子档期紧，一般建议提前多久联系你们预订？",
      a: "五一、十一、腊月及周末黄道吉日往往同一天有多场酒店与农村婚宴同时用设备。虽然我们自有仓储库存充足，但资深灯光师、调音师及热门色系布幔名额有限，建议确定婚期后提前 1～3 个月加微信（WX13609176488）先免费查档锁定。"
    }
  ],

  /* 新增板块：公司荣誉牌匾与企业资质背书（可随时替换为真实获奖名称与年份） */
  honors: [
    {
      badge: "INDUSTRY EXCELLENCE",
      year: "年度荣誉授牌",
      title: "区域品质婚庆舞美示范单位",
      issuer: "婚庆礼仪与文化演艺行业评选",
      desc: "表彰在星级酒店与品质乡村婚礼架子布幔造型、高显指舞美灯光视觉呈现中的标杆执行力。"
    },
    {
      badge: "SAFETY & RIGGING",
      year: "工程安全认证",
      title: "舞台桁架与声光安全合规企业",
      issuer: "演艺舞美工程安全标准认证",
      desc: "全系采用国标加厚铝合金龙门架与雷亚架调平系统，户外防风配重与用电规范连续多年保持零事故。"
    },
    {
      badge: "INTEGRITY BRAND",
      year: "口碑诚信认证",
      title: "重合同守信用 · 透明消费商家",
      issuer: "商业信用与口碑联合认证",
      desc: "坚持免费上门勘测、一口价明细清单签约、全程零隐形增项，累计服务 800+ 场盛典收获高度赞誉。"
    },
    {
      badge: "STRATEGIC PARTNER",
      year: "特约合作授牌",
      title: "多家星级酒店与大型庆典特约舞美商",
      issuer: "本地主流宴会酒店及政企活动合作",
      desc: "依托 2000㎡ 自有布幔、380W 光束矩阵与演出级线阵音响直出仓，长期保障各类大型宴会与文艺演出。"
    }
  ],

  credentials: [
    {
      code: "CERT 01",
      title: "正规文化传媒企业营业资质",
      detail: "陕西国钰演艺有限公司正规工商注册经营，支持签订正式舞美服务/设备租赁合同及开具正规发票。"
    },
    {
      code: "CERT 02",
      title: "资深灯光师与音响调音师持证团队",
      detail: "核心控台技术员均具备多年大型晚会与婚礼现场编程调音经验，拒绝临时外聘新手顶岗。"
    },
    {
      code: "CERT 03",
      title: "农村露天大席防风调平专项作业标准",
      detail: "针对乡村不平水泥院坝与大棚环境建立标准化水平调平、压舱配重及防潮防雨电源保护流程。"
    },
    {
      code: "CERT 04",
      title: "一线专业演艺硬件正版采购体系",
      detail: "全仓配备 MIDAS 数字控台、四联高声压线阵音箱、380W 镀膜光学摇头灯及高克重环保阻燃布幔。"
    }
  ],

  /* 选购配置台可选单项增配（与 8 款核心方案设备共同组成 12 项标准化财务清单条目） */
  addons: [
    {
      id: "addon-followspot",
      category: "lighting",
      categoryLabel: "舞美灯光增配",
      title: "2500W 远程大功率双追光灯组（含追光师）",
      unitPrice: 1200,
      unitLabel: "场",
      summary: "新娘入场与交接仪式双角度立体高光追光，人物轮廓清透醒目。",
      specs: ["双机位远程追光", "高显指光学光斑", "专人跟灯操作"]
    },
    {
      id: "addon-wirelessmic",
      category: "audio",
      categoryLabel: "音响话筒增配",
      title: "U段防啸叫无线手持麦/领夹麦增配组（一拖四）",
      unitPrice: 600,
      unitLabel: "套",
      summary: "适合多机位司仪互动、证婚人致辞及乐队嘉宾演出扩声。",
      specs: ["远距不断频", "智能防啸叫", "高保真拾音头"]
    },
    {
      id: "addon-ledscreen",
      category: "stage",
      categoryLabel: "舞台大屏增配",
      title: "P2.6 高清婚礼主舞台 LED 视频大屏（含播控）",
      unitPrice: 2800,
      unitLabel: "场",
      summary: "高刷新率室内外高清 LED 屏幕，支持婚纱照轮播与动态背景主视觉。",
      specs: ["P2.6高刷新大屏", "无缝拼接画质", "含视频控台师"]
    },
    {
      id: "addon-stagefx",
      category: "stage",
      categoryLabel: "舞台特效增配",
      title: "舞台仙境干冰云海机 + 安全电子冷焰火特效组",
      unitPrice: 800,
      unitLabel: "套",
      summary: "营造贴地翻涌云海与仪式高潮星光喷泉，安全无烟不呛人。",
      specs: ["贴地仙境云海", "入场高潮点亮", "安全环保无异味"]
    }
  ],

  /* 补充板块：真实办酒主家与合作方落地口碑档案 */
  reviews: [
    {
      sceneBadge: "农村自建院坝 · 45桌流水席",
      quote: "老家院坝水泥地有点斜，东边还有一堵旧砖墙。国钰师傅提前一天下乡，用雷亚架调得平平整整，高克重香槟冰丝布幔一围一吊顶，亲戚进来都以为进了城里五星级酒店！四联线阵音响在45桌露天一点杂音啸叫都没有。",
      gear: "全包架子波浪布幔 + 雷亚架调平舞台 + 四联装线阵音响 + 高显指暖白面光",
      host: "陈先生（新郎主家）",
      location: "兴隆镇自建院坝婚宴"
    },
    {
      sceneBadge: "星级酒店无柱厅 · 32桌晚宴",
      quote: "对比了三家舞美，国钰有自己的大仓库果然不一样。24台380W光束灯开场秀震撼全场，最惊喜的是暖白面光灯打在脸上特别清透，摄影师当天发来的原图完全不发黄偏色，一分钱隐形加价都没有！",
      gear: "星级酒店高定层次垂幔 + 380W光束摇头灯矩阵 + MIDAS数字控音",
      host: "林女士 & 周先生",
      location: "国际大酒店3楼宴会厅"
    },
    {
      sceneBadge: "乡镇文化广场大棚 · 68桌大席",
      quote: "68桌大场面加上婚礼前夜突然刮风下雨，本来特别担心架子和音响。结果他们用的全部是国标粗铝合金方阵加压舱配重块，电源线全部离地防水包裹，第二天典礼稳如泰山，后排几十米外老人听司仪说话清清楚楚。",
      gear: "国标铝合金龙门方阵 + 全套遮丑围幔 + 线阵主箱×4 + 双18寸超低音",
      host: "张叔（办酒主家）",
      location: "幸福镇文化广场大棚"
    },
    {
      sceneBadge: "婚庆同行单项直租 · 声光控台",
      quote: "我们做定制花艺策划，遇到高要求客户一直固定调国钰的380W灯具和MIDAS调音师。设备成色极新、不转包不掉链子，灯光师和调音师全程跟司仪彩排对点，省心程度满分。",
      gear: "单租 380W光束矩阵 + 双远程追光灯 + MIDAS M32数字调音套装",
      host: "赵老师（婚礼策划主理人）",
      location: "市区多家酒店长期合作"
    },
    {
      sceneBadge: "韩系迎宾与出阁喜宴 · 26桌礼宴",
      quote: "女儿出阁宴选了国钰的国风朱砂红竹韵双喜主舞台，迎宾区搭了韩系奶油香槟弧形飘纱配铃兰花串，既有传统喜庆韵味又特别清新出片，亲友进门都在拍照夸好看！",
      gear: "国风竹韵双喜出阁主背景 + 韩系奶油飘纱迎宾区 + MIDAS仪式音响 + 暖白面光",
      host: "苏女士（新娘母亲）",
      location: "城区瑞景宴会厅出阁喜宴"
    },
    {
      sceneBadge: "企业周年庆典 · 舞台声光全包",
      quote: "公司300人庆典晚会，从上门勘测、签对公合同开发票到进场搭建非常规范。网页上直接勾选好灯光音响舞台出财务结算单，我们财务报批一目了然，现场乐队和领导讲话扩声效果一流！",
      gear: "国标龙门桁架舞台 + P2.6高清LED大屏 + 线阵音响 + 380W灯光秀",
      host: "王经理（某制造企业行政部）",
      location: "开发区企业园区晚会"
    }
  ]
};

/* ============================================================
   工具函数：复制文本、Toast & 滚动锁同步
   ============================================================ */
let toastTimer = null;
function showToast(message) {
  const toastEl = document.getElementById("toast");
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("is-show");
  }, 3000);
}

async function copyText(text, successMsg) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    showToast(successMsg);
  } catch {
    showToast(`请手动复制：${text}`);
  }
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function syncBodyScrollLock() {
  const anyOpen =
    document.getElementById("catalogDrawer")?.classList.contains("is-open") ||
    document.getElementById("contactModal")?.classList.contains("is-open") ||
    document.getElementById("lightboxModal")?.classList.contains("is-open") ||
    document.getElementById("couponModal")?.classList.contains("is-open") ||
    document.getElementById("financialReportModal")?.classList.contains("is-open") ||
    document.getElementById("exitRetentionModal")?.classList.contains("is-open") ||
    document.getElementById("adminLoginModal")?.classList.contains("is-open") ||
    document.getElementById("adminDashboard")?.classList.contains("is-open") ||
    document.getElementById("mobileNav")?.classList.contains("is-open");
  document.body.style.overflow = anyOpen ? "hidden" : "";
}

/* ============================================================
   动态弹出引擎 (Scroll-Pop Choreography)
   ============================================================ */
let animObserver = null;
function observeAnimations(root = document) {
  const els = root.querySelectorAll("[data-anim]");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-in"));
    return;
  }

  if (!animObserver) {
    animObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (entry.isIntersecting) {
            const delay = Number(el.dataset.delay || 0);
            el.style.transitionDelay = `${delay}ms`;
            el.classList.add("is-in");
          } else if (entry.boundingClientRect.top > window.innerHeight * 0.96) {
            el.style.transitionDelay = "0ms";
            el.classList.remove("is-in");
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -44px 0px" }
    );
  }

  els.forEach((el) => animObserver.observe(el));
  // 兜底：栏目切换后，已在视口内的元素立即显现，避免整屏空白
  const revealVisible = () => {
    const vh = window.innerHeight;
    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.height > 0 && r.top < vh && r.bottom > 0) el.classList.add("is-in");
    });
  };
  requestAnimationFrame(() => requestAnimationFrame(revealVisible));
  setTimeout(revealVisible, 500);
}

/* ============================================================
   数字跳动计数器 & 首屏舞台流金粒子
   ============================================================ */
function initCounters() {
  const counters = document.querySelectorAll("[data-counter]");
  if (!counters.length || !("IntersectionObserver" in window)) return;

  const animateCounter = (el) => {
    const target = Number(el.dataset.counter || 0);
    const duration = 1400;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );
  counters.forEach((c) => io.observe(c));
}

function initStageParticles() {
  const canvas = document.getElementById("stageParticles");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let w = 0;
  let h = 0;
  const resize = () => {
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
  };
  resize();
  window.addEventListener("resize", resize, { passive: true });

  const count = window.innerWidth < 768 ? 18 : 34;
  const particles = Array.from({ length: count }, () => ({
    x: Math.random() * (w || 1200),
    y: Math.random() * (h || 800),
    r: Math.random() * 2.4 + 0.8,
    vy: -(Math.random() * 0.34 + 0.12),
    vx: (Math.random() - 0.5) * 0.22,
    alpha: Math.random() * 0.55 + 0.15,
    phase: Math.random() * Math.PI * 2
  }));

  let heroVisible = true;
  const heroEl = document.getElementById("heroSection");
  if ("IntersectionObserver" in window && heroEl) {
    new IntersectionObserver((entries) => {
      heroVisible = entries[0].isIntersecting;
    }).observe(heroEl);
  }

  const render = () => {
    if (heroVisible && w > 0 && h > 0) {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += 0.02;
        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;

        const a = p.alpha * (0.65 + 0.35 * Math.sin(p.phase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(235, 208, 150, ${a.toFixed(3)})`;
        ctx.fill();
      }
    }
    requestAnimationFrame(render);
  };
  requestAnimationFrame(render);
}

/* ============================================================
   绑定基础配置信息
   ============================================================ */
function applySiteConfig() {
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.getAttribute("data-bind");
    if (SITE_CONFIG[key]) el.textContent = SITE_CONFIG[key];
  });

  document.querySelectorAll("[data-phone-link]").forEach((el) => {
    el.setAttribute("href", `tel:${SITE_CONFIG.phoneRaw}`);
  });

  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

/* ============================================================
   CHAPTER 01：渲染四大核心业务横向手风琴画幅
   ============================================================ */
function renderPillars() {
  const wrap = document.getElementById("pillarsAccordion");
  if (!wrap) return;

  wrap.innerHTML = SITE_CONFIG.pillars
    .map(
      (p, idx) => `
      <article class="pillar-panel ${idx === 0 ? "is-expanded" : ""}" data-pillar="${p.key}" tabindex="0" role="button" aria-label="${p.title}：点击展开简介">
        <img src="${p.image}" alt="${p.title}" class="pillar-bg" loading="lazy" />
        <div class="pillar-shade"></div>

        <div class="pillar-top">
          <span class="pillar-index">${p.index}</span>
          <span class="pillar-count-badge">${p.countText}</span>
        </div>

        <div class="pillar-bottom">
          <span class="pillar-en">${p.en}</span>
          <h3 class="pillar-title">${p.title}</h3>
          <span class="pillar-price-hint">${p.priceHint}</span>

          <div class="pillar-reveal-box">
            <p class="pillar-desc">${p.desc}</p>
            <div class="pillar-tags">
              ${p.tags.map((t) => `<span>❖ ${t}</span>`).join("")}
            </div>
            <button type="button" class="btn btn-gold btn-sm" data-goto-showroom="${p.key}">
              <span>查看此板块方案与报价</span>
              <span class="btn-arrow" aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  const panels = wrap.querySelectorAll(".pillar-panel");
  panels.forEach((panel) => {
    // 桌面端鼠标移入即丝滑横向展开该画幅
    panel.addEventListener("pointerenter", () => {
      if (window.innerWidth > 1080) {
        panels.forEach((el) => el.classList.remove("is-expanded"));
        panel.classList.add("is-expanded");
      }
    });

    // 点击画幅：仅在移动端展开/收起预览（已关闭点击跳转到详情抽屉）
    panel.addEventListener("click", (e) => {
      if (e.target.closest("[data-open-drawer], [data-goto-showroom]")) return;
      if (!panel.classList.contains("is-expanded")) {
        panels.forEach((el) => el.classList.remove("is-expanded"));
        panel.classList.add("is-expanded");
      }
    });
  });
}

/* ============================================================
   CHAPTER 02：渲染三大场景智能速配台
   ============================================================ */
function renderSceneMatcher(sceneKey = "rural") {
  const stage = document.getElementById("matcherStage");
  const scene = SITE_CONFIG.scenes[sceneKey];
  if (!stage || !scene) return;

  const photoHtml = scene.photos
    .map((ph) => {
      const idx = SITE_CONFIG.catalog.findIndex((c) => c.id === ph.catalogId);
      const item = SITE_CONFIG.catalog[idx] || SITE_CONFIG.catalog[0];
      return `
        <div class="matcher-photo" data-catalog-zoom="${idx >= 0 ? idx : 0}" role="button" tabindex="0" aria-label="放大查看：${item.title}">
          <img src="${item.image}" alt="${item.title}" loading="lazy" />
          <span>${ph.label} ↗</span>
        </div>
      `;
    })
    .join("");

  stage.innerHTML = `
    <div class="matcher-content-grid">
      <div class="matcher-visuals">
        ${photoHtml}
      </div>
      <div class="matcher-info">
        <div class="matcher-badge-row">
          <span class="matcher-scene-pill">${scene.pill}</span>
          <span class="matcher-budget">${scene.budget}</span>
        </div>
        <h3>${scene.title}</h3>
        <p>${scene.desc}</p>
        <ul class="matcher-combo-list">
          ${scene.combo.map((c) => `<li>${c}</li>`).join("")}
        </ul>
        <div class="matcher-actions">
          <button type="button" class="btn btn-gold" data-apply-scene-combo="${sceneKey}">
            <span>🧾 一键将此推荐组合加入选购单</span>
            <span class="btn-arrow" aria-hidden="true">→</span>
          </button>
          <button type="button" class="btn btn-outline" data-open-drawer="${scene.drawerKey}">
            <span>${scene.drawerBtnText}</span>
          </button>
          <button type="button" class="btn btn-outline" data-open-contact="场景速配：${scene.title}（${scene.budget}）">
            <span>按此配置咨询档期</span>
          </button>
        </div>
      </div>
    </div>
  `;
}

/* ============================================================
   CHAPTER 04：渲染公司荣誉鎏金牌匾墙 + 资质背书抽屉
   ============================================================ */
function renderHonors() {
  const grid = document.getElementById("honorsGrid");
  const credWrap = document.getElementById("credentialsList");
  const drawerBox = document.getElementById("honorsDrawerBox");
  const toggleBtn = document.getElementById("honorsDrawerToggle");
  const toggleLabel = document.getElementById("honorsTriggerLabel");

  if (grid && SITE_CONFIG.honors) {
    grid.innerHTML = SITE_CONFIG.honors
      .map(
        (h, idx) => `
        <article class="honor-plaque" data-anim="pop-up" data-delay="${idx * 85}">
          <div class="plaque-inner-frame">
            <div class="plaque-top-row">
              <span class="plaque-wreath" aria-hidden="true">
                <svg viewBox="0 0 48 48" fill="none">
                  <path d="M15 36c-6-4-9-11-8-19 3 1 5 4 6 7-2-5-1-10 2-14 2 3 3 6 2 10 1-4 3-7 6-9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                  <path d="M33 36c6-4 9-11 8-19-3 1-5 4-6 7 2-5 1-10-2-14-2 3-3 6-2 10-1-4-3-7-6-9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                  <polygon points="24,14 26.4,19 32,19.7 27.9,23.6 28.9,29.2 24,26.5 19.1,29.2 20.1,23.6 16,19.7 21.6,19" fill="currentColor" opacity="0.9"/>
                  <path d="M16 39h16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
                </svg>
              </span>
              <div class="plaque-meta-tags">
                <span class="plaque-en-badge">${h.badge}</span>
                <span class="plaque-year">${h.year}</span>
              </div>
            </div>

            <h3 class="plaque-title">${h.title}</h3>
            <div class="plaque-issuer"><span>授牌/认证：</span>${h.issuer}</div>
            <p class="plaque-desc">${h.desc}</p>
          </div>
        </article>
      `
      )
      .join("");
  }

  if (credWrap && SITE_CONFIG.credentials) {
    credWrap.innerHTML = SITE_CONFIG.credentials
      .map(
        (c) => `
        <div class="credential-item">
          <span class="credential-code">${c.code}</span>
          <div>
            <h4>${c.title}</h4>
            <p>${c.detail}</p>
          </div>
        </div>
      `
      )
      .join("");
  }

  if (toggleBtn && drawerBox && !toggleBtn.dataset.bound) {
    toggleBtn.dataset.bound = "1";
    toggleBtn.addEventListener("click", () => {
      const willOpen = !drawerBox.classList.contains("is-open");
      drawerBox.classList.toggle("is-open", willOpen);
      toggleBtn.setAttribute("aria-expanded", String(willOpen));
      drawerBox.querySelector(".honors-drawer-content")?.setAttribute("aria-hidden", String(!willOpen));
      if (toggleLabel) toggleLabel.textContent = willOpen ? "收起名录" : "展开名录";
    });
  }
}

/* ============================================================
   CHAPTER 05：渲染手风琴折叠抽屉问答 (FAQ Drawers)
   ============================================================ */
function renderFaqs() {
  const wrap = document.getElementById("faqAccordion");
  if (!wrap) return;

  wrap.innerHTML = SITE_CONFIG.faqs
    .map(
      (item, idx) => `
      <div class="faq-item" data-anim="fade-up" data-delay="${idx * 65}">
        <button type="button" class="faq-trigger" aria-expanded="false">
          <div class="faq-q-wrap">
            <span class="faq-num">Q${idx + 1}</span>
            <span class="faq-question">${item.q}</span>
          </div>
          <span class="faq-icon" aria-hidden="true">+</span>
        </button>
        <div class="faq-drawer" aria-hidden="true">
          <div class="faq-drawer-inner">
            <p class="faq-answer">${item.a}</p>
          </div>
        </div>
      </div>
    `
    )
    .join("");

  wrap.addEventListener("click", (e) => {
    const trigger = e.target.closest(".faq-trigger");
    if (!trigger) return;
    const parent = trigger.closest(".faq-item");
    const willOpen = !parent.classList.contains("is-open");

    wrap.querySelectorAll(".faq-item").forEach((el) => {
      el.classList.remove("is-open");
      el.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
      el.querySelector(".faq-drawer")?.setAttribute("aria-hidden", "true");
    });

    if (willOpen) {
      parent.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
      parent.querySelector(".faq-drawer")?.setAttribute("aria-hidden", "false");
    }
  });
}

/* ============================================================
   核心侧滑大抽屉 (#catalogDrawer)：统一展示方案报价 + 硬核设备参数
   ============================================================ */
let activeDrawerCategory = "all";
let activeDrawerDecorSub = "all";

function renderDrawerItems(filter = "all", decorSub = activeDrawerDecorSub) {
  activeDrawerCategory = filter;
  if (filter !== "decor" && filter !== "all") {
    activeDrawerDecorSub = "all";
  } else {
    activeDrawerDecorSub = decorSub;
  }
  const body = document.getElementById("drawerBody");
  if (!body) return;

  document.querySelectorAll("#drawerTabs .drawer-tab").forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.dfilter === filter);
  });

  const list = SITE_CONFIG.catalog
    .map((item, originalIndex) => ({ ...item, originalIndex }))
    .filter((item) => {
      if (filter !== "all" && item.category !== filter) return false;
      if (filter === "decor" && activeDrawerDecorSub !== "all") {
        return item.subCategory === activeDrawerDecorSub;
      }
      return true;
    });

  const subBarHtml =
    filter === "decor"
      ? `
      <div class="drawer-subfilter-row" role="tablist" aria-label="抽屉内婚礼风格细分">
        <button type="button" class="subfilter-chip ${activeDrawerDecorSub === "all" ? "is-active" : ""}" data-drawer-sub="all">全部实景 (6)</button>
        <button type="button" class="subfilter-chip ${activeDrawerDecorSub === "champagne" ? "is-active" : ""}" data-drawer-sub="champagne">香槟韩系 (2)</button>
        <button type="button" class="subfilter-chip ${activeDrawerDecorSub === "red-dark" ? "is-active" : ""}" data-drawer-sub="red-dark">暗场红金 (2)</button>
        <button type="button" class="subfilter-chip ${activeDrawerDecorSub === "rural-outdoor" ? "is-active" : ""}" data-drawer-sub="rural-outdoor">农村/户外 (1)</button>
        <button type="button" class="subfilter-chip ${activeDrawerDecorSub === "chinese-chuge" ? "is-active" : ""}" data-drawer-sub="chinese-chuge">国风出阁 (1)</button>
      </div>
    `
      : "";

  body.innerHTML =
    subBarHtml +
    list
      .map(
        (item, idx) => `
      <article class="drawer-item-card" style="animation-delay: ${idx * 45}ms">
        <div class="drawer-item-media" data-catalog-zoom="${item.originalIndex}" role="button" tabindex="0" aria-label="点击放大查看：${escapeHtml(item.title)}">
          <img src="${item.image}" alt="${escapeHtml(item.title)}" loading="lazy" ${item.imageFocus ? `style="object-position:${item.imageFocus}"` : ""} />
          <span class="drawer-item-type">${escapeHtml(item.typeBadge)}</span>
          <span class="drawer-zoom-hint">放大完整实景图 ↗</span>
        </div>
        <div class="drawer-item-content">
          <div class="drawer-item-head">
            <h4 class="drawer-item-title">${item.title}</h4>
            <span class="drawer-item-price">${item.price}</span>
          </div>
          <p class="drawer-item-summary">${item.summary}</p>
          <div class="drawer-hw-chips">
            ${item.specs.map((s) => `<span>${s}</span>`).join("")}
          </div>
          <ul class="drawer-item-list">
            ${item.features.map((f) => `<li>${f}</li>`).join("")}
          </ul>
          <div class="drawer-item-foot">
            <button type="button" class="btn btn-outline btn-xs" data-catalog-zoom="${item.originalIndex}">大图与参数</button>
            <button type="button" class="btn btn-outline btn-xs btn-cart-toggle ${orderCart.has(item.id) ? "is-in-cart" : ""}" data-toggle-cart="${escapeHtml(item.id)}">
              ${orderCart.has(item.id) ? `✓ 已入清单 (×${orderCart.get(item.id)})` : "＋ 加入选购单"}
            </button>
            <button type="button" class="btn btn-gold btn-xs" data-open-contact="${escapeHtml(item.title)}（${escapeHtml(item.price)}）">
              <span>咨询 →</span>
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  body.scrollTop = 0;
}

function openCatalogDrawer(category = "all") {
  const drawer = document.getElementById("catalogDrawer");
  if (!drawer) return;
  renderDrawerItems(category);
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  syncBodyScrollLock();
}

function closeCatalogDrawer() {
  const drawer = document.getElementById("catalogDrawer");
  if (!drawer) return;
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  syncBodyScrollLock();
}

/* ============================================================
   咨询弹窗 & 高清大图 Lightbox（可在抽屉上层叠加打开）
   ============================================================ */
let currentContactTopic = "档期与方案咨询";

function openContactModal(topic) {
  currentContactTopic = topic || "档期与方案咨询";
  const modal = document.getElementById("contactModal");
  const topicEl = document.getElementById("modalTopicText");
  const hintEl = document.getElementById("modalWechatHint");
  if (topicEl) topicEl.textContent = currentContactTopic;
  if (hintEl) {
    hintEl.textContent = `微信号：${SITE_CONFIG.wechatId} · 粘贴至微信添加`;
  }
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  syncBodyScrollLock();
}

function closeContactModal() {
  const modal = document.getElementById("contactModal");
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  syncBodyScrollLock();
}

function openLightbox(index) {
  const item = SITE_CONFIG.catalog[index];
  if (!item) return;

  const modal = document.getElementById("lightboxModal");
  const imgEl = document.getElementById("lightboxImg");
  imgEl.src = item.image;
  imgEl.alt = item.title;

  document.getElementById("lightboxTag").textContent = item.typeBadge;
  document.getElementById("lightboxTitle").textContent = item.title;
  document.getElementById("lightboxDesc").textContent = item.summary;
  document.getElementById("lightboxPrice").textContent = item.price;
  document.getElementById("lightboxSpecs").innerHTML = item.specs
    .map((s) => `<span class="spec-chip">❖ ${s}</span>`)
    .join("");

  const consultBtn = document.getElementById("lightboxConsultBtn");
  consultBtn.onclick = () => {
    closeLightbox();
    openContactModal(`${item.title}（${item.price}）`);
  };

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  syncBodyScrollLock();
}

function closeLightbox() {
  const modal = document.getElementById("lightboxModal");
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  syncBodyScrollLock();
}

/* ============================================================
   事件绑定与滚动交互总控
   ============================================================ */
function initEvents() {
  const header = document.getElementById("siteHeader");
  const floatingDock = document.getElementById("floatingDock");
  const backToTop = document.getElementById("backToTop");
  const progressEl = document.getElementById("scrollProgress");
  const heroImg = document.getElementById("heroParallaxImg");
  const parallaxEls = document.querySelectorAll("[data-parallax]");
  const timelineEl = document.getElementById("processTimeline");
  const timelineFill = document.getElementById("timelineFill");
  const compactSteps = document.querySelectorAll(".compact-step");

  let ticking = false;
  const updateOnScroll = () => {
    const y = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;

    if (progressEl && docH > 0) {
      progressEl.style.transform = `scaleX(${Math.min(Math.max(y / docH, 0), 1).toFixed(4)})`;
    } else if (progressEl) {
      progressEl.style.transform = "scaleX(0)";
    }

    header.classList.toggle("is-scrolled", y > 36 || activeColumnView !== "home");
    if (floatingDock) { const shouldShow = y > 280 || activeColumnView !== "home"; floatingDock.classList.toggle("is-visible", shouldShow); if (y > (window.__lastDockY || 0) + 12 && y > 320) floatingDock.classList.add("is-dock-hidden"); else if (y < (window.__lastDockY || 0) - 8 || y <= 120) floatingDock.classList.remove("is-dock-hidden"); window.__lastDockY = y; }

    if (activeColumnView === "home" && heroImg && y < window.innerHeight * 1.2) {
      heroImg.style.transform = `translate3d(0, ${(y * 0.16).toFixed(1)}px, 0) scale(1.04)`;
      parallaxEls.forEach((el) => {
        const speed = Number(el.dataset.parallax || 0);
        el.style.marginTop = `${(y * speed).toFixed(1)}px`;
      });
    }

    if (activeColumnView === "strength" && timelineEl && timelineFill) {
      const rect = timelineEl.getBoundingClientRect();
      const triggerPoint = window.innerHeight * 0.78;
      const progress = Math.min(Math.max((triggerPoint - rect.top) / Math.max(rect.height, 1), 0.25), 1);
      timelineFill.style.transform = `scaleY(${progress.toFixed(3)})`;

      compactSteps.forEach((step) => {
        const sr = step.getBoundingClientRect();
        step.classList.toggle("is-lit", sr.top < triggerPoint);
      });
    }

    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    },
    { passive: true }
  );
  updateOnScroll();

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // 鼠标追光 & 3D 名片倾斜
  document.querySelectorAll(".spotlight-zone").forEach((zone) => {
    zone.addEventListener("pointermove", (e) => {
      const r = zone.getBoundingClientRect();
      const x = (((e.clientX - r.left) / r.width) * 100).toFixed(1);
      const y = (((e.clientY - r.top) / r.height) * 100).toFixed(1);
      zone.style.setProperty("--spot-x", `${x}%`);
      zone.style.setProperty("--spot-y", `${y}%`);
    });
  });

  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      if (window.innerWidth < 900) return;
      const r = card.getBoundingClientRect();
      const dx = (e.clientX - r.left) / r.width - 0.5;
      const dy = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${(dx * 10).toFixed(2)}deg) rotateX(${(-dy * 10).toFixed(2)}deg)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });

  // 移动端抽屉菜单
  const navToggle = document.getElementById("navToggle");
  const mobileNav = document.getElementById("mobileNav");
  const toggleMobileNav = (forceClose = false) => {
    const isOpen = forceClose ? false : !mobileNav.classList.contains("is-open");
    mobileNav.classList.toggle("is-open", isOpen);
    mobileNav.setAttribute("aria-hidden", String(!isOpen));
    navToggle.setAttribute("aria-expanded", String(isOpen));
    syncBodyScrollLock();
  };

  navToggle.addEventListener("click", () => toggleMobileNav());
  mobileNav.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => toggleMobileNav(true));
  });

  // 场景速配切换
  const matcherTabs = document.getElementById("matcherTabs");
  if (matcherTabs) {
    matcherTabs.addEventListener("click", (e) => {
      const tab = e.target.closest(".matcher-tab");
      if (!tab) return;
      matcherTabs.querySelectorAll(".matcher-tab").forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      renderSceneMatcher(tab.dataset.scene);
    });
  }

  // 侧滑大抽屉内部标签切换
  const drawerTabs = document.getElementById("drawerTabs");
  if (drawerTabs) {
    drawerTabs.addEventListener("click", (e) => {
      const tab = e.target.closest(".drawer-tab");
      if (!tab) return;
      renderDrawerItems(tab.dataset.dfilter);
    });
  }

  document.getElementById("drawerConsultBtn")?.addEventListener("click", () => {
    const catNames = {
      all: "全系方案与设备报价",
      decor: "酒店/农村架子布幔方案",
      lighting: "专业舞美灯光租赁",
      audio: "演出级线阵音响租赁",
      stage: "舞台与国标桁架搭建"
    };
    copyText(
      SITE_CONFIG.wechatId,
      `已复制微信号 ${SITE_CONFIG.wechatId}！可向顾问咨询「${catNames[activeDrawerCategory] || "方案报价"}」`
    );
  });

  // 全局点击事件委托
  document.addEventListener("click", (e) => {
    const showroomTrigger = e.target.closest("[data-goto-showroom]");
    if (showroomTrigger) {
      const targetCat = showroomTrigger.getAttribute("data-goto-showroom") || "all";
      renderShowroom(targetCat, "all");
      switchColumnView("catalog");
      return;
    }

    const drawerTrigger = e.target.closest("[data-open-drawer]");
    if (drawerTrigger) {
      openCatalogDrawer(drawerTrigger.getAttribute("data-open-drawer") || "all");
      return;
    }

    if (e.target.closest("[data-close-drawer]") || e.target.id === "catalogDrawer") {
      closeCatalogDrawer();
      return;
    }

    const zoomTrigger = e.target.closest("[data-catalog-zoom]");
    if (zoomTrigger) {
      openLightbox(Number(zoomTrigger.getAttribute("data-catalog-zoom")));
      return;
    }

    const openBtn = e.target.closest("[data-open-contact]");
    if (openBtn) {
      openContactModal(openBtn.getAttribute("data-open-contact"));
      return;
    }

    if (e.target.closest("[data-copy-wechat]")) {
      copyText(SITE_CONFIG.wechatId, `已复制官方微信号：${SITE_CONFIG.wechatId}，欢迎打开微信添加！`);
      return;
    }

    if (e.target.closest("[data-copy-phone]")) {
      copyText(SITE_CONFIG.phoneRaw, `已复制咨询热线：${SITE_CONFIG.phoneDisplay}`);
      return;
    }

    if (e.target.closest("[data-close-modal]") || e.target.id === "contactModal") {
      closeContactModal();
      return;
    }

    if (e.target.closest("[data-close-lightbox]") || e.target.id === "lightboxModal") {
      closeLightbox();
      return;
    }

    if (e.target.closest("[data-open-coupon]")) {
      openCouponModal();
      return;
    }

    if (e.target.closest("[data-close-coupon]") || e.target.id === "couponModal") {
      closeCouponModal();
      return;
    }

    if (e.target.closest("[data-close-admin-login]") || e.target.id === "adminLoginModal") {
      closeAdminLoginModal();
      return;
    }

    if (e.target.closest("[data-close-report]") || e.target.id === "financialReportModal") {
      closeFinancialReport();
      return;
    }

    if (e.target.closest("[data-close-retention]")) {
      closeExitRetention();
      return;
    }

    const viewTabBtn = e.target.closest("[data-view-tab]");
    if (viewTabBtn) {
      e.preventDefault();
      switchColumnView(viewTabBtn.getAttribute("data-view-tab"));
      return;
    }

    const switchViewEl = e.target.closest("[data-switch-view]");
    if (switchViewEl) {
      e.preventDefault();
      switchColumnView(switchViewEl.getAttribute("data-switch-view"));
      return;
    }

    const drawerSubBtn = e.target.closest("[data-drawer-sub]");
    if (drawerSubBtn) {
      renderDrawerItems("decor", drawerSubBtn.getAttribute("data-drawer-sub") || "all");
      return;
    }

    const sceneComboBtn = e.target.closest("[data-apply-scene-combo]");
    if (sceneComboBtn) {
      const sk = sceneComboBtn.getAttribute("data-apply-scene-combo");
      const comboMap = {
        rural: ["decor-rural-red", "audio-linearray", "stage-truss", "lighting-par"],
        hotel: ["decor-champagne-dome", "lighting-beam", "audio-mixer", "stage-truss"],
        chuge: ["decor-chinese-chuge", "decor-cream-welcome", "audio-mixer", "lighting-par"],
        rental: ["lighting-beam", "audio-linearray", "stage-truss"]
      };
      (comboMap[sk] || []).forEach((id) => {
        if (!orderCart.has(id)) orderCart.set(id, 1);
      });
      syncAllOrderUI();
      switchColumnView("order");
      showToast("已将该场景黄金组合带入选购清单，可按需增减并生成财务报表！");
      return;
    }

    const toggleCartBtn = e.target.closest("[data-toggle-cart]");
    if (toggleCartBtn) {
      const id = toggleCartBtn.getAttribute("data-toggle-cart");
      if (orderCart.has(id)) {
        orderCart.delete(id);
        showToast("已从选购清单移除");
      } else {
        orderCart.set(id, 1);
        showToast("已加入选购清单！点击顶部「选购财务单」即可生成报表");
      }
      syncAllOrderUI();
      return;
    }
  });

  document.getElementById("drawerGoOrderBtn")?.addEventListener("click", () => {
    closeCatalogDrawer();
    switchColumnView("order");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (document.getElementById("exitRetentionModal")?.classList.contains("is-open")) {
        closeExitRetention();
      } else if (document.getElementById("financialReportModal")?.classList.contains("is-open")) {
        closeFinancialReport();
      } else if (document.getElementById("lightboxModal")?.classList.contains("is-open")) {
        closeLightbox();
      } else if (document.getElementById("contactModal")?.classList.contains("is-open")) {
        closeContactModal();
      } else if (document.getElementById("couponModal")?.classList.contains("is-open")) {
        closeCouponModal();
      } else if (document.getElementById("adminLoginModal")?.classList.contains("is-open")) {
        closeAdminLoginModal();
      } else if (document.getElementById("adminDashboard")?.classList.contains("is-open")) {
        closeAdminDashboard();
      } else if (document.getElementById("catalogDrawer")?.classList.contains("is-open")) {
        closeCatalogDrawer();
      }
    }
  });

  document.getElementById("copyInquiryAndWechat").addEventListener("click", () => {
    copyText(
      SITE_CONFIG.wechatId,
      `已复制微信号 ${SITE_CONFIG.wechatId}！添加后可直接说明「${currentContactTopic}」`
    );
  });
}

/* ============================================================
   优惠券领取、后端数据同步 & 商家管理后台系统
   ============================================================ */
const ADMIN_TOKEN_KEY = "guoyu_admin_token";
const LOCAL_OVERRIDES_KEY = "guoyu_local_overrides";
const LOCAL_LEADS_KEY = "guoyu_local_leads";
const LOCAL_ORDERS_KEY = "guoyu_local_orders";

let cachedAdminLeads = [];
let cachedAdminOrders = [];
let lastClaimedVoucher = "";
let currentViewingOrder = null;

/* 购物车 / 选购清单状态: itemId -> qty */
const orderCart = new Map();
let activeOrderCat = "all";

function mergeOverridesIntoConfig(overrides) {
  if (!overrides || typeof overrides !== "object") return;

  if (overrides.coupon && typeof overrides.coupon === "object") {
    Object.assign(SITE_CONFIG.coupon, overrides.coupon);
  }

  if (overrides.company && typeof overrides.company === "object") {
    for (const k of ["brandName", "phoneRaw", "phoneDisplay", "wechatId", "serviceArea", "workHours", "address"]) {
      if (overrides.company[k]) SITE_CONFIG[k] = overrides.company[k];
    }
  }

  if (overrides.catalogOverrides && typeof overrides.catalogOverrides === "object") {
    SITE_CONFIG.catalog.forEach((item) => {
      const ov = overrides.catalogOverrides[item.id];
      if (ov) {
        if (ov.title) item.title = ov.title;
        if (ov.price) item.price = ov.price;
      }
    });

    // 同步四大业务封面的起步价展示
    const firstByCat = {};
    SITE_CONFIG.catalog.forEach((c) => {
      if (!firstByCat[c.category]) firstByCat[c.category] = c.price;
    });
    SITE_CONFIG.pillars.forEach((p) => {
      if (firstByCat[p.key]) p.priceHint = firstByCat[p.key];
    });
  }

  if (Array.isArray(overrides.honorsOverrides) && overrides.honorsOverrides.length) {
    overrides.honorsOverrides.forEach((ov, idx) => {
      if (SITE_CONFIG.honors[idx] && ov) {
        if (ov.title) SITE_CONFIG.honors[idx].title = ov.title;
        if (ov.issuer) SITE_CONFIG.honors[idx].issuer = ov.issuer;
        if (ov.desc) SITE_CONFIG.honors[idx].desc = ov.desc;
      }
    });
  }
}

function applyCouponUI() {
  const c = SITE_CONFIG.coupon;
  const sec = document.getElementById("couponSection");
  const dockBtn = document.getElementById("dockCouponBtn");
  const isEnabled = Boolean(c.enabled);

  if (sec) sec.hidden = !isEnabled;
  if (dockBtn) dockBtn.hidden = !isEnabled;

  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el && val !== undefined) el.textContent = String(val);
  };

  setTxt("couponAmountDisplay", c.amount);
  setTxt("couponRemainingDisplay", c.remaining);
  setTxt("couponTagDisplay", c.tag);
  setTxt("couponTitleDisplay", c.title);
  setTxt("couponConditionDisplay", c.condition);
  setTxt("couponBtnTextDisplay", c.buttonText || "立即登记领取优惠券");
  setTxt("dockCouponAmount", String(c.amount).replace(/\s+/g, ""));

  setTxt("modalCouponAmount", c.amount);
  setTxt("modalCouponTitle", c.title);
  setTxt("modalCouponCond", c.condition);

  // 同步退出挽留专页优惠券展示
  setTxt("retAmountHighlight", c.amount);
  setTxt("retTicketAmount", c.amount);
  setTxt("retTicketTitle", c.title);
  setTxt("retTicketCond", c.condition);
  setTxt("retTicketRem", c.remaining);

  // 同步选购结算台优惠抵扣提示
  const couponNum = parsePriceNumber(c.amount) || 600;
  const orderVoucherRow = document.getElementById("orderVoucherRow");
  if (orderVoucherRow) orderVoucherRow.hidden = !isEnabled;
  setTxt("checkoutCouponHint", `满 ¥4,800 立减 ¥${couponNum.toLocaleString()}`);
}

function refreshAllLiveUI() {
  applySiteConfig();
  applyCouponUI();
  renderPillars();
  renderShowroom(activeShowroomFilter);
  syncAllOrderUI();
  observeAnimations(document);
  if (document.getElementById("catalogDrawer")?.classList.contains("is-open")) {
    renderDrawerItems(activeDrawerCategory);
  }
}

async function fetchDynamicConfig() {
  try {
    const res = await fetch("/api/config", { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      if (data.ok && data.config) {
        mergeOverridesIntoConfig(data.config);
        refreshAllLiveUI();
        return;
      }
    }
  } catch {
    // 若在纯本地静态文件双击打开模式下，自动降级读取 localStorage
    try {
      const localRaw = localStorage.getItem(LOCAL_OVERRIDES_KEY);
      if (localRaw) {
        mergeOverridesIntoConfig(JSON.parse(localRaw));
        refreshAllLiveUI();
      }
    } catch {
      /* ignore */
    }
  }
  applyCouponUI();
}

/* ---------------- 客户领券弹窗逻辑 ---------------- */
function openCouponModal() {
  if (!SITE_CONFIG.coupon.enabled) {
    showToast("当前优惠券活动已结束，可直接联系顾问咨询优惠");
    return;
  }
  const modal = document.getElementById("couponModal");
  document.getElementById("couponFormView").hidden = false;
  document.getElementById("couponSuccessView").hidden = true;
  document.getElementById("claimFormError").textContent = "";
  applyCouponUI();

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  syncBodyScrollLock();
}

function closeCouponModal() {
  const modal = document.getElementById("couponModal");
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  syncBodyScrollLock();
}

function initCouponClaimSystem() {
  const form = document.getElementById("couponClaimForm");
  const errEl = document.getElementById("claimFormError");
  const submitBtn = document.getElementById("claimSubmitBtn");

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    errEl.textContent = "";

    const name = document.getElementById("claimName").value.trim();
    const phone = document.getElementById("claimPhone").value.trim();
    const weddingDate = document.getElementById("claimDate").value.trim();
    const venueType = document.getElementById("claimVenue").value;
    const note = document.getElementById("claimNote").value.trim();

    if (!name) {
      errEl.textContent = "请填写您的称呼（如：张先生 / 李女士）";
      return;
    }
    if (!phone || phone.length < 5) {
      errEl.textContent = "请填写正确的手机号码或微信号，方便核销优惠";
      return;
    }

    submitBtn.disabled = true;
    let voucherCode = "";

    try {
      const res = await fetch("/api/coupons/claim", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, weddingDate, venueType, note })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        errEl.textContent = data.error || "提交失败，请稍后重试";
        submitBtn.disabled = false;
        return;
      }
      voucherCode = data.voucherCode;
      if (data.coupon) {
        Object.assign(SITE_CONFIG.coupon, data.coupon);
        applyCouponUI();
      }
    } catch {
      // 纯静态打开模式降级存储
      voucherCode = `GY${String(Math.floor(1000 + Math.random() * 9000))}`;
      const localLeads = JSON.parse(localStorage.getItem(LOCAL_LEADS_KEY) || "[]");
      localLeads.unshift({
        id: Date.now(),
        name,
        phone,
        wedding_date: weddingDate,
        venue_type: venueType,
        note,
        coupon_title: SITE_CONFIG.coupon.title,
        coupon_amount: SITE_CONFIG.coupon.amount,
        voucher_code: voucherCode,
        status: "pending",
        created_at: new Date().toLocaleString("zh-CN", { hour12: false })
      });
      localStorage.setItem(LOCAL_LEADS_KEY, JSON.stringify(localLeads));
    }

    submitBtn.disabled = false;
    lastClaimedVoucher = voucherCode;
    markCouponClaimedInSession(voucherCode);
    form.reset();

    document.getElementById("successCouponAmount").textContent = SITE_CONFIG.coupon.amount;
    document.getElementById("successCouponTitle").textContent = SITE_CONFIG.coupon.title;
    document.getElementById("successVoucherCode").textContent = voucherCode;
    document.getElementById("couponFormView").hidden = true;
    document.getElementById("couponSuccessView").hidden = false;
  });

  document.getElementById("copyVoucherAndWechatBtn")?.addEventListener("click", () => {
    const textToCopy = SITE_CONFIG.wechatId;
    copyText(
      textToCopy,
      `已复制官方微信号 ${SITE_CONFIG.wechatId}（您的核销码：${lastClaimedVoucher}）`
    );
  });
}

/* ---------------- 商家管理后台系统 ---------------- */
function getAdminToken() {
  return localStorage.getItem(ADMIN_TOKEN_KEY) || "";
}

function openAdminLoginModal() {
  const modal = document.getElementById("adminLoginModal");
  document.getElementById("adminLoginError").textContent = "";
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  syncBodyScrollLock();
}

function closeAdminLoginModal() {
  const modal = document.getElementById("adminLoginModal");
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  syncBodyScrollLock();
}

function openAdminDashboard() {
  closeAdminLoginModal();
  const dash = document.getElementById("adminDashboard");
  dash.classList.add("is-open");
  dash.setAttribute("aria-hidden", "false");
  syncBodyScrollLock();
  populateAdminForms();
  loadAdminOrders();
  loadAdminLeads();
}

function closeAdminDashboard() {
  const dash = document.getElementById("adminDashboard");
  dash.classList.remove("is-open");
  dash.setAttribute("aria-hidden", "true");
  syncBodyScrollLock();
}

function populateAdminForms() {
  const c = SITE_CONFIG.coupon;
  document.getElementById("cfgCouponEnabled").checked = Boolean(c.enabled);
  document.getElementById("cfgCouponAmount").value = c.amount || "";
  document.getElementById("cfgCouponRemaining").value = c.remaining ?? 12;
  document.getElementById("cfgCouponBtnText").value = c.buttonText || "";
  document.getElementById("cfgCouponTitle").value = c.title || "";
  document.getElementById("cfgCouponTag").value = c.tag || "";
  document.getElementById("cfgCouponCondition").value = c.condition || "";

  document.getElementById("cfgBrandName").value = SITE_CONFIG.brandName || "";
  document.getElementById("cfgPhoneRaw").value = SITE_CONFIG.phoneRaw || "";
  document.getElementById("cfgPhoneDisplay").value = SITE_CONFIG.phoneDisplay || "";
  document.getElementById("cfgWechatId").value = SITE_CONFIG.wechatId || "";
  document.getElementById("cfgWorkHours").value = SITE_CONFIG.workHours || "";
  document.getElementById("cfgServiceArea").value = SITE_CONFIG.serviceArea || "";
  document.getElementById("cfgAddress").value = SITE_CONFIG.address || "";

  const catGrid = document.getElementById("adminCatalogEditGrid");
  if (catGrid) {
    catGrid.innerHTML = SITE_CONFIG.catalog
      .map(
        (item) => `
        <div class="admin-mini-edit-box" data-edit-cat-id="${escapeHtml(item.id)}">
          <span class="mini-edit-badge">${escapeHtml(item.typeBadge)}</span>
          <label class="form-field">
            <span>方案/设备名称</span>
            <input type="text" class="edit-cat-title" value="${escapeHtml(item.title)}" />
          </label>
          <label class="form-field">
            <span>展示参考价</span>
            <input type="text" class="edit-cat-price" value="${escapeHtml(item.price)}" />
          </label>
        </div>
      `
      )
      .join("");
  }

  const honorsGrid = document.getElementById("adminHonorsEditGrid");
  if (honorsGrid) {
    honorsGrid.innerHTML = SITE_CONFIG.honors
      .map(
        (h, idx) => `
        <div class="admin-mini-edit-box" data-edit-honor-idx="${idx}">
          <span class="mini-edit-badge">荣誉牌匾 0${idx + 1}</span>
          <label class="form-field">
            <span>荣誉称号</span>
            <input type="text" class="edit-honor-title" value="${escapeHtml(h.title)}" />
          </label>
          <label class="form-field">
            <span>授牌 / 认证机构说明</span>
            <input type="text" class="edit-honor-issuer" value="${escapeHtml(h.issuer)}" />
          </label>
        </div>
      `
      )
      .join("");
  }
}

function renderAdminLeadsTable() {
  const listEl = document.getElementById("adminLeadsList");
  if (!listEl) return;

  const statusFilter = document.getElementById("leadsStatusFilter")?.value || "all";
  const keyword = (document.getElementById("leadsSearchInput")?.value || "").trim().toLowerCase();

  const stats = {
    total: cachedAdminLeads.length,
    pending: cachedAdminLeads.filter((x) => x.status === "pending").length,
    contacted: cachedAdminLeads.filter((x) => x.status === "contacted").length,
    redeemed: cachedAdminLeads.filter((x) => x.status === "redeemed").length
  };
  document.getElementById("statTotal").textContent = String(stats.total);
  document.getElementById("statPending").textContent = String(stats.pending);
  document.getElementById("statContacted").textContent = String(stats.contacted);
  document.getElementById("statRedeemed").textContent = String(stats.redeemed);

  const filtered = cachedAdminLeads.filter((item) => {
    if (statusFilter !== "all" && item.status !== statusFilter) return false;
    if (keyword) {
      const hay = `${item.name} ${item.phone} ${item.voucher_code} ${item.venue_type} ${item.note} ${item.wedding_date}`.toLowerCase();
      if (!hay.includes(keyword)) return false;
    }
    return true;
  });

  if (!filtered.length) {
    listEl.innerHTML = `
      <div class="admin-empty-state">
        <strong>暂无符合条件的客户领券记录</strong>
        <p>当客户在前台点击「立即登记领取优惠券」并提交信息后，会第一时间出现在这里。</p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = filtered
    .map((lead) => {
      const stClass =
        lead.status === "redeemed"
          ? "status-ok"
          : lead.status === "contacted"
            ? "status-info"
            : "status-warn";

      return `
        <article class="admin-lead-card ${stClass}" data-lead-id="${lead.id}">
          <div class="lead-main-info">
            <div class="lead-header-line">
              <strong class="lead-name">${escapeHtml(lead.name)}</strong>
              <span class="lead-phone">${escapeHtml(lead.phone)}</span>
              <button type="button" class="btn btn-outline btn-xs" data-copy-lead-phone="${escapeHtml(lead.phone)}">复制号码</button>
              <span class="lead-voucher-tag">核销码：<b>${escapeHtml(lead.voucher_code)}</b>（${escapeHtml(lead.coupon_amount)}）</span>
            </div>

            <div class="lead-meta-grid">
              <span><strong>预计婚期：</strong>${escapeHtml(lead.wedding_date || "未填/待定")}</span>
              <span><strong>场地需求：</strong>${escapeHtml(lead.venue_type || "未选")}</span>
              <span><strong>登记时间：</strong>${escapeHtml(lead.created_at)}</span>
            </div>

            ${lead.note ? `<p class="lead-note"><strong>客户备注：</strong>${escapeHtml(lead.note)}</p>` : ""}
          </div>

          <div class="lead-actions-col">
            <select class="lead-status-select" data-lead-status="${lead.id}" aria-label="跟进状态">
              <option value="pending" ${lead.status === "pending" ? "selected" : ""}>⏳ 待联系跟进</option>
              <option value="contacted" ${lead.status === "contacted" ? "selected" : ""}>📞 已电话/微信对接</option>
              <option value="redeemed" ${lead.status === "redeemed" ? "selected" : ""}>✅ 已签单核销</option>
            </select>
            <button type="button" class="lead-delete-btn" data-delete-lead="${lead.id}">删除记录</button>
          </div>
        </article>
      `;
    })
    .join("");
}

async function loadAdminLeads() {
  const token = getAdminToken();
  try {
    const res = await fetch("/api/admin/leads", {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store"
    });
    if (res.status === 401) {
      localStorage.removeItem(ADMIN_TOKEN_KEY);
      closeAdminDashboard();
      openAdminLoginModal();
      return;
    }
    const data = await res.json();
    if (data.ok) {
      cachedAdminLeads = data.leads || [];
      renderAdminLeadsTable();
      return;
    }
  } catch {
    cachedAdminLeads = JSON.parse(localStorage.getItem(LOCAL_LEADS_KEY) || "[]");
    renderAdminLeadsTable();
  }
}

async function saveAdminOverridesToServer(payload, successToast) {
  const token = getAdminToken();
  try {
    const res = await fetch("/api/admin/config", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(payload)
    });
    if (res.status === 401) {
      showToast("登录已过期，请重新登录");
      closeAdminDashboard();
      openAdminLoginModal();
      return;
    }
    const data = await res.json();
    if (data.ok && data.config) {
      mergeOverridesIntoConfig(data.config);
      refreshAllLiveUI();
      showToast(successToast);
      return;
    }
  } catch {
    const prev = JSON.parse(localStorage.getItem(LOCAL_OVERRIDES_KEY) || "{}");
    const next = { ...prev, ...payload };
    localStorage.setItem(LOCAL_OVERRIDES_KEY, JSON.stringify(next));
    mergeOverridesIntoConfig(next);
    refreshAllLiveUI();
    showToast(successToast);
  }
}

function initAdminSystem() {
  // 点击页脚「商家后台」入口
  document.getElementById("openAdminBtn")?.addEventListener("click", async () => {
    const token = getAdminToken();
    if (token) {
      try {
        const res = await fetch("/api/admin/session", {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          openAdminDashboard();
          return;
        }
      } catch {
        if (token === "local_offline_admin") {
          openAdminDashboard();
          return;
        }
      }
    }
    openAdminLoginModal();
  });

  // 登录提交
  document.getElementById("adminLoginForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const errEl = document.getElementById("adminLoginError");
    errEl.textContent = "";
    const username = document.getElementById("adminUser").value.trim();
    const password = document.getElementById("adminPass").value;

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        errEl.textContent = data.error || "账号或密码错误";
        return;
      }
      localStorage.setItem(ADMIN_TOKEN_KEY, data.token);
      document.getElementById("adminPass").value = "";
      openAdminDashboard();
      showToast("欢迎回来，已通过安全校验进入国钰管理后台");
    } catch {
      errEl.textContent = "无法连接安全认证服务，请确认后端服务正常运行";
    }
  });

  // 后台顶部操作按钮
  document.getElementById("adminCloseBtn")?.addEventListener("click", closeAdminDashboard);
  document.getElementById("adminRefreshBtn")?.addEventListener("click", () => {
    loadAdminOrders();
    loadAdminLeads();
    showToast("选购财务单与领券客户数据已刷新");
  });
  document.getElementById("adminLogoutBtn")?.addEventListener("click", async () => {
    const token = getAdminToken();
    localStorage.removeItem(ADMIN_TOKEN_KEY);
    try {
      await fetch("/api/admin/logout", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` }
      });
    } catch {
      /* ignore */
    }
    closeAdminDashboard();
    showToast("已安全退出商家管理后台");
  });

  // 后台 4 大功能页签切换
  document.getElementById("adminNavTabs")?.addEventListener("click", (e) => {
    const tab = e.target.closest(".admin-nav-tab");
    if (!tab) return;
    const target = tab.dataset.atab;
    document.querySelectorAll(".admin-nav-tab").forEach((t) => {
      t.classList.toggle("is-active", t === tab);
    });
    document.querySelectorAll(".admin-pane").forEach((pane) => {
      const match = pane.dataset.apane === target;
      pane.hidden = !match;
      pane.classList.toggle("is-active", match);
    });
  });

  // 筛选与搜索客户记录
  document.getElementById("leadsStatusFilter")?.addEventListener("change", renderAdminLeadsTable);
  document.getElementById("leadsSearchInput")?.addEventListener("input", renderAdminLeadsTable);

  // 客户记录状态更改、复制手机号、删除
  const leadsListEl = document.getElementById("adminLeadsList");
  leadsListEl?.addEventListener("change", async (e) => {
    const sel = e.target.closest("[data-lead-status]");
    if (!sel) return;
    const id = sel.getAttribute("data-lead-status");
    const status = sel.value;
    const lead = cachedAdminLeads.find((x) => String(x.id) === String(id));
    if (lead) lead.status = status;
    renderAdminLeadsTable();

    try {
      await fetch(`/api/admin/leads/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getAdminToken()}`
        },
        body: JSON.stringify({ status })
      });
      showToast("客户跟进状态已更新");
    } catch {
      localStorage.setItem(LOCAL_LEADS_KEY, JSON.stringify(cachedAdminLeads));
      showToast("状态已保存");
    }
  });

  leadsListEl?.addEventListener("click", async (e) => {
    const copyBtn = e.target.closest("[data-copy-lead-phone]");
    if (copyBtn) {
      const ph = copyBtn.getAttribute("data-copy-lead-phone");
      copyText(ph, `已复制客户联系方式：${ph}`);
      return;
    }

    const delBtn = e.target.closest("[data-delete-lead]");
    if (delBtn) {
      const id = delBtn.getAttribute("data-delete-lead");
      cachedAdminLeads = cachedAdminLeads.filter((x) => String(x.id) !== String(id));
      renderAdminLeadsTable();
      try {
        await fetch(`/api/admin/leads/${id}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${getAdminToken()}` }
        });
      } catch {
        localStorage.setItem(LOCAL_LEADS_KEY, JSON.stringify(cachedAdminLeads));
      }
      showToast("已删除该条记录");
    }
  });

  // 导出 Excel CSV（带 UTF-8 BOM 头，Windows Excel 直接打开不乱码）
  document.getElementById("exportCsvBtn")?.addEventListener("click", () => {
    if (!cachedAdminLeads.length) {
      showToast("当前暂无客户数据可导出");
      return;
    }
    const statusMap = { pending: "待跟进", contacted: "已对接", redeemed: "已核销" };
    const headers = ["序号ID", "客户称呼", "电话/微信", "预计婚期", "场地需求", "优惠券金额", "专属核销码", "跟进状态", "客户备注", "登记时间"];
    const rows = cachedAdminLeads.map((r) => [
      r.id,
      r.name,
      r.phone,
      r.wedding_date || "",
      r.venue_type || "",
      r.coupon_amount || "",
      r.voucher_code || "",
      statusMap[r.status] || r.status,
      (r.note || "").replace(/\r?\n/g, " "),
      r.created_at || ""
    ]);
    const csvContent =
      "\uFEFF" +
      [headers, ...rows]
        .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
        .join("\r\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `国钰文化传媒_领券客户名单_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("已导出客户名单 CSV 表格");
  });

  // 保存优惠券设置
  document.getElementById("adminCouponForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const couponPayload = {
      enabled: document.getElementById("cfgCouponEnabled").checked,
      amount: document.getElementById("cfgCouponAmount").value.trim(),
      remaining: Number(document.getElementById("cfgCouponRemaining").value || 0),
      buttonText: document.getElementById("cfgCouponBtnText").value.trim() || "立即登记领取优惠券",
      title: document.getElementById("cfgCouponTitle").value.trim(),
      tag: document.getElementById("cfgCouponTag").value.trim(),
      condition: document.getElementById("cfgCouponCondition").value.trim()
    };
    await saveAdminOverridesToServer({ coupon: couponPayload }, "优惠券设置已保存，前台网页已实时同步！");
  });

  // 保存网页联系方式、8大报价与4块公司荣誉
  document.getElementById("adminContentForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const company = {
      brandName: document.getElementById("cfgBrandName").value.trim(),
      phoneRaw: document.getElementById("cfgPhoneRaw").value.trim(),
      phoneDisplay: document.getElementById("cfgPhoneDisplay").value.trim(),
      wechatId: document.getElementById("cfgWechatId").value.trim(),
      workHours: document.getElementById("cfgWorkHours").value.trim(),
      serviceArea: document.getElementById("cfgServiceArea").value.trim(),
      address: document.getElementById("cfgAddress").value.trim()
    };

    const catalogOverrides = {};
    document.querySelectorAll("[data-edit-cat-id]").forEach((box) => {
      const id = box.getAttribute("data-edit-cat-id");
      catalogOverrides[id] = {
        title: box.querySelector(".edit-cat-title").value.trim(),
        price: box.querySelector(".edit-cat-price").value.trim()
      };
    });

    const honorsOverrides = [];
    document.querySelectorAll("[data-edit-honor-idx]").forEach((box) => {
      const idx = Number(box.getAttribute("data-edit-honor-idx"));
      honorsOverrides[idx] = {
        title: box.querySelector(".edit-honor-title").value.trim(),
        issuer: box.querySelector(".edit-honor-issuer").value.trim()
      };
    });

    await saveAdminOverridesToServer(
      { company, catalogOverrides, honorsOverrides },
      "网页资料、方案报价与荣誉牌匾已全部同步更新！"
    );
  });

  // 修改管理员密码
  document.getElementById("adminSecurityForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const username = document.getElementById("secUsername").value.trim() || "admin";
    const newPassword = document.getElementById("secNewPassword").value.trim();
    if (newPassword.length < 4) {
      showToast("新密码至少需要 4 位字符");
      return;
    }
    try {
      const res = await fetch("/api/admin/password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getAdminToken()}`
        },
        body: JSON.stringify({ username, newPassword })
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        document.getElementById("secNewPassword").value = "";
        showToast("管理员登录账号与新密码已更新！");
      } else {
        showToast(data.error || "密码更新失败");
      }
    } catch {
      showToast("需连接本地/线上后端服务以修改密码");
    }
  });
}

function bootGuoyuApp() {
  document.documentElement.classList.add("js-anim");
  initBrandIntroSystem();
  applySiteConfig();
  applyCouponUI();
  renderPillars();
  renderShowroom("all");
  initAuspiciousCalendar();
  renderReviews();
  renderFaqs();
  initOrderBuilderSystem();
  initExitRetentionSystem();
  observeAnimations(document);
  initCounters();
  initStageParticles();
  initCouponClaimSystem();
  initAdminSystem();
  initAdminOrdersControls();
  initEvents();
  initFrontendProtectionGuards();
  fetchDynamicConfig();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootGuoyuApp);
} else {
  bootGuoyuApp();
}


/* ============================================================
   价格解析、人民币财务大写转换 & 离线主管理通道校验
   ============================================================ */
function parsePriceNumber(str) {
  const cleaned = String(str || "").replace(/,/g, "");
  const m = cleaned.match(/(\d+)/);
  return m ? parseInt(m[1], 10) : 0;
}

function parseUnitLabel(priceStr, category) {
  const s = String(priceStr || "");
  if (s.includes("/")) {
    const after = s.split("/")[1]?.trim();
    if (after) return after.replace(/起/g, "").trim() || "场";
  }
  return category === "decor" ? "套" : "场";
}

function toChineseUpperCurrency(amount) {
  let n = Math.max(0, Math.round(Number(amount) || 0));
  if (n === 0) return "零元整";

  const digits = ["零", "壹", "贰", "叁", "肆", "伍", "陆", "柒", "捌", "玖"];
  const units = ["", "拾", "佰", "仟"];
  const bigUnits = ["", "万", "亿"];

  let result = "";
  let groupIndex = 0;
  let needZero = false;

  while (n > 0) {
    const group = n % 10000;
    if (group === 0) {
      if (result && !result.startsWith("零")) {
        needZero = true;
      }
    } else {
      let groupStr = "";
      let g = group;
      let zeroInGroup = false;
      for (let i = 0; i < 4 && g > 0; i++) {
        const d = g % 10;
        if (d === 0) {
          if (groupStr && !zeroInGroup) {
            groupStr = "零" + groupStr;
            zeroInGroup = true;
          }
        } else {
          groupStr = digits[d] + units[i] + groupStr;
          zeroInGroup = false;
        }
        g = Math.floor(g / 10);
      }
      if (needZero && !result.startsWith("零")) {
        result = "零" + result;
        needZero = false;
      }
      result = groupStr + bigUnits[groupIndex] + result;
      if (group < 1000 && Math.floor(n / 10000) > 0) {
        result = "零" + result;
      }
    }
    n = Math.floor(n / 10000);
    groupIndex++;
  }

  result = result.replace(/零+/g, "零").replace(/^零+/, "").replace(/零+$/, "");
  return `${result}元整`;
}

/* ============================================================
   客户在线选购配置台 & 正式财务清单报表引擎 (#orderBuilder & #financialReportModal)
   ============================================================ */
function getCategoryLabel(cat) {
  const map = {
    decor: "布幔布置",
    lighting: "舞美灯光",
    audio: "专业音响",
    stage: "舞台桁架"
  };
  return map[cat] || "舞美工程";
}

function getOrderableItems() {
  const core = SITE_CONFIG.catalog.map((c) => ({
    id: c.id,
    category: c.category,
    categoryLabel: c.subCategoryLabel ? `布置·${c.subCategoryLabel}` : getCategoryLabel(c.category),
    isAddon: false,
    title: c.title,
    summary: c.summary,
    specs: c.specs || [],
    unitPrice: parsePriceNumber(c.price),
    unitLabel: parseUnitLabel(c.price, c.category)
  }));

  const extras = (SITE_CONFIG.addons || []).map((a) => ({
    id: a.id,
    category: a.category,
    categoryLabel: a.categoryLabel || getCategoryLabel(a.category),
    isAddon: true,
    title: a.title,
    summary: a.summary,
    specs: a.specs || [],
    unitPrice: a.unitPrice,
    unitLabel: a.unitLabel || "场"
  }));

  return [...core, ...extras];
}

function renderOrderSelectableList() {
  const listEl = document.getElementById("orderSelectableList");
  if (!listEl) return;

  const allItems = getOrderableItems();
  const visible =
    activeOrderCat === "all" ? allItems : allItems.filter((item) => item.category === activeOrderCat);

  listEl.innerHTML = visible
    .map((item) => {
      const qty = orderCart.get(item.id) || 0;
      const isSelected = qty > 0;
      return `
        <div class="order-select-card ${isSelected ? "is-selected" : ""}" data-order-item="${escapeHtml(item.id)}">
          <div class="order-select-info">
            <div class="order-select-top">
              <span class="order-cat-tag ${item.isAddon ? "order-cat-tag--addon" : ""}">${escapeHtml(item.categoryLabel)}</span>
              <h4 class="order-select-title">${escapeHtml(item.title)}</h4>
            </div>
            <p class="order-select-desc">${escapeHtml(item.summary)}</p>
            <div class="order-select-specs">
              ${item.specs.map((s) => `<span>❖ ${escapeHtml(s)}</span>`).join("")}
            </div>
          </div>

          <div class="order-select-action">
            <span class="order-unit-price">¥ ${item.unitPrice.toLocaleString()} <small>/ ${escapeHtml(item.unitLabel)}</small></span>
            ${
              isSelected
                ? `
                  <div class="qty-stepper" aria-label="数量增减">
                    <button type="button" class="qty-btn" data-cart-dec="${escapeHtml(item.id)}" aria-label="减少数量">−</button>
                    <span class="qty-num">${qty}</span>
                    <button type="button" class="qty-btn" data-cart-inc="${escapeHtml(item.id)}" aria-label="增加数量">+</button>
                  </div>
                `
                : `
                  <button type="button" class="btn-pick-item" data-cart-add="${escapeHtml(item.id)}">＋ 加入选购单</button>
                `
            }
          </div>
        </div>
      `;
    })
    .join("");
}

function calculateCurrentOrderTotals() {
  const allItems = getOrderableItems();
  const itemMap = new Map(allItems.map((i) => [i.id, i]));
  const selectedItems = [];
  let subtotal = 0;
  let totalCount = 0;

  for (const [id, qty] of orderCart.entries()) {
    const info = itemMap.get(id);
    if (!info || qty <= 0) continue;
    const lineTotal = info.unitPrice * qty;
    subtotal += lineTotal;
    totalCount += qty;
    selectedItems.push({
      id: info.id,
      category: info.category,
      categoryLabel: info.categoryLabel,
      title: info.title,
      unitPrice: info.unitPrice,
      unitLabel: info.unitLabel,
      qty,
      lineTotal
    });
  }

  let discount = 0;
  const applyCheck = document.getElementById("applyCouponCheckbox");
  const voucherVal = (document.getElementById("orderVoucherCodeInput")?.value || "").trim();
  const couponBase = parsePriceNumber(SITE_CONFIG.coupon.amount) || 600;

  if (SITE_CONFIG.coupon.enabled && applyCheck?.checked && subtotal > 0) {
    if (subtotal >= 4800 || voucherVal.toUpperCase().startsWith("GY")) {
      discount = Math.min(couponBase, subtotal);
    }
  }

  const finalTotal = Math.max(0, subtotal - discount);
  return { selectedItems, subtotal, discount, finalTotal, totalCount };
}

function updateOrderCheckoutSummary() {
  const summaryBox = document.getElementById("orderSelectedSummary");
  if (!summaryBox) return;

  const { selectedItems, subtotal, discount, finalTotal, totalCount } = calculateCurrentOrderTotals();

  // 更新顶部栏目、底部悬浮栏和抽屉计数徽标
  const navBadge = document.getElementById("navCartCount");
  if (navBadge) {
    navBadge.textContent = String(totalCount);
    navBadge.hidden = totalCount === 0;
  }
  const dockBadge = document.getElementById("dockCartCount");
  if (dockBadge) {
    dockBadge.textContent = String(totalCount);
    dockBadge.hidden = totalCount === 0;
  }
  const drawerCount = document.getElementById("drawerCartCount");
  if (drawerCount) drawerCount.textContent = String(totalCount);

  const clearBtn = document.getElementById("clearCartBtn");
  if (clearBtn) clearBtn.hidden = selectedItems.length === 0;

  if (!selectedItems.length) {
    summaryBox.innerHTML = `
      <div class="checkout-empty-tip">
        👈 请在左侧勾选需要的<strong>灯光、音响、舞台或布幔项目</strong><br />
        勾选后此处将实时生成财务核算明细
      </div>
    `;
  } else {
    summaryBox.innerHTML = selectedItems
      .map(
        (item) => `
        <div class="selected-line-item">
          <span class="selected-line-name">[${escapeHtml(item.categoryLabel)}] ${escapeHtml(item.title)}</span>
          <div class="selected-line-meta">
            <span class="selected-line-qty">×${item.qty}</span>
            <span class="selected-line-sum">¥ ${item.lineTotal.toLocaleString()}</span>
            <button type="button" class="selected-remove-btn" data-cart-remove="${escapeHtml(item.id)}" title="移除此项" aria-label="移除">×</button>
          </div>
        </div>
      `
      )
      .join("");
  }

  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setTxt("orderSelectedCount", String(selectedItems.length));
  setTxt("orderSubtotalText", `¥ ${subtotal.toLocaleString()}`);

  const discountRow = document.getElementById("orderDiscountRow");
  if (discountRow) discountRow.hidden = discount <= 0;
  setTxt("orderDiscountText", `- ¥ ${discount.toLocaleString()}`);
  setTxt("orderFinalTotalText", `¥ ${finalTotal.toLocaleString()}`);
  setTxt("orderFinalUpperText", `人民币大写：${toChineseUpperCurrency(finalTotal)}`);
}

function syncAllOrderUI() {
  renderOrderSelectableList();
  updateOrderCheckoutSummary();
  renderShowroom(activeShowroomFilter);
  if (document.getElementById("catalogDrawer")?.classList.contains("is-open")) {
    renderDrawerItems(activeDrawerCategory);
  }
}

function initOrderBuilderSystem() {
  renderOrderSelectableList();
  updateOrderCheckoutSummary();

  // 分类标签切换
  document.getElementById("orderCatTabs")?.addEventListener("click", (e) => {
    const pill = e.target.closest(".order-cat-pill");
    if (!pill) return;
    activeOrderCat = pill.dataset.ocat || "all";
    document.querySelectorAll("#orderCatTabs .order-cat-pill").forEach((p) => {
      p.classList.toggle("is-active", p === pill);
    });
    renderOrderSelectableList();
  });

  // 左侧项目加减与勾选
  document.getElementById("orderSelectableList")?.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-cart-add]");
    if (addBtn) {
      const id = addBtn.getAttribute("data-cart-add");
      orderCart.set(id, 1);
      syncAllOrderUI();
      return;
    }

    const incBtn = e.target.closest("[data-cart-inc]");
    if (incBtn) {
      const id = incBtn.getAttribute("data-cart-inc");
      orderCart.set(id, Math.min(99, (orderCart.get(id) || 1) + 1));
      syncAllOrderUI();
      return;
    }

    const decBtn = e.target.closest("[data-cart-dec]");
    if (decBtn) {
      const id = decBtn.getAttribute("data-cart-dec");
      const next = (orderCart.get(id) || 1) - 1;
      if (next <= 0) orderCart.delete(id);
      else orderCart.set(id, next);
      syncAllOrderUI();
    }
  });

  // 右侧移除单项或清空
  document.getElementById("orderSelectedSummary")?.addEventListener("click", (e) => {
    const rmBtn = e.target.closest("[data-cart-remove]");
    if (rmBtn) {
      orderCart.delete(rmBtn.getAttribute("data-cart-remove"));
      syncAllOrderUI();
    }
  });

  document.getElementById("clearCartBtn")?.addEventListener("click", () => {
    orderCart.clear();
    syncAllOrderUI();
  });

  document.getElementById("applyCouponCheckbox")?.addEventListener("change", () => {
    const { subtotal } = calculateCurrentOrderTotals();
    const check = document.getElementById("applyCouponCheckbox");
    const vCode = (document.getElementById("orderVoucherCodeInput")?.value || "").trim();
    if (check.checked && subtotal > 0 && subtotal < 4800 && !vCode.toUpperCase().startsWith("GY")) {
      showToast("满 ¥4,800 可直接抵扣，或填入已领取的 GY 开头专属核销码");
    }
    updateOrderCheckoutSummary();
  });

  document.getElementById("orderVoucherCodeInput")?.addEventListener("input", updateOrderCheckoutSummary);

  // 提交选购订单并弹出正式财务结算清单报表
  const orderForm = document.getElementById("customerOrderForm");
  orderForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const errEl = document.getElementById("orderFormError");
    const submitBtn = document.getElementById("orderSubmitBtn");
    errEl.textContent = "";

    const { selectedItems, subtotal, discount, finalTotal } = calculateCurrentOrderTotals();
    if (!selectedItems.length) {
      errEl.textContent = "请至少在左侧勾选一项需要选购或租赁的灯光、音响、舞台或布幔项目";
      return;
    }

    const customerName = document.getElementById("ordName").value.trim();
    const customerPhone = document.getElementById("ordPhone").value.trim();
    const eventDate = document.getElementById("ordDate").value.trim();
    const venueType = document.getElementById("ordVenueTables").value.trim() || "现场沟通确认";
    const venueAddress = document.getElementById("ordAddress").value.trim();
    const draperyColor = document.getElementById("ordColor").value;
    const setupNote = document.getElementById("ordSetupNote").value.trim();
    const voucherCode =
      discount > 0 ? document.getElementById("orderVoucherCodeInput").value.trim() || "线上满减礼遇" : "";

    if (!customerName) {
      errEl.textContent = "请填写客户姓名";
      return;
    }
    if (!customerPhone || customerPhone.length < 5) {
      errEl.textContent = "请填写有效的联系电话或微信号";
      return;
    }
    if (!eventDate) {
      errEl.textContent = "请选择婚期或活动用场日期，以便锁定档期与备货";
      return;
    }
    if (!venueAddress) {
      errEl.textContent = "请填写搭建场地详细地址（酒店名称或乡镇村名）";
      return;
    }

    submitBtn.disabled = true;
    let savedOrder = null;

    const payload = {
      customerName,
      customerPhone,
      eventDate,
      venueType,
      tableCount: "",
      venueAddress,
      draperyColor,
      voucherCode,
      setupNote,
      discountAmount: discount,
      items: selectedItems
    };

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        errEl.textContent = data.error || "订单提交失败，请稍后重试";
        submitBtn.disabled = false;
        return;
      }
      savedOrder = data.order;
    } catch {
      // 纯静态降级本地存储
      const nowStr = new Date().toLocaleString("zh-CN", { hour12: false });
      savedOrder = {
        id: Date.now(),
        order_no: `GY-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${Math.floor(1000 + Math.random() * 9000)}`,
        customer_name: customerName,
        customer_phone: customerPhone,
        event_date: eventDate,
        venue_type: venueType,
        venue_address: venueAddress,
        drapery_color: draperyColor,
        items: selectedItems,
        subtotal,
        discount_amount: discount,
        final_total: finalTotal,
        paid_deposit: 0,
        voucher_code: voucherCode,
        setup_note: setupNote,
        status: "pending",
        dispatch_note: "",
        created_at: nowStr
      };
      const localOrders = JSON.parse(localStorage.getItem(LOCAL_ORDERS_KEY) || "[]");
      localOrders.unshift(savedOrder);
      localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(localOrders));
    }

    submitBtn.disabled = false;
    openFinancialReport(savedOrder);
    showToast("正式财务结算清单已生成！");
  });

  // 报表打印与文本复制
  document.getElementById("printReportBtn")?.addEventListener("click", () => {
    window.print();
  });

  document.getElementById("copyReportTextBtn")?.addEventListener("click", () => {
    if (!currentViewingOrder) return;
    const o = currentViewingOrder;
    const lines = [
      `【${SITE_CONFIG.brandName} · 选购配置与财务结算单】`,
      `单号：${o.order_no}  |  日期：${o.created_at}`,
      `客户：${o.customer_name}（${o.customer_phone}）`,
      `用场婚期：${o.event_date || "待定"}  |  场地：${o.venue_type || "-"}`,
      `搭建地址：${o.venue_address || "-"}`,
      `布幔色系：${o.drapery_color || "-"}`,
      `------------------------------`,
      `【选购项目与财务明细】`,
      ...(o.items || []).map(
        (it, i) =>
          `${i + 1}. [${it.categoryLabel}] ${it.title}  ¥${Number(it.unitPrice).toLocaleString()} × ${it.qty} = ¥${Number(it.lineTotal).toLocaleString()}`
      ),
      `------------------------------`,
      `项目合计：¥ ${Number(o.subtotal || 0).toLocaleString()}`,
      ...(Number(o.discount_amount) > 0 ? [`优惠抵扣：- ¥ ${Number(o.discount_amount).toLocaleString()} (${o.voucher_code || "礼遇券"})`] : []),
      ...(Number(o.paid_deposit) > 0 ? [`已付定金：¥ ${Number(o.paid_deposit).toLocaleString()}`] : []),
      `应收结算总额：¥ ${Number(o.final_total || 0).toLocaleString()}（${toChineseUpperCurrency(o.final_total || 0)}）`,
      `按需布置要求：${o.setup_note || "按标准规范进场搭建"}`,
      ...(o.dispatch_note ? [`工程排期安排：${o.dispatch_note}`] : []),
      `统筹热线：${SITE_CONFIG.phoneDisplay} | 官方微信：${SITE_CONFIG.wechatId}`
    ];
    copyText(lines.join("\n"), "完整财务结算清单已复制，可直接粘贴发送至微信！");
  });
}

function openFinancialReport(order) {
  if (!order) return;
  currentViewingOrder = order;

  const statusTextMap = {
    pending: "已登记 · 待确认排期",
    confirmed: "已确认定金 · 档期已锁定",
    dispatched: "仓储已配货 · 按需布置执行中",
    completed: "现场礼成 · 财务已结清"
  };

  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val ?? "");
  };

  setTxt("repOrderNo", order.order_no);
  setTxt("repCreatedAt", order.created_at);
  setTxt("repStatusText", statusTextMap[order.status] || "已登记 · 待确认排期");
  setTxt("repClientName", order.customer_name);
  setTxt("repClientPhone", order.customer_phone);
  setTxt("repEventDate", order.event_date || "待确认");
  setTxt("repVenueType", order.venue_type || "标准场地");
  setTxt("repVenueAddress", order.venue_address || "待补充");
  setTxt("repDraperyColor", order.drapery_color || "现场确认");
  setTxt("repSetupNote", order.setup_note || "无特殊备注，按国钰高定标准进场搭建调试。");

  const dispatchBlock = document.getElementById("repDispatchBlock");
  if (dispatchBlock) {
    const hasDispatch = Boolean(order.dispatch_note && order.dispatch_note.trim());
    dispatchBlock.hidden = !hasDispatch;
    setTxt("repDispatchNote", order.dispatch_note || "");
  }

  const tbody = document.getElementById("repItemsTbody");
  if (tbody) {
    tbody.innerHTML = (order.items || [])
      .map(
        (it, idx) => `
        <tr>
          <td>${String(idx + 1).padStart(2, "0")}</td>
          <td>${escapeHtml(it.categoryLabel)}</td>
          <td><strong>${escapeHtml(it.title)}</strong></td>
          <td style="text-align: right;">¥ ${Number(it.unitPrice || 0).toLocaleString()}</td>
          <td style="text-align: center;">${Number(it.qty || 1)} ${escapeHtml(it.unitLabel || "场")}</td>
          <td style="text-align: right;"><strong>¥ ${Number(it.lineTotal || 0).toLocaleString()}</strong></td>
        </tr>
      `
      )
      .join("");
  }

  setTxt("repSubtotal", `¥ ${Number(order.subtotal || 0).toLocaleString()}`);

  const discountVal = Number(order.discount_amount || 0);
  const discountLine = document.getElementById("repDiscountLine");
  if (discountLine) discountLine.hidden = discountVal <= 0;
  setTxt("repVoucherTag", order.voucher_code ? ` (${order.voucher_code})` : "");
  setTxt("repDiscount", `- ¥ ${discountVal.toLocaleString()}`);

  const depositVal = Number(order.paid_deposit || 0);
  const depositLine = document.getElementById("repDepositLine");
  if (depositLine) depositLine.hidden = depositVal <= 0;
  setTxt("repDeposit", `¥ ${depositVal.toLocaleString()}`);

  const finalVal = Number(order.final_total || 0);
  setTxt("repFinalTotal", `¥ ${finalVal.toLocaleString()}`);
  setTxt("repUpperTotal", toChineseUpperCurrency(finalVal));

  const modal = document.getElementById("financialReportModal");
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  syncBodyScrollLock();
}

function closeFinancialReport() {
  const modal = document.getElementById("financialReportModal");
  modal?.classList.remove("is-open");
  modal?.setAttribute("aria-hidden", "true");
  syncBodyScrollLock();
}

/* ============================================================
   访客退出挽留专属领券系统 (#exitRetentionModal)
   规则：浏览退出/返回时先跳转领券挽留页；只有关闭挽留页后再次退出，方可真正退出网页
   ============================================================ */
const RETENTION_DISMISSED_KEY = "guoyu_retention_dismissed";
const RETENTION_CLAIMED_KEY = "guoyu_coupon_claimed";

let retentionDismissed = sessionStorage.getItem(RETENTION_DISMISSED_KEY) === "1";
let retentionClaimed = sessionStorage.getItem(RETENTION_CLAIMED_KEY) === "1";
let internalHistoryCleaning = false;

function markCouponClaimedInSession(voucherCode) {
  retentionClaimed = true;
  sessionStorage.setItem(RETENTION_CLAIMED_KEY, "1");
  if (voucherCode) {
    const vInput = document.getElementById("orderVoucherCodeInput");
    const vCheck = document.getElementById("applyCouponCheckbox");
    if (vInput) vInput.value = voucherCode;
    if (vCheck) vCheck.checked = true;
    updateOrderCheckoutSummary();
  }
}

function canInterceptVisitorExit() {
  if (!SITE_CONFIG.coupon.enabled) return false;
  if (retentionDismissed || retentionClaimed) return false;
  const introEl = document.getElementById("brandIntroStage");
  if (introEl && !introEl.classList.contains("is-done")) return false;
  if (document.getElementById("adminDashboard")?.classList.contains("is-open")) return false;
  if (document.getElementById("adminLoginModal")?.classList.contains("is-open")) return false;
  return true;
}

function armRetentionHistoryTrap() {
  if (!SITE_CONFIG.coupon.enabled) return;
  if (retentionDismissed || retentionClaimed) return;
  try {
    if (!history.state || !history.state.guoyuRetentionTrap) {
      history.pushState({ guoyuRetentionTrap: true }, "", window.location.href);
    }
  } catch {
    /* ignore */
  }
}

function openExitRetention() {
  if (!canInterceptVisitorExit()) return;
  const modal = document.getElementById("exitRetentionModal");
  if (!modal || modal.classList.contains("is-open")) return;

  applyCouponUI();
  document.getElementById("retentionClaimView").hidden = false;
  document.getElementById("retentionSuccessView").hidden = true;
  document.getElementById("retFormError").textContent = "";

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  syncBodyScrollLock();
}

function closeExitRetention() {
  const modal = document.getElementById("exitRetentionModal");
  if (!modal) return;

  // 标记用户已主动关闭过挽留页，解除退出拦截，允许下一次返回/关闭直接退出
  retentionDismissed = true;
  sessionStorage.setItem(RETENTION_DISMISSED_KEY, "1");

  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  syncBodyScrollLock();

  // 移除历史栈中的挽留锚点，使下一次点击浏览器返回键即可直接退出
  try {
    if (history.state && history.state.guoyuRetentionTrap) {
      internalHistoryCleaning = true;
      history.back();
    }
  } catch {
    internalHistoryCleaning = false;
  }
}

function initExitRetentionSystem() {
  // 桌面端：鼠标真正离开页面顶部（朝标签栏关闭按钮）时弹出领券挽留页
  document.addEventListener("mouseleave", (e) => {
    if (e.clientY <= 0 && canInterceptVisitorExit()) {
      const otherOpen =
        document.getElementById("couponModal")?.classList.contains("is-open") ||
        document.getElementById("financialReportModal")?.classList.contains("is-open");
      if (!otherOpen) openExitRetention();
    }
  });

  // 真正关闭标签页 / 离开页面时兜底拦截（浏览器原生确认框）
  window.addEventListener("beforeunload", (e) => {
    if (canInterceptVisitorExit()) {
      openExitRetention();
      e.preventDefault();
      e.returnValue = "";
    }
  });

  // 挽留页内一键填表领券
  const retForm = document.getElementById("retentionClaimForm");
  retForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const errEl = document.getElementById("retFormError");
    const submitBtn = document.getElementById("retSubmitBtn");
    errEl.textContent = "";

    const name = document.getElementById("retName").value.trim();
    const phone = document.getElementById("retPhone").value.trim();
    const weddingDate = document.getElementById("retDate").value.trim();
    const venueType = document.getElementById("retVenue").value;

    if (!name || !phone || phone.length < 5) {
      errEl.textContent = "请填写您的称呼与有效的手机号或微信号";
      return;
    }

    submitBtn.disabled = true;
    let voucherCode = "";

    try {
      const res = await fetch("/api/coupons/claim", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          weddingDate,
          venueType,
          note: "【专属档期礼遇领券】"
        })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        errEl.textContent = data.error || "领券失败，请稍后重试";
        submitBtn.disabled = false;
        return;
      }
      voucherCode = data.voucherCode;
      if (data.coupon) {
        Object.assign(SITE_CONFIG.coupon, data.coupon);
        applyCouponUI();
      }
    } catch {
      voucherCode = `GY${String(Math.floor(1000 + Math.random() * 9000))}`;
      const localLeads = JSON.parse(localStorage.getItem(LOCAL_LEADS_KEY) || "[]");
      localLeads.unshift({
        id: Date.now(),
        name,
        phone,
        wedding_date: weddingDate,
        venue_type: venueType,
        note: "【退出挽留专页登记领券】",
        coupon_title: SITE_CONFIG.coupon.title,
        coupon_amount: SITE_CONFIG.coupon.amount,
        voucher_code: voucherCode,
        status: "pending",
        created_at: new Date().toLocaleString("zh-CN", { hour12: false })
      });
      localStorage.setItem(LOCAL_LEADS_KEY, JSON.stringify(localLeads));
    }

    submitBtn.disabled = false;
    lastClaimedVoucher = voucherCode;
    markCouponClaimedInSession(voucherCode);
    retForm.reset();

    document.getElementById("retSuccessAmount").textContent = SITE_CONFIG.coupon.amount;
    document.getElementById("retSuccessCode").textContent = voucherCode;
    document.getElementById("retentionClaimView").hidden = true;
    document.getElementById("retentionSuccessView").hidden = false;
  });

  document.getElementById("retGoOrderBtn")?.addEventListener("click", () => {
    closeExitRetention();
    switchColumnView("order");
  });
}

/* ============================================================
   商家后台 · 客户选购财务清单与按需布置派工管理 (#adminOrdersList)
   ============================================================ */
async function loadAdminOrders() {
  const token = getAdminToken();
  try {
    const res = await fetch("/api/admin/orders", {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store"
    });
    if (res.status === 401) {
      localStorage.removeItem(ADMIN_TOKEN_KEY);
      closeAdminDashboard();
      openAdminLoginModal();
      return;
    }
    const data = await res.json();
    if (data.ok) {
      cachedAdminOrders = data.orders || [];
      renderAdminOrdersTable();
      return;
    }
  } catch {
    cachedAdminOrders = JSON.parse(localStorage.getItem(LOCAL_ORDERS_KEY) || "[]");
    renderAdminOrdersTable();
  }
}

function renderAdminOrdersTable() {
  const listEl = document.getElementById("adminOrdersList");
  if (!listEl) return;

  const statusFilter = document.getElementById("ordersStatusFilter")?.value || "all";
  const keyword = (document.getElementById("ordersSearchInput")?.value || "").trim().toLowerCase();

  const totalCount = cachedAdminOrders.length;
  const pendingCount = cachedAdminOrders.filter((o) => o.status === "pending").length;
  const activeCount = cachedAdminOrders.filter((o) => o.status === "confirmed" || o.status === "dispatched").length;
  const revenueSum = cachedAdminOrders.reduce((acc, o) => acc + Number(o.final_total || 0), 0);

  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val);
  };

  setTxt("ordStatTotal", totalCount);
  setTxt("ordStatPending", pendingCount);
  setTxt("ordStatActive", activeCount);
  setTxt("ordStatRevenue", `¥ ${revenueSum.toLocaleString()}`);
  setTxt("adminOrdersCountBadge", totalCount);

  const filtered = cachedAdminOrders.filter((o) => {
    if (statusFilter !== "all" && o.status !== statusFilter) return false;
    if (keyword) {
      const itemsText = (o.items || []).map((i) => i.title).join(" ");
      const hay = `${o.order_no} ${o.customer_name} ${o.customer_phone} ${o.event_date} ${o.venue_address} ${o.venue_type} ${o.setup_note} ${o.dispatch_note} ${itemsText}`.toLowerCase();
      if (!hay.includes(keyword)) return false;
    }
    return true;
  });

  if (!filtered.length) {
    listEl.innerHTML = `
      <div class="admin-empty-state">
        <strong>暂无客户选购与财务布置清单</strong>
        <p>当客户在前台「在线选购配置与财务清单」勾选灯光、音响、舞台或布幔并提交后，完整的财务结算报表与按需布置要求会实时呈现在这里。</p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = filtered
    .map((ord) => {
      const statusCls =
        ord.status === "completed"
          ? "ord-completed"
          : ord.status === "dispatched"
            ? "ord-dispatched"
            : ord.status === "confirmed"
              ? "ord-confirmed"
              : "ord-pending";

      const itemsHtml = (ord.items || [])
        .map(
          (it) => `
          <span class="order-hw-chip">
            [${escapeHtml(it.categoryLabel)}] ${escapeHtml(it.title)} <b>×${Number(it.qty || 1)}</b> (¥${Number(it.lineTotal || 0).toLocaleString()})
          </span>
        `
        )
        .join("");

      return `
        <article class="admin-order-card ${statusCls}" data-admin-order-id="${ord.id}">
          <div class="admin-order-top">
            <div class="admin-order-idgroup">
              <span class="order-no-pill">${escapeHtml(ord.order_no)}</span>
              <span class="order-date-highlight">📅 用场婚期：${escapeHtml(ord.event_date || "待定")}</span>
              <strong class="lead-name">${escapeHtml(ord.customer_name)}</strong>
              <span class="lead-phone">${escapeHtml(ord.customer_phone)}</span>
              <button type="button" class="btn btn-outline btn-xs" data-copy-order-phone="${escapeHtml(ord.customer_phone)}">复制号码</button>
            </div>
            <div class="admin-dispatch-btns">
              <button type="button" class="btn btn-outline btn-xs" data-view-order-report="${ord.id}">📄 查看 / 打印财务报表</button>
              <button type="button" class="lead-delete-btn" data-delete-order="${ord.id}">删除此单</button>
            </div>
          </div>

          <div class="admin-order-meta">
            <div><strong>搭建地址：</strong>${escapeHtml(ord.venue_address || "未填")}</div>
            <div><strong>场地与桌数：</strong>${escapeHtml(ord.venue_type || "未填")}</div>
            <div><strong>布幔色系：</strong>${escapeHtml(ord.drapery_color || "无")}</div>
            <div><strong>配置原价合计：</strong>¥ ${Number(ord.subtotal || 0).toLocaleString()}</div>
            <div><strong>礼遇券抵扣：</strong>- ¥ ${Number(ord.discount_amount || 0).toLocaleString()} ${ord.voucher_code ? `(${escapeHtml(ord.voucher_code)})` : ""}</div>
            <div><strong>提交时间：</strong>${escapeHtml(ord.created_at)}</div>
          </div>

          <div class="admin-order-items-box">
            <span class="admin-order-items-title">📦 客户选购设备与布置清单（共 ${(ord.items || []).length} 类项目，工程仓可按此配货）：</span>
            <div class="admin-order-chips">${itemsHtml}</div>
            ${
              ord.setup_note
                ? `<p class="lead-note" style="margin-top: 10px;"><strong>📝 客户按需布置要求：</strong>${escapeHtml(ord.setup_note)}</p>`
                : ""
            }
          </div>

          <div class="admin-dispatch-bar">
            <label>
              <span>应收/商议结算总额 (元)</span>
              <input type="number" class="adm-ord-total" min="0" value="${Number(ord.final_total || 0)}" />
            </label>
            <label>
              <span>已收锁档定金 (元)</span>
              <input type="number" class="adm-ord-deposit" min="0" value="${Number(ord.paid_deposit || 0)}" />
            </label>
            <label>
              <span>排期与布置进度</span>
              <select class="adm-ord-status">
                <option value="pending" ${ord.status === "pending" ? "selected" : ""}>⏳ 待确认排期</option>
                <option value="confirmed" ${ord.status === "confirmed" ? "selected" : ""}>💰 已收定金/锁档</option>
                <option value="dispatched" ${ord.status === "dispatched" ? "selected" : ""}>🚚 设备出库/按需布置中</option>
                <option value="completed" ${ord.status === "completed" ? "selected" : ""}>✅ 搭建礼成/已结清</option>
              </select>
            </label>
            <label>
              <span>仓库配货与师傅进场布置安排（保存后同步至财务派工单）</span>
              <input type="text" class="adm-ord-dispatch" maxlength="300" value="${escapeHtml(ord.dispatch_note || "")}" placeholder="如：派李师傅带16台光束+线阵音响，前一天15:00进场搭建" />
            </label>
            <button type="button" class="btn btn-gold btn-sm" data-save-order="${ord.id}">💾 保存排期与财务</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function initAdminOrdersControls() {
  document.getElementById("ordersStatusFilter")?.addEventListener("change", renderAdminOrdersTable);
  document.getElementById("ordersSearchInput")?.addEventListener("input", renderAdminOrdersTable);

  const ordersListEl = document.getElementById("adminOrdersList");
  ordersListEl?.addEventListener("click", async (e) => {
    const copyBtn = e.target.closest("[data-copy-order-phone]");
    if (copyBtn) {
      const ph = copyBtn.getAttribute("data-copy-order-phone");
      copyText(ph, `已复制客户联系方式：${ph}`);
      return;
    }

    const viewBtn = e.target.closest("[data-view-order-report]");
    if (viewBtn) {
      const id = viewBtn.getAttribute("data-view-order-report");
      const ord = cachedAdminOrders.find((o) => String(o.id) === String(id));
      if (ord) openFinancialReport(ord);
      return;
    }

    const saveBtn = e.target.closest("[data-save-order]");
    if (saveBtn) {
      const id = saveBtn.getAttribute("data-save-order");
      const card = saveBtn.closest("[data-admin-order-id]");
      if (!card) return;

      const finalTotal = Number(card.querySelector(".adm-ord-total")?.value || 0);
      const paidDeposit = Number(card.querySelector(".adm-ord-deposit")?.value || 0);
      const status = card.querySelector(".adm-ord-status")?.value || "pending";
      const dispatchNote = (card.querySelector(".adm-ord-dispatch")?.value || "").trim();

      try {
        const res = await fetch(`/api/admin/orders/${id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getAdminToken()}`
          },
          body: JSON.stringify({ status, finalTotal, paidDeposit, dispatchNote })
        });
        const data = await res.json();
        if (res.ok && data.ok && data.order) {
          const idx = cachedAdminOrders.findIndex((o) => String(o.id) === String(id));
          if (idx >= 0) cachedAdminOrders[idx] = data.order;
          renderAdminOrdersTable();
          showToast("订单财务金额与工程布置安排已保存！");
          return;
        }
      } catch {
        const idx = cachedAdminOrders.findIndex((o) => String(o.id) === String(id));
        if (idx >= 0) {
          cachedAdminOrders[idx] = {
            ...cachedAdminOrders[idx],
            status,
            final_total: finalTotal,
            paid_deposit: paidDeposit,
            dispatch_note: dispatchNote
          };
          localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(cachedAdminOrders));
          renderAdminOrdersTable();
          showToast("订单排期与财务已本地保存");
        }
      }
      return;
    }

    const delBtn = e.target.closest("[data-delete-order]");
    if (delBtn) {
      const id = delBtn.getAttribute("data-delete-order");
      cachedAdminOrders = cachedAdminOrders.filter((o) => String(o.id) !== String(id));
      renderAdminOrdersTable();
      try {
        await fetch(`/api/admin/orders/${id}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${getAdminToken()}` }
        });
      } catch {
        localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(cachedAdminOrders));
      }
      showToast("已删除该条选购财务清单");
    }
  });

  // 导出财务与布置总表 Excel CSV (UTF-8 BOM)
  document.getElementById("exportOrdersCsvBtn")?.addEventListener("click", () => {
    if (!cachedAdminOrders.length) {
      showToast("当前暂无选购财务清单可导出");
      return;
    }
    const stMap = {
      pending: "待确认排期",
      confirmed: "已收定金锁档",
      dispatched: "设备出库布置中",
      completed: "礼成已结清"
    };
    const headers = [
      "清单单号",
      "客户姓名",
      "联系电话/微信",
      "用场婚期",
      "搭建详细地址",
      "场地与桌数",
      "布幔色系",
      "选购项目与数量明细",
      "原价合计(元)",
      "优惠抵扣(元)",
      "应收结算总额(元)",
      "已收定金(元)",
      "待收尾款(元)",
      "进度状态",
      "客户按需布置要求",
      "后台仓库配货与派工安排",
      "提交时间"
    ];
    const rows = cachedAdminOrders.map((o) => {
      const itemSummary = (o.items || [])
        .map((i) => `[${i.categoryLabel}]${i.title}×${i.qty}(¥${i.lineTotal})`)
        .join("；");
      const finalVal = Number(o.final_total || 0);
      const depVal = Number(o.paid_deposit || 0);
      return [
        o.order_no,
        o.customer_name,
        o.customer_phone,
        o.event_date || "",
        o.venue_address || "",
        o.venue_type || "",
        o.drapery_color || "",
        itemSummary,
        Number(o.subtotal || 0),
        Number(o.discount_amount || 0),
        finalVal,
        depVal,
        Math.max(0, finalVal - depVal),
        stMap[o.status] || o.status,
        (o.setup_note || "").replace(/\r?\n/g, " "),
        (o.dispatch_note || "").replace(/\r?\n/g, " "),
        o.created_at || ""
      ];
    });

    const csvContent =
      "\uFEFF" +
      [headers, ...rows]
        .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
        .join("\r\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `国钰文化传媒_财务结算与布置派工总表_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("已导出财务结算与布置派工 Excel (CSV) 总表！");
  });
}


/* ============================================================
   顶部六大独立栏目切换引擎 (Multi-Column Portal Router)
   ============================================================ */
var activeColumnView = "home";
var columnSwitching = false;
var COLUMN_ORDER = ["home", "catalog", "schedule", "order", "support"];
var activeShowroomFilter = "all";
var activeShowroomDecorSub = "all";

function switchColumnView(viewKey, opts) {
  const target = COLUMN_ORDER.includes(viewKey) ? viewKey : "home";
  if (target === activeColumnView) return;

  const toBottom = opts && opts.toBottom;
  const goingBack = COLUMN_ORDER.indexOf(target) < COLUMN_ORDER.indexOf(activeColumnView);

  const mainEl = document.querySelector("main");
  const duration = 300;

  activeColumnView = target;
  columnSwitching = true;

  document.querySelectorAll("[data-view-tab]").forEach((btn) => {
    const isMatch = btn.getAttribute("data-view-tab") === target;
    btn.classList.toggle("is-active", isMatch);
    if (isMatch && btn.classList.contains("m-col-chip")) {
      btn.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    }
  });

  const header = document.getElementById("siteHeader");
  const floatingDock = document.getElementById("floatingDock");
  if (header) header.classList.toggle("is-scrolled", target !== "home");
  if (floatingDock) { floatingDock.classList.toggle("is-visible", target !== "home"); floatingDock.classList.remove("is-dock-hidden"); window.__lastDockY = 0; }

  // 丝滑转场：先淡出主视图 → 切换内容 → 淡入（前进/后退方向感）
  if (mainEl) {
    mainEl.classList.add("is-view-switching");
    mainEl.classList.add(goingBack ? "is-view-back" : "is-view-next");
  }

  window.setTimeout(() => {
    document.querySelectorAll(".column-view").forEach((viewEl) => {
      const isMatch = viewEl.getAttribute("data-view") === target;
      viewEl.hidden = !isMatch;
      viewEl.classList.toggle("is-active", isMatch);
    });

    if (toBottom) {
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    if (mainEl) {
      // 进场：先无过渡地放到反方向起点，再过渡回原位
      mainEl.style.transition = "none";
      mainEl.classList.remove("is-view-next", "is-view-back");
      mainEl.classList.add(goingBack ? "is-view-enter-back" : "is-view-enter-next");
      void mainEl.offsetHeight;
      mainEl.style.transition = "";
      mainEl.classList.remove("is-view-switching", "is-view-enter-back", "is-view-enter-next");
    }
    window.setTimeout(() => { columnSwitching = false; }, 450);

    const activeContainer = document.querySelector(`.column-view[data-view="${target}"]`);
    if (activeContainer) observeAnimations(activeContainer);
  }, duration);
}

/* ============================================================
   栏目 02：独立方案与硬核设备展厅渲染 (#showroomGrid)
   ============================================================ */
function renderShowroom(filter = activeShowroomFilter, decorSub = activeShowroomDecorSub) {
  activeShowroomFilter = filter;
  activeShowroomDecorSub = decorSub;
  const grid = document.getElementById("showroomGrid");
  if (!grid) return;

  document.querySelectorAll("#showroomTabs .showroom-tab").forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.sfilter === filter);
  });

  const subFilterBar = document.getElementById("decorSubFilterBar");
  if (subFilterBar) {
    const showSubBar = filter === "all" || filter === "decor";
    subFilterBar.hidden = !showSubBar;
    subFilterBar.querySelectorAll(".subfilter-chip").forEach((chip) => {
      chip.classList.toggle("is-active", chip.dataset.dsub === activeShowroomDecorSub);
    });
  }

  const list = SITE_CONFIG.catalog
    .map((item, originalIndex) => ({ ...item, originalIndex }))
    .filter((item) => {
      if (filter !== "all" && item.category !== filter) return false;
      if ((filter === "all" || filter === "decor") && activeShowroomDecorSub !== "all") {
        return item.category === "decor" && item.subCategory === activeShowroomDecorSub;
      }
      return true;
    });

  grid.innerHTML = list
    .map((item) => {
      const inCart = orderCart.has(item.id);
      const qty = orderCart.get(item.id) || 0;
      return `
        <article class="showroom-card">
          <div class="showroom-media" data-catalog-zoom="${item.originalIndex}" role="button" tabindex="0" aria-label="点击放大：${escapeHtml(item.title)}">
            <img src="${item.image}" alt="${escapeHtml(item.title)}" loading="lazy" ${item.imageFocus ? `style="object-position:${item.imageFocus}"` : ""} />
            <span class="drawer-item-type">${escapeHtml(item.typeBadge)}</span>
            <span class="drawer-zoom-hint">点击看完整实景图 ↗</span>
          </div>
          <div class="showroom-body">
            <div class="showroom-head">
              <h3>${escapeHtml(item.title)}</h3>
              <span class="showroom-price">${escapeHtml(item.price)}</span>
            </div>
            <p class="drawer-item-summary">${escapeHtml(item.summary)}</p>
            <div class="drawer-hw-chips">
              ${(item.specs || []).map((s) => `<span>❖ ${escapeHtml(s)}</span>`).join("")}
            </div>
            <ul class="drawer-item-list">
              ${(item.features || []).map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
            </ul>
            <div class="showroom-foot">
              <button type="button" class="btn btn-outline btn-xs" data-catalog-zoom="${item.originalIndex}">高清参数预览</button>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <button type="button" class="btn btn-outline btn-xs btn-cart-toggle ${inCart ? "is-in-cart" : ""}" data-toggle-cart="${escapeHtml(item.id)}">
                  ${inCart ? `✓ 已入选购单 (×${qty})` : "＋ 加入选购单"}
                </button>
                <button type="button" class="btn btn-gold btn-xs" data-open-contact="${escapeHtml(item.title)}（${escapeHtml(item.price)}）">
                  <span>咨询档期 →</span>
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  const tabsWrap = document.getElementById("showroomTabs");
  if (tabsWrap && !tabsWrap.dataset.bound) {
    tabsWrap.dataset.bound = "1";
    tabsWrap.addEventListener("click", (e) => {
      const tab = e.target.closest(".showroom-tab");
      if (!tab) return;
      renderShowroom(tab.dataset.sfilter || "all", "all");
    });
  }

  if (subFilterBar && !subFilterBar.dataset.bound) {
    subFilterBar.dataset.bound = "1";
    subFilterBar.addEventListener("click", (e) => {
      const chip = e.target.closest(".subfilter-chip");
      if (!chip) return;
      const sub = chip.dataset.dsub || "all";
      renderShowroom(sub === "all" ? activeShowroomFilter : "decor", sub);
    });
  }
}

/* ============================================================
   栏目 03（已校对网络老黄历）：2026年12月—2027年12月正统「宜嫁娶」结婚吉日表
   ============================================================ */
const VERIFIED_ALMANAC_WEDDING_DAYS = {
  "2026-12": [1, 4, 8, 17, 20, 24, 29],
  "2027-01": [1, 2, 5, 12, 14, 15, 17, 23, 24, 26, 31],
  "2027-02": [5, 6, 9, 14, 17, 20, 21, 26],
  "2027-03": [4, 5, 6, 8, 10, 11, 13, 16, 17, 18, 23, 28, 29],
  "2027-04": [1, 3, 5, 9, 17, 20, 21, 29],
  "2027-05": [3, 6, 7, 9, 13, 15, 17, 19, 21, 24, 25, 27, 28, 31],
  "2027-06": [3, 9, 11, 12, 18, 19, 21, 24, 27],
  "2027-07": [1, 3, 4, 5, 10, 11, 16, 17, 18, 22, 23, 24, 25, 27, 28, 29, 30],
  "2027-08": [1, 21, 25, 29],
  "2027-09": [1, 2, 4, 6, 10, 12, 14, 16, 22, 23, 28],
  "2027-10": [1, 5, 6, 8, 9, 15, 18, 20, 21, 27, 30],
  "2027-11": [1, 3, 7, 8, 11, 14, 15, 17, 20, 21, 29],
  "2027-12": [3, 5, 12, 15, 16, 19, 27, 28]
};

const LUNAR_NEW_MOONS = [
  [2026, 11, 9, "丙午年十月"],
  [2026, 12, 9, "丙午年冬月"],
  [2027, 1, 8, "丙午年腊月"],
  [2027, 2, 6, "丁未年正月"],
  [2027, 3, 8, "丁未年二月"],
  [2027, 4, 6, "丁未年三月"],
  [2027, 5, 6, "丁未年四月"],
  [2027, 6, 5, "丁未年五月"],
  [2027, 7, 4, "丁未年六月"],
  [2027, 8, 2, "丁未年七月"],
  [2027, 9, 1, "丁未年八月"],
  [2027, 9, 30, "丁未年九月"],
  [2027, 10, 30, "丁未年十月"],
  [2027, 11, 28, "丁未年冬月"],
  [2027, 12, 28, "丁未年腊月"],
  [2028, 1, 26, "戊申年正月"]
];

const LUNAR_DAY_NAMES = [
  "",
  "初一", "初二", "初三", "初四", "初五", "初六", "初七", "初八", "初九", "初十",
  "十一", "十二", "十三", "十四", "十五", "十六", "十七", "十八", "十九", "二十",
  "廿一", "廿二", "廿三", "廿四", "廿五", "廿六", "廿七", "廿八", "廿九", "三十"
];

function getLunarAndGanZhiInfo(year, month1Based, day) {
  const targetUtc = Date.UTC(year, month1Based - 1, day);
  // 1949-10-01 为甲子日基准点
  const diffDays = Math.round((targetUtc - Date.UTC(1949, 9, 1)) / 86400000);
  const stems = "甲乙丙丁戊己庚辛壬癸";
  const branches = "子丑寅卯辰巳午未申酉戌亥";
  const chongAnimals = ["马", "羊", "猴", "鸡", "狗", "猪", "鼠", "牛", "虎", "兔", "龙", "蛇"];
  const shaDirs = ["南", "东", "北", "西"];

  const ganIdx = ((diffDays % 10) + 10) % 10;
  const zhiIdx = ((diffDays % 12) + 12) % 12;
  const ganZhiDay = `${stems[ganIdx]}${branches[zhiIdx]}日`;
  const chongSha = `冲${chongAnimals[zhiIdx]}煞${shaDirs[zhiIdx % 4]}`;

  let lunarText = "";
  let isLunarJuly = false;
  for (let i = LUNAR_NEW_MOONS.length - 1; i >= 0; i--) {
    const [sy, sm, sd, mLabel] = LUNAR_NEW_MOONS[i];
    const startUtc = Date.UTC(sy, sm - 1, sd);
    if (targetUtc >= startUtc) {
      const lDay = Math.min(30, Math.max(1, Math.round((targetUtc - startUtc) / 86400000) + 1));
      lunarText = `农历${mLabel}${LUNAR_DAY_NAMES[lDay]}`;
      if (mLabel.endsWith("七月")) isLunarJuly = true;
      break;
    }
  }

  return { lunarText, ganZhiDay, chongSha, isLunarJuly };
}

function evaluateWeddingDateInfo(year, month1Based, day) {
  const d = new Date(year, month1Based - 1, day);
  const dow = d.getDay(); // 0 Sun, 6 Sat
  const isWeekend = dow === 0 || dow === 6;

  const ymKey = `${year}-${String(month1Based).padStart(2, "0")}`;
  const monthAuspList = VERIFIED_ALMANAC_WEDDING_DAYS[ymKey] || [];
  const isAuspicious = monthAuspList.includes(day);

  const isHolidayPeak =
    (month1Based === 1 && (day === 1 || day === 2 || day >= 23)) ||
    (month1Based === 2 && (day === 14 || day === 20)) ||
    (month1Based === 5 && (day === 3 || day === 9 || day === 15)) ||
    (month1Based === 10 && (day === 1 || day === 5 || day === 6 || day === 9 || day === 30)) ||
    (month1Based === 11 && (day === 7 || day === 14 || day === 20 || day === 21)) ||
    (month1Based === 12 && (day === 5 || day === 12 || day === 19 || day === 20));

  // 国钰 2000㎡ 自有仓每日可并发保障 3 套完整班组
  let slotsLeft = 3;
  if (isAuspicious && (isWeekend || isHolidayPeak)) {
    slotsLeft = 1;
  } else if (isAuspicious || isWeekend) {
    slotsLeft = 2;
  }

  const almanac = getLunarAndGanZhiInfo(year, month1Based, day);

  return {
    isAuspicious,
    isWeekend,
    isHolidayPeak,
    slotsLeft,
    ...almanac,
    auspCountInMonth: monthAuspList.length,
    dateStr: `${ymKey}-${String(day).padStart(2, "0")}`,
    cnDateStr: `${year}年${String(month1Based).padStart(2, "0")}月${String(day).padStart(2, "0")}日`
  };
}

function initAuspiciousCalendar() {
  const daysGrid = document.getElementById("calendarDaysGrid");
  const monthTitle = document.getElementById("calMonthTitle");
  const quickWrap = document.getElementById("calQuickMonths");
  const detailPanel = document.getElementById("selectedDatePanel");
  if (!daysGrid || !monthTitle || !detailPanel) return;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // 限定在已核准的 1 年黄历周期：2026年12月 — 2027年12月
  const MIN_YM = 2026 * 12 + 11; // 2026-12 (0-based month index sum)
  const MAX_YM = 2027 * 12 + 11; // 2027-12

  let curYear = today.getFullYear();
  let curMonth = today.getMonth() + 1;
  const curYmVal = curYear * 12 + (curMonth - 1);
  if (curYmVal < MIN_YM) {
    curYear = 2026;
    curMonth = 12;
  } else if (curYmVal > MAX_YM) {
    curYear = 2027;
    curMonth = 12;
  }

  let selectedDateStr = "";

  const quickPresets = [
    { y: 2026, m: 12, tag: "26年12月·冬月" },
    { y: 2027, m: 1, tag: "27年1月·腊月旺季" },
    { y: 2027, m: 2, tag: "27年2月·新春正月" },
    { y: 2027, m: 3, tag: "27年3月·春季旺月" },
    { y: 2027, m: 5, tag: "27年5月·五一黄金月" },
    { y: 2027, m: 10, tag: "27年10月·金秋国庆" },
    { y: 2027, m: 11, tag: "27年11月·十全十美" }
  ];

  const renderQuickPills = () => {
    if (!quickWrap) return;
    quickWrap.innerHTML = quickPresets
      .map(
        (p) => `
        <button type="button" class="cal-quick-pill ${p.y === curYear && p.m === curMonth ? "is-active" : ""}" data-cal-jump="${p.y}-${p.m}">
          ${escapeHtml(p.tag)}
        </button>
      `
      )
      .join("");
  };

  const renderDetailPanel = (y, m, d) => {
    const info = evaluateWeddingDateInfo(y, m, d);
    const weekNames = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
    const dowName = weekNames[new Date(y, m - 1, d).getDay()];

    let statusBadge = `${dowName} · 老黄历平吉日（适合庆典年会 / 乔迁 / 单租设备）`;
    if (info.isAuspicious) {
      statusBadge = info.isLunarJuly
        ? `✦ 老黄历【宜嫁娶】· ${dowName}（注：农历七月民俗月，不忌讳可选）`
        : `✦ 老黄历正统【宜嫁娶】黄道吉日 · ${dowName}`;
    } else if (info.isLunarJuly) {
      statusBadge = `${dowName} · 农历七月传统民俗月（建议优先选7月或9月吉日）`;
    }

    const blessings = info.isAuspicious
      ? ["百年好合 · 永结同心", "琴瑟和鸣 · 龙凤呈祥", "早生贵子 · 儿孙满堂", "白头偕老 · 幸福美满"]
      : ["和气致祥 · 家业兴旺", "心想事成 · 万事顺遂", "福星高照 · 喜气盈门", "岁岁平安 · 好运常伴"];

    detailPanel.innerHTML = `
      <span class="date-detail-eyebrow">VERIFIED CHINESE ALMANAC · 老黄历查档</span>
      <h3 class="date-detail-title">${info.cnDateStr}</h3>
      <p style="margin:0 0 10px; font-size:0.83rem; color:var(--gold-bright);">
        ${escapeHtml(info.lunarText)} · ${escapeHtml(info.ganZhiDay)}（${escapeHtml(info.chongSha)}）
      </p>
      <span class="date-ausp-pill">${escapeHtml(statusBadge)}</span>

      <div class="date-blessing-list">
        ${blessings.map((b) => `<div class="date-blessing-item"><span>❖</span>${b}</div>`).join("")}
      </div>

      <div class="date-detail-actions">
        <button type="button" class="btn btn-gold btn-block" data-lock-date-coupon="${info.dateStr}">
          <span>🎫 锁定 ${m}月${d}日 档期并领优惠券</span>
        </button>
        <button type="button" class="btn btn-outline-light btn-block" data-lock-date-order="${info.dateStr}">
          <span>🧾 带入此日期去勾选选购财务清单 →</span>
        </button>
      </div>
    `;
  };

  const renderCalendarMonth = () => {
    const ymKey = `${curYear}-${String(curMonth).padStart(2, "0")}`;
    const auspTotal = (VERIFIED_ALMANAC_WEDDING_DAYS[ymKey] || []).length;
    monthTitle.textContent = `${curYear}年 ${String(curMonth).padStart(2, "0")}月（本月共 ${auspTotal} 天宜嫁娶）`;
    renderQuickPills();

    const firstDow = new Date(curYear, curMonth - 1, 1).getDay();
    const totalDays = new Date(curYear, curMonth, 0).getDate();

    let firstAvailableDay = 1;
    let preferredDay = null;
    for (let d = 1; d <= totalDays; d++) {
      const cellDate = new Date(curYear, curMonth - 1, d);
      if (cellDate >= today) {
        if (firstAvailableDay === 1 && d > 1 && new Date(curYear, curMonth - 1, 1) < today) {
          firstAvailableDay = d;
        }
        const inf = evaluateWeddingDateInfo(curYear, curMonth, d);
        if (inf.isAuspicious && !preferredDay) {
          preferredDay = d;
        }
      }
    }
    const chosenDay = preferredDay || firstAvailableDay;
    if (!selectedDateStr || !selectedDateStr.startsWith(ymKey)) {
      selectedDateStr = `${ymKey}-${String(chosenDay).padStart(2, "0")}`;
    }

    const cells = [];
    for (let e = 0; e < firstDow; e++) {
      cells.push(`<div class="cal-day-cell is-empty" aria-hidden="true"></div>`);
    }

    for (let d = 1; d <= totalDays; d++) {
      const cellDate = new Date(curYear, curMonth - 1, d);
      const isPast = cellDate < today;
      const inf = evaluateWeddingDateInfo(curYear, curMonth, d);
      const isSel = inf.dateStr === selectedDateStr && !isPast;

      let tagHtml = `<span class="cal-day-tag cal-day-tag--ok">可约</span>`;
      if (isPast) {
        tagHtml = `<span class="cal-day-tag">已过</span>`;
      } else if (inf.isAuspicious) {
        tagHtml = `<span class="cal-day-tag cal-day-tag--ausp">宜嫁娶</span>`;
      }

      cells.push(`
        <button type="button"
          class="cal-day-cell ${isPast ? "is-past" : ""} ${inf.isAuspicious && !isPast ? "is-auspicious" : ""} ${isSel ? "is-selected" : ""}"
          ${isPast ? "disabled" : `data-pick-day="${d}"`}
          aria-label="${inf.cnDateStr} ${inf.isAuspicious ? "老黄历宜嫁娶" : ""}">
          ${inf.isAuspicious ? `<span class="cal-ji-badge">吉</span>` : ""}
          <span class="cal-day-num">${d}</span>
          ${tagHtml}
        </button>
      `);
    }

    daysGrid.innerHTML = cells.join("");

    const selParts = selectedDateStr.split("-").map(Number);
    renderDetailPanel(selParts[0], selParts[1], selParts[2]);
  };

  renderCalendarMonth();

  document.getElementById("calPrevMonthBtn")?.addEventListener("click", () => {
    const nextYm = curYear * 12 + (curMonth - 1) - 1;
    if (nextYm < MIN_YM) {
      showToast("已到达当前收录起点（2026年12月）");
      return;
    }
    curYear = Math.floor(nextYm / 12);
    curMonth = (nextYm % 12) + 1;
    selectedDateStr = "";
    renderCalendarMonth();
  });

  document.getElementById("calNextMonthBtn")?.addEventListener("click", () => {
    const nextYm = curYear * 12 + (curMonth - 1) + 1;
    if (nextYm > MAX_YM) {
      showToast("当前已收录未来一年（至2027年12月）完整老黄历吉日");
      return;
    }
    curYear = Math.floor(nextYm / 12);
    curMonth = (nextYm % 12) + 1;
    selectedDateStr = "";
    renderCalendarMonth();
  });

  quickWrap?.addEventListener("click", (e) => {
    const pill = e.target.closest("[data-cal-jump]");
    if (!pill) return;
    const [y, m] = pill.getAttribute("data-cal-jump").split("-").map(Number);
    curYear = y;
    curMonth = m;
    selectedDateStr = "";
    renderCalendarMonth();
  });

  daysGrid.addEventListener("click", (e) => {
    const cell = e.target.closest("[data-pick-day]");
    if (!cell) return;
    const d = Number(cell.getAttribute("data-pick-day"));
    selectedDateStr = `${curYear}-${String(curMonth).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    renderCalendarMonth();
  });

  detailPanel.addEventListener("click", (e) => {
    const couponBtn = e.target.closest("[data-lock-date-coupon]");
    if (couponBtn) {
      const dt = couponBtn.getAttribute("data-lock-date-coupon");
      const claimDateInput = document.getElementById("claimDate");
      if (claimDateInput) claimDateInput.value = dt;
      openCouponModal();
      return;
    }

    const orderBtn = e.target.closest("[data-lock-date-order]");
    if (orderBtn) {
      const dt = orderBtn.getAttribute("data-lock-date-order");
      const ordDateInput = document.getElementById("ordDate");
      if (ordDateInput) ordDateInput.value = dt;
      switchColumnView("order");
      showToast(`已将婚期 ${dt} 自动填入选购财务清单！`);
    }
  });
}

function renderReviews() {
  const wrap = document.getElementById("reviewsGrid");
  if (!wrap || !SITE_CONFIG.reviews) return;

  wrap.innerHTML = SITE_CONFIG.reviews
    .map(
      (r) => `
      <article class="review-card">
        <div class="review-top">
          <span class="review-scene-badge">${escapeHtml(r.sceneBadge)}</span>
          <span class="review-stars" aria-label="五星好评">★★★★★</span>
        </div>
        <p class="review-quote">“${escapeHtml(r.quote)}”</p>
        <div class="review-gear-line"><strong>执行配置：</strong>${escapeHtml(r.gear)}</div>
        <div class="review-host-meta">
          <strong>${escapeHtml(r.host)}</strong>
          <span>${escapeHtml(r.location)}</span>
        </div>
      </article>
    `
    )
    .join("");
}

/* ============================================================
   前端防扒站与快捷键保护层（不影响正常表单输入与复制按钮）
   ============================================================ */
function initFrontendProtectionGuards() {
  document.addEventListener("dragstart", (e) => {
    if (e.target && e.target.tagName === "IMG") {
      e.preventDefault();
    }
  });

  document.addEventListener("keydown", (e) => {
    const key = (e.key || "").toLowerCase();
    // 拦截 Ctrl+U (查看源码)、Ctrl+S (另存整站)、F12 / Ctrl+Shift+I/J/C
    if (
      e.key === "F12" ||
      ((e.ctrlKey || e.metaKey) && (key === "u" || key === "s")) ||
      ((e.ctrlKey || e.metaKey) && e.shiftKey && (key === "i" || key === "j" || key === "c"))
    ) {
      e.preventDefault();
    }
  });
}


/* ============================================================
   剧场级 380W 追光 + 官方 GY. 徽标双开帷幕开场大秀控制引擎
   ============================================================ */
var introSplitTimer = null;
var introDoneTimer = null;

function initBrandIntroSystem() {
  const stage = document.getElementById("brandIntroStage");
  if (!stage) return;

  const INTRO_SEEN_KEY = "guoyu_intro_seen_v1";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const dismissIntro = (fast = false) => {
    clearTimeout(introSplitTimer);
    clearTimeout(introDoneTimer);
    sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    stage.classList.add("is-splitting");
    introDoneTimer = setTimeout(
      () => {
        stage.classList.add("is-done");
        stage.classList.remove("is-splitting");
        syncBodyScrollLock();
      },
      fast ? 620 : 900
    );
  };

  const playIntro = () => {
    clearTimeout(introSplitTimer);
    clearTimeout(introDoneTimer);

    // 重置内部 CSS Keyframes 动画以支持随时重播
    stage.classList.remove("is-done", "is-splitting");
    const center = stage.querySelector(".intro-centerpiece");
    const beams = stage.querySelectorAll(".intro-beam");
    [center, ...beams].forEach((el) => {
      if (!el) return;
      const clone = el.cloneNode(true);
      el.parentNode.replaceChild(clone, el);
    });

    document.body.style.overflow = "hidden";
    introSplitTimer = setTimeout(() => {
      dismissIntro(false);
    }, 2100);
  };

  if (reducedMotion || sessionStorage.getItem(INTRO_SEEN_KEY) === "1") {
    stage.classList.add("is-done");
  } else {
    playIntro();
  }

  document.getElementById("skipIntroBtn")?.addEventListener("click", () => {
    dismissIntro(true);
  });

  document.getElementById("replayIntroBtn")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    playIntro();
  });
}

/* ===== 栏目翻页：滑到栏目底部继续下滑 -> 下一个栏目；在顶部继续上滑 -> 返回上一个栏目（停在其底部） ===== */
(function initColumnPaging() {
  const html = document.documentElement;
  const GESTURE_GAP = 260; // 滚轮停顿超过该值视为新手势，过滤触控板惯性
  const EDGE = 4;
  let lastWheel = 0;
  let armed = false; // 已到达边缘，等待下一次独立手势
  let armedDir = 0;
  let lockUntil = 0;

  const atBottom = () => window.scrollY + window.innerHeight >= html.scrollHeight - EDGE;
  const atTop = () => window.scrollY <= EDGE;

  function blocked(target) {
    if (getComputedStyle(document.body).overflow === "hidden" || getComputedStyle(html).overflow === "hidden") return true;
    let el = target instanceof Element ? target : null;
    while (el && el !== document.body && el !== html) {
      const cs = getComputedStyle(el);
      if (cs.position === "fixed") return true; // 弹窗、悬浮层、后台面板
      if (/(auto|scroll)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 1) return true;
      el = el.parentElement;
    }
    return false;
  }

  function go(dir) {
    const idx = COLUMN_ORDER.indexOf(activeColumnView);
    const next = idx + dir;
    if (next < 0 || next >= COLUMN_ORDER.length) return false;
    lockUntil = performance.now() + 900;
    armed = false;
    switchColumnView(COLUMN_ORDER[next], dir < 0 ? { toBottom: true } : undefined);
    return true;
  }

  window.addEventListener(
    "wheel",
    (e) => {
      if (e.ctrlKey || Math.abs(e.deltaY) < Math.abs(e.deltaX) || e.deltaY === 0) return;
      const now = performance.now();
      const newGesture = now - lastWheel > GESTURE_GAP;
      lastWheel = now;
      if (columnSwitching || now < lockUntil) { e.preventDefault(); return; }
      if (blocked(e.target)) return;

      const dir = e.deltaY > 0 ? 1 : -1;
      const atEdge = dir > 0 ? atBottom() : atTop();
      if (!atEdge) { armed = false; return; }

      // 页面本身不足一屏时，直接视为已到边缘
      if (armed && armedDir === dir && newGesture) {
        e.preventDefault();
        go(dir);
        return;
      }
      if (!armed || armedDir !== dir) {
        // 刚到达边缘：本次只"上膛"，提示用户再滑一下
        armed = true;
        armedDir = dir;
        if (html.scrollHeight <= window.innerHeight + EDGE && newGesture) { e.preventDefault(); go(dir); }
      }
    },
    { passive: false }
  );

  // 通过滚动到达边缘时即"上膛"，同一手势的惯性不会触发，停顿后再滑才翻页
  window.addEventListener("scroll", () => {
    if (atBottom() && html.scrollHeight > window.innerHeight + EDGE) { armed = true; armedDir = 1; }
    else if (atTop()) { armed = true; armedDir = -1; }
    else armed = false;
  }, { passive: true });

  // 触屏：在边缘继续拖动超过 70px 翻页
  let startY = null, startEdgeBottom = false, startEdgeTop = false;
  window.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 1 || blocked(e.target)) { startY = null; return; }
    startY = e.touches[0].clientY;
    startEdgeBottom = atBottom();
    startEdgeTop = atTop();
  }, { passive: true });
  window.addEventListener("touchend", (e) => {
    if (startY === null || columnSwitching || performance.now() < lockUntil) return;
    const dy = startY - e.changedTouches[0].clientY;
    startY = null;
    if (dy > 70 && startEdgeBottom && atBottom()) go(1);
    else if (dy < -70 && startEdgeTop && atTop()) go(-1);
  }, { passive: true });

  // 键盘：PageDown/空格在底部、PageUp 在顶部时翻页
  document.addEventListener("keydown", (e) => {
    if (columnSwitching || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")) return;
    if ((e.key === "PageDown" || e.key === " ") && atBottom()) { if (go(1)) e.preventDefault(); }
    else if (e.key === "PageUp" && atTop()) { if (go(-1)) e.preventDefault(); }
  });
})();
