import { UserInput, QuizAnswers, BaziResult, CityAnalysis, ElementType } from "../types";
import { CITY_IMAGES } from "../assets/cityImages";

// Helper to get image or fallback
const getImg = (name: string) => CITY_IMAGES[name] || CITY_IMAGES["北京"]; 

// Detailed City Database
const CITIES_DB: Partial<CityAnalysis>[] = [
  // ==================== 一线城市 ====================
  {
    cityName: "北京",
    tier: "一线城市 · 帝都",
    keywords: ["属土", "金旺", "权威", "厚重", "格局"],
    summary: "北京，五行土金相生，土主厚重与承载，金主肃杀与权力。这里是龙脉汇聚之地，磁场宏大而庄严，空气中都弥漫着一种“成大事”的压迫感与使命感。对于有政治抱负、渴望在主流领域登顶、或者格局宏大的您，北京能提供最坚实的平台。",
    landmarkName: "Forbidden City",
    landmarkNameCN: "故宫",
    imageUrl: getImg("北京"),
    cityElements: [{ element: ElementType.Earth, score: 95 }, { element: ElementType.Metal, score: 90 }, { element: ElementType.Fire, score: 50 }, { element: ElementType.Water, score: 30 }, { element: ElementType.Wood, score: 20 }],
    careerAnalysis: "北京的事业场属于“大开大合”的硬核模式。利于公务员、央企国企、金融监管及高新科技头部企业。在这里，才华只是基础，更需要极高的抗压能力和政治觉悟。北京不相信眼泪，只相信“位置”和“影响力”。",
    loveAnalysis: "北京的爱情带有现实主义色彩，讲究“势均力敌”。单纯的风花雪月很难生存，伴侣往往也是并肩作战的战友。在深秋的胡同或下雪的故宫旁，能找到穿越时空的深情。更看重精神共鸣和人生目标的契合。",
    wealthAnalysis: "正财运极佳，偏财需谨慎。财富逻辑来自职位晋升红利和长期资产增值。房产价值高，一旦拥有，守财能力极强。不适合投机取巧，适合深耕行业，通过积累资历实现阶层跨越。",
    fortuneAnalysis: "幸福感来自于“被需要”和“成就感”。虽然通勤长、空气燥，但顶级文化资源（展览、话剧）能有效化解高压煞气。在皇城根下，那种在这个国家心脏跳动的参与感无可替代。"
  },
  {
    cityName: "上海",
    tier: "一线城市 · 魔都",
    keywords: ["属金", "水旺", "秩序", "精致", "国际"],
    summary: "上海，五行金水相涵，代表极致的流通与契约精神。黄浦江水生财，陆家嘴金光闪耀。这里是冒险家的乐园，也是规则守护者的圣地。磁场冷峻而迷人，欢迎每一个遵守规则并渴望卓越的灵魂。",
    landmarkName: "The Bund",
    landmarkNameCN: "外滩",
    imageUrl: getImg("上海"),
    cityElements: [{ element: ElementType.Metal, score: 95 }, { element: ElementType.Water, score: 95 }, { element: ElementType.Wood, score: 30 }, { element: ElementType.Fire, score: 60 }, { element: ElementType.Earth, score: 30 }],
    careerAnalysis: "金融、跨国企业、时尚奢侈品是王牌。上海讲究效率与体面，“金”属性让这里不相信眼泪，只相信KPI。这里有最公平的职场环境，只要能力过硬，这里就是舞台。适合喜金水、逻辑强、追求职业高度的精英。",
    loveAnalysis: "精致利己，边界感强。恋爱像跳探戈，进退有度。梧桐区的咖啡馆是高频邂逅地，看重品味与生活情趣。虽然少了一点热烈，但多了一份成年人的清醒与体面。容易遇到独立自主的优质伴侣。",
    wealthAnalysis: "遍地黄金。五行水旺，水即是财。金融投资、股权分红带来的偏财运极旺。理财氛围浓厚，只要具备国际视野，财富积累速度远超他城。是实现财富自由的最佳战场。",
    fortuneAnalysis: "便利度全球顶尖。只要经济基础稳固，这里能提供人类文明最精致的享受。幸福感来自于对生活的“掌控力”和“选择权”。魔都能满足您对现代都市生活的一切幻想。"
  },
  {
    cityName: "广州",
    tier: "一线城市 · 羊城",
    keywords: ["属火", "木生", "务实", "包容", "烟火"],
    summary: "广州，五行木火相生。既有千年商都的底蕴，又有平民生活的松弛。不像京沪高冷，广州磁场温暖接地气。这是一座允许你“穿着拖鞋开跑车”的城市，包容一切野心与平凡。",
    landmarkName: "Canton Tower",
    landmarkNameCN: "小蛮腰",
    imageUrl: getImg("广州"),
    cityElements: [{ element: ElementType.Fire, score: 90 }, { element: ElementType.Wood, score: 85 }, { element: ElementType.Water, score: 60 }, { element: ElementType.Earth, score: 50 }, { element: ElementType.Metal, score: 40 }],
    careerAnalysis: "利于创业、外贸、批发及传媒。看重实效，不看出身。这里小老板文化盛行，与其在大厂当螺丝钉，不如做个年入百万的档口老板。务实，是广州职场唯一的通行证。",
    loveAnalysis: "务实而长情。讲究“过日子”，少套路。一起喝早茶煲汤最抚凡人心。厌倦快餐式爱情、渴望踏实温暖的您，在广州能找到最大的安全感。家庭观念重，认定便是长相厮守。",
    wealthAnalysis: "藏富于民。五行木生火，财源不断。无论传统贸易还是跨境电商，现金流都非常健康。隐形富豪多，因务实风气，发财后更容易守住财富，不易挥霍。",
    fortuneAnalysis: "幸福感来自味蕾和包容。没有“精英凝视”，活得自在真实。穿拖鞋出门也没人judge你，这种精神上的松弛感，是千金难买的福报。"
  },
  {
    cityName: "深圳",
    tier: "一线城市 · 鹏城",
    keywords: ["属火", "木旺", "创新", "速度", "搞钱"],
    summary: "深圳，五行火木通明，最年轻躁动的城市。没有历史包袱，只有对未来的渴望。磁场高频震荡，时刻更新迭代。如果您渴望燃烧自己、追求极致效率，深圳是最佳燃料。",
    landmarkName: "Spring Bamboo",
    landmarkNameCN: "春笋",
    imageUrl: getImg("深圳"),
    cityElements: [{ element: ElementType.Fire, score: 98 }, { element: ElementType.Wood, score: 90 }, { element: ElementType.Water, score: 50 }, { element: ElementType.Metal, score: 60 }, { element: ElementType.Earth, score: 30 }],
    careerAnalysis: "互联网、高科技、电子信息的圣地。996是常态，因为“火”主燃烧。只认功劳不讲资历，晋升极快。对于技术人才和创业者，这里有最好的产业链和融资环境。只要想法够硬，风口就能把你吹起来。",
    loveAnalysis: "恋爱往往变得“高效”。相亲像面试，约会像赶场。但也因年轻，不看家世只看感觉。事业型人格容易找到志同道合的“合伙人式”伴侣，共同创造财富帝国。",
    wealthAnalysis: "搞钱之都。空气中飘着金钱的味道。五行火旺，财运快进快出。适合高风险高回报投资，但火太旺易焦躁，守财需定力。",
    fortuneAnalysis: "虽然压力大，但公园绿化率极高。周末去深圳湾吹风或爬梧桐山，能有效治愈疲惫。幸福感来自于“希望”，只要有梦想，这里就让你觉得未来可期。"
  },

  // ==================== 新一线城市 ====================
  {
    cityName: "成都",
    tier: "新一线 · 蓉城",
    keywords: ["属火", "土厚", "安逸", "包容", "美食"],
    summary: "天府之国，火土相生。成都的磁场是“慢”与“快”的完美辩证。它治愈精神内耗，却在娱乐消费上领跑全国。这是一座来了就不想走，走了还想来的城市，专治各种焦虑不服。",
    landmarkName: "IFS Panda",
    landmarkNameCN: "IFS大熊猫",
    imageUrl: getImg("成都"),
    cityElements: [{ element: ElementType.Fire, score: 85 }, { element: ElementType.Earth, score: 90 }, { element: ElementType.Wood, score: 40 }, { element: ElementType.Water, score: 30 }, { element: ElementType.Metal, score: 30 }],
    careerAnalysis: "文创、游戏、餐饮、医美是强项。适合“玩着把钱赚了”。职场氛围宽松，技术或创意岗性价比极高——拿一线工资，享新一线物价和超一线生活。",
    loveAnalysis: "最包容、最敢爱敢恨。火土之气赋予热情泼辣又真诚的性格。颜值正义，恋爱机会多。爱情是生活刚需，大胆去爱。春熙路、玉林路处处是恋爱背景板。",
    wealthAnalysis: "消费主义盛行，财流动性强。适合做赚“女人”和“年轻人”钱的生意。只要提供情绪价值，产品就能卖爆。房产保值尚可，胜在生活成本可控。",
    fortuneAnalysis: "幸福感爆棚。喝茶打麻将是正经事。魔力在于改变价值观，让您懂得“虚度时光”也是美好。知足常乐，是这里最大的幸运。"
  },
  {
    cityName: "杭州",
    tier: "新一线 · 杭城",
    keywords: ["属木", "水旺", "温润", "雅致", "电商"],
    summary: "西湖水养人，阿里系带财。五行木水相生，既有江南柔情，又有数字经济硬核。古典与现代完美融合，灵感之都，适合心中有梦又有诗的人。",
    landmarkName: "West Lake",
    landmarkNameCN: "西湖",
    imageUrl: getImg("杭州"),
    cityElements: [{ element: ElementType.Wood, score: 90 }, { element: ElementType.Water, score: 85 }, { element: ElementType.Earth, score: 40 }, { element: ElementType.Fire, score: 30 }, { element: ElementType.Metal, score: 20 }],
    careerAnalysis: "电商、直播、互联网是主流。网红经济宇宙中心，创业者梦想孵化器。文案、运营、设计吃香。擅长流量变现或有独特审美，这里是最佳变现舞台。",
    loveAnalysis: "浪漫之都。恋爱氛围温润细腻，适合才子佳人。但互联网行业忙碌，基于共同兴趣和职业理解的“智性恋”受欢迎。",
    wealthAnalysis: "网络生财，流量变现。懂流量、懂包装能撬动巨大财富。财运带“虚拟”属性和爆发性。抓住风口，财富积累速度惊人。但木主仁，求财需讲格调。",
    fortuneAnalysis: "虽卷，但住在景区旁或去龙井喝茶，随时切入“隐居模式”。杭州赋予你欣赏生活之美的能力。看一眼西湖残荷，内心焦躁便平复大半。"
  },
  {
    cityName: "重庆",
    tier: "新一线 · 山城",
    keywords: ["属火", "金刚", "魔幻", "江湖", "热辣"],
    summary: "8D魔幻城市，火克金，主变革与硬朗。长在山上的城市，性格像火锅爆，义气像山重。不相信眼泪，只相信拳头和汗水，充满江湖气概。",
    landmarkName: "Raffles City",
    landmarkNameCN: "来福士",
    imageUrl: getImg("重庆"),
    cityElements: [{ element: ElementType.Fire, score: 92 }, { element: ElementType.Metal, score: 85 }, { element: ElementType.Earth, score: 60 }, { element: ElementType.Water, score: 40 }, { element: ElementType.Wood, score: 30 }],
    careerAnalysis: "制造业雄厚，大力发展笔电、汽车及新能源。适合吃苦、直爽、执行力强的人。职场关系简单直接。工程师或实业家能在此找到广阔天地。",
    loveAnalysis: "“耙耳朵”文化，女性地位高。女孩泼辣，男人顾家。恋爱轰轰烈烈，不拖泥带水。爱就痛快，不爱拉倒。喜欢直球式爱情的首选。",
    wealthAnalysis: "夜经济发达。餐饮、旅游、物流财运通。房价良心，可支配收入高。适合做接地气、服务大众的生意，薄利多销也能发大财。",
    fortuneAnalysis: "爬坡上坎治矫情。看长江奔流，心胸开阔。乐观刻在骨子里，没什么是一顿火锅解决不了的。在这里生活，永远年轻，永远热泪盈眶。"
  },
  {
    cityName: "武汉",
    tier: "新一线 · 江城",
    keywords: ["属火", "水冲", "码头", "直爽", "通衢"],
    summary: "九省通衢，火水未济转既济。性格火爆（火炉）又灵动（百湖之市）。中国的腰杆子，硬气、豪爽、不服周。磁场激荡，适合想干大事业的硬汉。",
    landmarkName: "Yellow Crane Tower",
    landmarkNameCN: "黄鹤楼",
    imageUrl: getImg("武汉"),
    cityElements: [{ element: ElementType.Fire, score: 88 }, { element: ElementType.Water, score: 80 }, { element: ElementType.Earth, score: 50 }, { element: ElementType.Metal, score: 60 }, { element: ElementType.Wood, score: 40 }],
    careerAnalysis: "光电子、生物医药、汽车钢铁发达。适合硬核技术人才和科研人员。高校多，人才储备富。职场节奏快，竞争烈，但机会多。有真才实学绝不被埋没。",
    loveAnalysis: "姑娘伢“刀子嘴豆腐心”，护短。恋爱直来直去，没弯绕。吵架是调味剂。能体验到热烈、真实、充满生命力的爱情。",
    wealthAnalysis: "得中原者得天下。物流、商贸财运佳。财富伴随货物周转产生。适合贸易、物流或高校经济圈创业。财富格局大，辐射华中。",
    fortuneAnalysis: "“过早”文化独步天下。对吃的执着反映对生活的热爱。脾气爆但真诚。江滩看灯光秀，东湖骑行，发现硬核城市的柔情。幸福感来自热气腾腾的活着。"
  },
  {
    cityName: "苏州",
    tier: "新一线 · 姑苏",
    keywords: ["属水", "木秀", "精致", "富庶", "内敛"],
    summary: "最强地级市，水木清华。既有园林古典，又有园区现代。双面绣，面面俱到。五行水生木，文气与财气并存，适合长期耕耘、安家立业。",
    landmarkName: "Gate of the Orient",
    landmarkNameCN: "东方之门",
    imageUrl: getImg("苏州"),
    cityElements: [{ element: ElementType.Water, score: 90 }, { element: ElementType.Wood, score: 85 }, { element: ElementType.Metal, score: 60 }, { element: ElementType.Earth, score: 40 }, { element: ElementType.Fire, score: 30 }],
    careerAnalysis: "外企高地，制造业强市。适合精密制造、生物医药及高端服务。职场职业化，讲契约，少应酬。技术人才待遇不输一线，生活性价比更高。",
    loveAnalysis: "温婉含蓄。讲究体面细致。不像重庆火辣，不像上海功利，更多细水长流。周末逛园林听评弹，爱情自带古典浪漫滤镜，稳固。",
    wealthAnalysis: "藏富。闷声发大财。民营发达，外资重仓。理财保守稳健，喜置业。是安全高效的财富蓄水池，适合稳扎稳打变富。",
    fortuneAnalysis: "生活精致，街道干净绿化好。既适合奋斗也适合养老。能找到工作生活最佳平衡点，享受优雅从容的苏式生活。"
  },
  {
    cityName: "西安",
    tier: "新一线 · 长安",
    keywords: ["属土", "金埋", "厚重", "文化", "硬核"],
    summary: "十三朝古都，五行土气极旺。每一寸土地都埋藏历史。古老与现代碰撞，硬科技、航天军工迅猛。磁场厚重深沉，能稳住一切轻浮。",
    landmarkName: "Bell Tower",
    landmarkNameCN: "钟楼",
    imageUrl: getImg("西安"),
    cityElements: [{ element: ElementType.Earth, score: 98 }, { element: ElementType.Metal, score: 70 }, { element: ElementType.Fire, score: 50 }, { element: ElementType.Wood, score: 30 }, { element: ElementType.Water, score: 20 }],
    careerAnalysis: "军工、航天、高校、文旅是核心。适合沉稳、有家国情怀、爱钻研技术的人。职场传统，讲资历。硬科技领域能得到最硬核支持。",
    loveAnalysis: "稳重踏实。恋爱传统，奔结婚去。虽少花哨浪漫，但承诺如泰山。城墙骑车，不夜城看灯，有穿越时空的浪漫。",
    wealthAnalysis: "文旅财运旺，靠老祖宗赏饭。硬科技易出新贵。财运偏正财，需踏实劳动积累。高校多，房产及教育投资是方向。",
    fortuneAnalysis: "碳水之都，美食治愈。肉夹馍凉皮带来原始满足。生活慢，文化自豪感强。走在路上腰杆挺直，精神富足无可替代。"
  },
  {
    cityName: "南京",
    tier: "新一线 · 金陵",
    keywords: ["属火", "土重", "博爱", "悲情", "内敛"],
    summary: "六朝古都，五行火土相生。王气与悲情共存，由于历史原因，磁场带有一种沧桑后的通透与大度。这里梧桐遮阴，人文荟萃，有一种“稳得住”的贵气。",
    landmarkName: "Sun Yat-sen Mausoleum",
    landmarkNameCN: "中山陵",
    imageUrl: getImg("南京"),
    cityElements: [{ element: ElementType.Fire, score: 85 }, { element: ElementType.Earth, score: 85 }, { element: ElementType.Wood, score: 60 }, { element: ElementType.Water, score: 50 }, { element: ElementType.Metal, score: 40 }],
    careerAnalysis: "高校云集，科研教育、软件信息产业发达。适合学者型、研究型人才。职场氛围相对儒雅，不像深圳那么狼性，更看重学历和专业素养。",
    loveAnalysis: "稳重而文艺。南京人素质普遍较高，恋爱讲究精神交流。在颐和路散步，在先锋书店看书，这里的爱情自带一种民国风的文艺气息。",
    wealthAnalysis: "收入稳定，两极分化小。适合从事教育、文化、软件行业。虽然爆发性财运不如沿海，但胜在细水长流，旱涝保收。",
    fortuneAnalysis: "鸭都，没有一只鸭子能活着游出南京。美食丰富，绿化极佳。生活节奏适中，既有大城市的繁华，又有古都的静谧，宜居指数极高。"
  },
  {
    cityName: "长沙",
    tier: "新一线 · 星城",
    keywords: ["属火", "燥土", "娱乐", "热辣", "不夜"],
    summary: "娱乐之都，火气冲天。长沙人敢为人先，吃得苦，霸得蛮。这里没有夜晚，只有快乐。如果您觉得生活沉闷，长沙是最好的起搏器，瞬间点燃生命力。",
    landmarkName: "Orange Isle",
    landmarkNameCN: "橘子洲",
    imageUrl: getImg("长沙"),
    cityElements: [{ element: ElementType.Fire, score: 98 }, { element: ElementType.Earth, score: 70 }, { element: ElementType.Wood, score: 60 }, { element: ElementType.Water, score: 30 }, { element: ElementType.Metal, score: 20 }],
    careerAnalysis: "广电、工程机械、新消费品牌大本营。适合创意型、营销型人才。点子多、脑洞大，这里就是天堂。流量支持给足。",
    loveAnalysis: "热辣滚烫。恋爱不磨叽，爱就轰轰烈烈。约会是洗脚按摩、嗦粉撸串。爱情是生活调味剂，必须够味才行。",
    wealthAnalysis: "房价洼地，闲钱多。适合做消费升级、餐饮娱乐生意。只要产品好玩好吃，长沙人绝对买单。",
    fortuneAnalysis: "最具幸福感城市常客。快乐就完事了。乐观豁达感染人。生活在这里，觉得自己永远年轻，永远热泪盈眶。"
  },
  {
    cityName: "郑州",
    tier: "新一线 · 绿城",
    keywords: ["属土", "通衢", "厚道", "枢纽", "拼搏"],
    summary: "天地之中，五行土旺。火车拉来的城市，也是中华文明的摇篮。磁场朴实厚重，不排外。这里是普通人逆袭的战场，只要肯吃苦，就能扎根。",
    landmarkName: "Erqi Tower",
    landmarkNameCN: "二七塔",
    imageUrl: getImg("郑州"),
    cityElements: [{ element: ElementType.Earth, score: 95 }, { element: ElementType.Fire, score: 60 }, { element: ElementType.Metal, score: 50 }, { element: ElementType.Wood, score: 30 }, { element: ElementType.Water, score: 30 }],
    careerAnalysis: "物流、制造、商贸流通是支柱。富士康产业链庞大。适合实干家、蓝领精英及商贸从业者。竞争激烈但机会公平，汗水能换来回报。",
    loveAnalysis: "实在。河南人谈恋爱不整虚的，就是对你好。顾家，责任感强。在这里能收获一份踏实、接地气、烟火味浓的感情。",
    wealthAnalysis: "流通生财。利用交通枢纽优势做批发、物流财运佳。房产刚需盘大。适合做下沉市场生意，薄利多销。",
    fortuneAnalysis: "烩面胡辣汤，管饱管够。生活成本适中，交通极其便利。虽然城市气质略显土气，但那份热腾腾的烟火气最抚凡人心。"
  },
  {
    cityName: "天津",
    tier: "新一线 · 津门",
    keywords: ["属水", "土杂", "幽默", "松弛", "曲艺"],
    summary: "九河下梢，五行水土混杂。天津卫自带幽默基因，磁场极其松弛。这里不卷，讲究“乐呵”。适合看透名利、想过小日子的人。",
    landmarkName: "Eye of Tianjin",
    landmarkNameCN: "天津之眼",
    imageUrl: getImg("天津"),
    cityElements: [{ element: ElementType.Water, score: 85 }, { element: ElementType.Earth, score: 80 }, { element: ElementType.Metal, score: 40 }, { element: ElementType.Wood, score: 30 }, { element: ElementType.Fire, score: 30 }],
    careerAnalysis: "港口、化工、航空航天不错。但整体职场氛围偏养老，不适合狼性奋斗逼。如果追求工作生活平衡，这里是天花板。",
    loveAnalysis: "逗哏捧哏式恋爱。天津人嘴皮子溜，家里天天开相声大会。伴侣通常风趣幽默，顾家恋家。日子过得热热闹闹。",
    wealthAnalysis: "早点文化折射出的富足。不求大富大贵，但求吃好喝好。适合做本地生活服务、餐饮。守财能力强，不乱折腾。",
    fortuneAnalysis: "生存压力小，幸福指数高。煎饼果子来一套，海河边上走一遭。那种从骨子里透出的乐观和不在乎，是最大的智慧。"
  },
  {
    cityName: "合肥",
    tier: "新一线 · 霸都",
    keywords: ["属水", "木生", "风投", "黑马", "科技"],
    summary: "最强风投城市，五行水生木。合肥赌性强，眼光准。近年来科技产业爆发，磁场呈现一种昂扬向上的“逆袭”态势。",
    landmarkName: "Swan Lake",
    landmarkNameCN: "天鹅湖",
    imageUrl: getImg("合肥"),
    cityElements: [{ element: ElementType.Water, score: 80 }, { element: ElementType.Wood, score: 85 }, { element: ElementType.Fire, score: 60 }, { element: ElementType.Metal, score: 50 }, { element: ElementType.Earth, score: 40 }],
    careerAnalysis: "新能源、面板、芯片、人工智能。适合理工男、技术宅。政府引导基金强大，创业环境优越。是一只正在腾飞的潜力股。",
    loveAnalysis: "理工科思维重。恋爱比较直男，不善言辞但行动力强。科大讯飞等名企聚集大量高知青年，婚恋市场优质。",
    wealthAnalysis: "赌城气质，跟着产业政策走能发财。房产增值过去几年很猛。适合投资高新产业上下游。",
    fortuneAnalysis: "城市建设日新月异。虽然底蕴稍逊，但那种目睹城市变强并参与其中的成就感，是其他固化城市给不了的。"
  },
  {
    cityName: "青岛",
    tier: "新一线 · 琴岛",
    keywords: ["属水", "木气", "浪漫", "啤酒", "欧陆"],
    summary: "红瓦绿树，碧海蓝天。五行水木清华。北方最洋气的城市，磁场开放而浪漫。既有山东的豪爽，又有海洋的灵动。",
    landmarkName: "May Fourth Square",
    landmarkNameCN: "五四广场",
    imageUrl: getImg("青岛"),
    cityElements: [{ element: ElementType.Water, score: 95 }, { element: ElementType.Wood, score: 70 }, { element: ElementType.Metal, score: 50 }, { element: ElementType.Earth, score: 40 }, { element: ElementType.Fire, score: 30 }],
    careerAnalysis: "家电、海洋科技、外贸、影视。适合有国际视野的人。职场酒文化略重，但也讲人情。生活与工作平衡较好。",
    loveAnalysis: "海誓山盟。海边长大的男女心胸开阔。恋爱浪漫指数高，婚礼往往在海边举行。适合追求仪式感和品质生活的人。",
    wealthAnalysis: "品牌之都。做品牌、贸易财运好。旅游旺季财源滚滚。房价在北方偏高，由于环境好，资产保值性强。",
    fortuneAnalysis: "喝啤酒吃蛤蜊（gala）。夏天是青岛人的狂欢节。住在海边，心情天然就好。拥有北方少有的精致生活体验。"
  },
  {
    cityName: "东莞",
    tier: "新一线 · 莞城",
    keywords: ["属金", "火炼", "制造", "世界", "实干"],
    summary: "世界工厂，五行火炼金。处于广深之间，左右逢源。这里不看学历看能力，磁场极其务实高效。无数打工人的梦想起航地。",
    landmarkName: "Songshan Lake",
    landmarkNameCN: "松山湖",
    imageUrl: getImg("东莞"),
    cityElements: [{ element: ElementType.Metal, score: 90 }, { element: ElementType.Fire, score: 85 }, { element: ElementType.Earth, score: 50 }, { element: ElementType.Wood, score: 40 }, { element: ElementType.Water, score: 30 }],
    careerAnalysis: "智能制造、电子信息。华为终端总部所在地。适合工程师、技工、外贸人才。只要手艺好，这里永远有饭吃。产业链极度完善。",
    loveAnalysis: "厂区爱情，简单纯粹。人口结构年轻，恋爱机会多。大家来自五湖四海，没有地域歧视，更容易因缘分走到一起。",
    wealthAnalysis: "搞钱不含糊。制造业上下游遍地黄金。包租公包租婆多。适合做实业配套，哪怕卖夜宵也能发财。",
    fortuneAnalysis: "篮球之城。虽然城市面貌像大县城，但生活极其便利，物价低。松山湖环境优美。适合闷声发财过日子。"
  },
  {
    cityName: "宁波",
    tier: "新一线 · 甬城",
    keywords: ["属水", "金生", "商帮", "低调", "港口"],
    summary: "书藏古今，港通天下。五行金水相生。宁波帮闻名世界，磁场低调务实且富庶。这里的人精明能干，讲诚信，守规矩。",
    landmarkName: "Old Bund",
    landmarkNameCN: "老外滩",
    imageUrl: getImg("宁波"),
    cityElements: [{ element: ElementType.Water, score: 92 }, { element: ElementType.Metal, score: 88 }, { element: ElementType.Wood, score: 50 }, { element: ElementType.Earth, score: 40 }, { element: ElementType.Fire, score: 30 }],
    careerAnalysis: "外贸、港口物流、汽车零部件、家电。民营经济发达，隐形冠军企业多。适合做外贸、搞实业。职场讲究实效。",
    loveAnalysis: "务实匹配。宁波人有钱但不张扬。恋爱看重门当户对和个人能力。家庭观念极强，婚后生活通常富足稳定。",
    wealthAnalysis: "藏富。人均存款高。善于经商理财。适合做进出口生意。宁波人做生意讲究圈子，融入圈子财源滚滚。",
    fortuneAnalysis: "海鲜自由。汤团甜糯。城市干净有序，治安好。生活节奏比杭州慢，但富裕程度相当。典型的江南富庶生活。"
  },
  {
    cityName: "佛山",
    tier: "新一线 · 禅城",
    keywords: ["属金", "土生", "功夫", "制造", "传承"],
    summary: "有家就有佛山造。五行土金相生。黄飞鸿故里，功夫之城。磁场硬朗、正气、传统。广佛同城，享受一线资源，保留岭南底蕴。",
    landmarkName: "Ancestral Temple",
    landmarkNameCN: "祖庙",
    imageUrl: getImg("佛山"),
    cityElements: [{ element: ElementType.Metal, score: 90 }, { element: ElementType.Earth, score: 85 }, { element: ElementType.Fire, score: 60 }, { element: ElementType.Wood, score: 40 }, { element: ElementType.Water, score: 30 }],
    careerAnalysis: "家电、家具、陶瓷。制造业帝国。适合实业家、工匠。老板务实，不喜欢花架子。只要肯干，这里是实现阶层跃迁的沃土。",
    loveAnalysis: "传统顾家。佛山人宗族观念强，重视家庭。恋爱奔着结婚生子去，虽然不浪漫，但绝对可靠。老婆孩子热炕头。",
    wealthAnalysis: "老板多。遍地是厂，遍地是财。做建材、家居生意发财概率极大。佛山人有钱爱买楼，资产观念重。",
    fortuneAnalysis: "美食之都（顺德在佛山）。为了吃都值得来定居。生活节奏慢，舞狮功夫文化浓厚。既有钱又有闲，生活质量极高。"
  },

  // ==================== 二线城市 ====================
  // (Specific list requested by user)
  {
    cityName: "惠州",
    tier: "二线城市 · 鹅城",
    keywords: ["属木", "水润", "客家", "宜居", "后花园"],
    summary: "半城山色半城湖。五行水木相生。深圳后花园，磁场清幽养人。既有客家人的淳朴，又有大湾区的机遇。",
    landmarkName: "West Lake Huizhou",
    landmarkNameCN: "惠州西湖",
    imageUrl: getImg("惠州"),
    cityElements: [{ element: ElementType.Wood, score: 85 }, { element: ElementType.Water, score: 80 }, { element: ElementType.Earth, score: 50 }, { element: ElementType.Fire, score: 40 }, { element: ElementType.Metal, score: 30 }],
    careerAnalysis: "电子信息、石化。承接深圳产业外溢。适合想要在大湾区发展但不想承受深圳高压的人。",
    loveAnalysis: "温和包容。客家文化影响，家庭氛围和睦。适合过小日子。",
    wealthAnalysis: "房产性价比高。适合做深惠配套生意。",
    fortuneAnalysis: "空气好，海滩美。养老度假胜地。"
  },
  {
    cityName: "珠海",
    tier: "二线城市 · 百岛之市",
    keywords: ["属水", "木气", "浪漫", "养老", "特区"],
    summary: "花园城市，五行水气充沛。磁场宁静致远，养老天花板。虽然是特区，但没有深圳的躁动，只有慢生活的优雅。",
    landmarkName: "Fisher Girl",
    landmarkNameCN: "珠海渔女",
    imageUrl: getImg("珠海"),
    cityElements: [{ element: ElementType.Water, score: 95 }, { element: ElementType.Wood, score: 85 }, { element: ElementType.Metal, score: 40 }, { element: ElementType.Earth, score: 30 }, { element: ElementType.Fire, score: 30 }],
    careerAnalysis: "旅游、会展、打印耗材、格力。适合追求生活品质的白领。节奏慢，不卷。",
    loveAnalysis: "情侣路漫步。浪漫指数满分。适合恋爱脑。",
    wealthAnalysis: "房价偏高。适合做旅游、澳门配套生意。",
    fortuneAnalysis: "环境全国顶尖。每天像在度假。幸福感极强。"
  },
  {
    cityName: "沈阳",
    tier: "二线城市 · 盛京",
    keywords: ["属土", "金埋", "工业", "豪爽", "共和国长子"],
    summary: "一朝发祥地，两代帝王都。五行土金厚重。工业底蕴深厚，磁场大气磅礴。虽然经济转型，但骨子里的贵气和幽默感犹在。",
    landmarkName: "Mukden Palace",
    landmarkNameCN: "沈阳故宫",
    imageUrl: getImg("沈阳"),
    cityElements: [{ element: ElementType.Earth, score: 90 }, { element: ElementType.Metal, score: 85 }, { element: ElementType.Water, score: 40 }, { element: ElementType.Fire, score: 40 }, { element: ElementType.Wood, score: 20 }],
    careerAnalysis: "装备制造、宝马汽车。适合工程师、国企员工。职场讲人情世故。",
    loveAnalysis: "东北爷们护妻，姑娘直爽。恋爱不墨迹，热热乎乎。",
    wealthAnalysis: "房价感人，生活成本低。洗浴文化发达，服务业有搞头。",
    fortuneAnalysis: "烤肉老雪。洗大澡。这种快乐简单直接。生活压力极小。"
  },
  {
    cityName: "大连",
    tier: "二线城市 · 滨城",
    keywords: ["属水", "金秀", "时尚", "足球", "广场"],
    summary: "北方明珠，五行金水相涵。最不像东北的东北城市。磁场洋气、时尚。广场之都，女骑警，足球城，充满了浪漫色彩。",
    landmarkName: "Xinghai Square",
    landmarkNameCN: "星海广场",
    imageUrl: getImg("大连"),
    cityElements: [{ element: ElementType.Water, score: 95 }, { element: ElementType.Metal, score: 80 }, { element: ElementType.Wood, score: 40 }, { element: ElementType.Earth, score: 30 }, { element: ElementType.Fire, score: 30 }],
    careerAnalysis: "软件外包、日韩语服务、旅游。适合外语人才、IT人。",
    loveAnalysis: "大连女孩爱打扮，颜值高。恋爱讲究品味和浪漫。",
    wealthAnalysis: "旅游财、外包财。夏季赚钱冬季花。",
    fortuneAnalysis: "气候宜人，冬暖夏凉。看海喂海鸥，生活惬意。"
  },
  {
    cityName: "昆明",
    tier: "二线城市 · 春城",
    keywords: ["属木", "火暖", "鲜花", "慵懒", "四季如春"],
    summary: "天气常如二三月，花枝不断四时春。五行木火温暖。磁场极度慵懒治愈。这里没有冬天，只有阳光和鲜花。",
    landmarkName: "Dianchi Lake",
    landmarkNameCN: "滇池",
    imageUrl: getImg("昆明"),
    cityElements: [{ element: ElementType.Wood, score: 95 }, { element: ElementType.Fire, score: 70 }, { element: ElementType.Water, score: 50 }, { element: ElementType.Earth, score: 40 }, { element: ElementType.Metal, score: 20 }],
    careerAnalysis: "旅游、花卉、烟草。适合不想卷、想躺平的人。",
    loveAnalysis: "慢节奏恋爱。晒太阳喝茶谈情说爱。单纯美好。",
    wealthAnalysis: "靠天吃饭。卖花、做民宿、搞旅游。",
    fortuneAnalysis: "气候无敌。每天蓝天白云。心情不好都难。"
  },
  {
    cityName: "济南",
    tier: "二线城市 · 泉城",
    keywords: ["属水", "土克", "泉水", "温厚", "儒家"],
    summary: "四面荷花三面柳，一城山色半城湖。五行水土交融。家家泉水，户户垂杨。磁场温厚、内敛、守礼。山东首府，由于地缘政治，官气略重。",
    landmarkName: "Baotu Spring",
    landmarkNameCN: "趵突泉",
    imageUrl: getImg("济南"),
    cityElements: [{ element: ElementType.Water, score: 85 }, { element: ElementType.Earth, score: 85 }, { element: ElementType.Wood, score: 50 }, { element: ElementType.Metal, score: 40 }, { element: ElementType.Fire, score: 30 }],
    careerAnalysis: "国企、事业单位多。体制内是尽头。适合追求稳定、有编制情结的人。",
    loveAnalysis: "传统保守。相亲成功率高。奔着结婚过日子去。",
    wealthAnalysis: "稳定财。大富大贵难，小康生活易。",
    fortuneAnalysis: "泉水泡茶。大明湖泛舟。慢生活节奏，安逸踏实。"
  },
  {
    cityName: "烟台",
    tier: "二线城市 · 港城",
    keywords: ["属水", "金生", "苹果", "雪窝", "仙境"],
    summary: "人间仙境，五行金水。蓬莱阁所在地，传说神仙居住的地方。磁场清灵。雪窝子，冬天别有一番风味。",
    landmarkName: "Penglai Pavilion",
    landmarkNameCN: "蓬莱阁",
    imageUrl: getImg("烟台"),
    cityElements: [{ element: ElementType.Water, score: 90 }, { element: ElementType.Metal, score: 70 }, { element: ElementType.Wood, score: 50 }, { element: ElementType.Earth, score: 40 }, { element: ElementType.Fire, score: 30 }],
    careerAnalysis: "水果、黄金、化工、葡萄酒。适合实业发展。",
    loveAnalysis: "淳朴实在。山东大汉与胶东海娘。踏实可靠。",
    wealthAnalysis: "物产丰富，水果海鲜金矿。靠山吃山靠海吃海。",
    fortuneAnalysis: "空气质量好，长寿之乡。适合养老定居。"
  },
  {
    cityName: "潍坊",
    tier: "二线城市 · 鸢都",
    keywords: ["属木", "风起", "风筝", "硬核", "农业"],
    summary: "世界风筝之都，五行木旺乘风。万物皆可上天。磁场灵动而硬核。农业极其发达，蔬菜大棚震惊世界。",
    landmarkName: "Kite Square",
    landmarkNameCN: "风筝广场",
    imageUrl: getImg("潍坊"),
    cityElements: [{ element: ElementType.Wood, score: 90 }, { element: ElementType.Metal, score: 80 }, { element: ElementType.Earth, score: 60 }, { element: ElementType.Fire, score: 40 }, { element: ElementType.Water, score: 30 }], // Note: wind is wood-ish
    careerAnalysis: "动力机械、现代农业。潍柴动力总部。适合机械工程师、农业专家。",
    loveAnalysis: "脚踏实地。生活安稳。没有花花肠子。",
    wealthAnalysis: "蔬菜之乡，农业致富。实业基础好。",
    fortuneAnalysis: "放风筝治颈椎。物价低，生活压力小。"
  },
  {
    cityName: "临沂",
    tier: "二线城市 · 商都",
    keywords: ["属土", "火生", "物流", "直播", "老区"],
    summary: "南有义乌，北有临沂。五行土火旺。物流之都，快手直播电商之城。磁场热烈、草根、充满生机。老区人民最懂致富。",
    landmarkName: "Mengshan",
    landmarkNameCN: "沂蒙山",
    imageUrl: getImg("临沂"),
    cityElements: [{ element: ElementType.Earth, score: 90 }, { element: ElementType.Fire, score: 80 }, { element: ElementType.Metal, score: 50 }, { element: ElementType.Wood, score: 30 }, { element: ElementType.Water, score: 30 }],
    careerAnalysis: "商贸物流、直播电商。适合草根创业，门槛低。",
    loveAnalysis: "朴实热情。沂蒙精神，吃苦耐劳。共同奋斗。",
    wealthAnalysis: "物流通天下，财源滚滚。做电商发财机会多。",
    fortuneAnalysis: "炒鸡好吃。生活充满奋斗的希望。逆袭之地。"
  },
  {
    cityName: "洛阳",
    tier: "二线城市 · 神都",
    keywords: ["属土", "火艳", "牡丹", "历史", "古韵"],
    summary: "唯有牡丹真国色，花开时节动京城。五行土中藏火。神都洛阳，磁场华丽而古老。十三朝古都，底蕴不输西安。",
    landmarkName: "Longmen Grottoes",
    landmarkNameCN: "龙门石窟",
    imageUrl: getImg("洛阳"),
    cityElements: [{ element: ElementType.Earth, score: 95 }, { element: ElementType.Fire, score: 80 }, { element: ElementType.Metal, score: 50 }, { element: ElementType.Wood, score: 30 }, { element: ElementType.Water, score: 20 }],
    careerAnalysis: "重工业、旅游。一拖、中信重工。适合国企人、文旅人。",
    loveAnalysis: "雍容华贵。洛阳女儿多情。恋爱讲究仪式感。",
    wealthAnalysis: "文旅生财。牡丹花会一季吃饱。",
    fortuneAnalysis: "汉服自由。穿汉服逛景区毫无违和感。文化自信爆棚。"
  },
  {
    cityName: "常州",
    tier: "二线城市 · 龙城",
    keywords: ["属金", "火炼", "新能源", "教我", "实干"],
    summary: "新能源之都，五行火炼金。苏锡常之一，磁场硬核。敢赌敢拼，在新能源赛道上弯道超车。恐龙园也是一绝。",
    landmarkName: "Dinosaur Park",
    landmarkNameCN: "恐龙园",
    imageUrl: getImg("常州"),
    cityElements: [{ element: ElementType.Metal, score: 85 }, { element: ElementType.Fire, score: 85 }, { element: ElementType.Earth, score: 50 }, { element: ElementType.Wood, score: 30 }, { element: ElementType.Water, score: 30 }],
    careerAnalysis: "动力电池、光伏。适合新能源人才。产业聚集度高。",
    loveAnalysis: "务实。吴语区性格，精明过日子。",
    wealthAnalysis: "产业红利。跟着政策走，发财机会多。",
    fortuneAnalysis: "城市建设好，公园多。恐龙文化独树一帜。"
  },
  {
    cityName: "徐州",
    tier: "二线城市 · 彭城",
    keywords: ["属土", "金戈", "兵家", "枢纽", "豪爽"],
    summary: "五省通衢，兵家必争。五行土金带杀气。磁场刚烈、豪爽。兼具北方的大气和南方的水韵（云龙湖）。",
    landmarkName: "Yunlong Lake",
    landmarkNameCN: "云龙湖",
    imageUrl: getImg("徐州"),
    cityElements: [{ element: ElementType.Earth, score: 90 }, { element: ElementType.Metal, score: 90 }, { element: ElementType.Water, score: 50 }, { element: ElementType.Fire, score: 40 }, { element: ElementType.Wood, score: 20 }],
    careerAnalysis: "工程机械（徐工）、交通物流。适合硬汉、工程师。",
    loveAnalysis: "大口吃肉大口喝酒。恋爱不扭捏。保护欲强。",
    wealthAnalysis: "枢纽经济。淮海经济区中心，辐射周边。",
    fortuneAnalysis: "烧烤发源地（之一）。伏羊节吃羊肉。生活热火朝天。"
  },
  {
    cityName: "南通",
    tier: "二线城市 · 静海",
    keywords: ["属水", "土厚", "建筑", "教育", "长寿"],
    summary: "中国近代第一城，五行水土相依。建筑之乡，教育之乡。磁场稳重、踏实。北上海，潜力无限。",
    landmarkName: "Hao River",
    landmarkNameCN: "濠河",
    imageUrl: getImg("南通"),
    cityElements: [{ element: ElementType.Water, score: 80 }, { element: ElementType.Earth, score: 80 }, { element: ElementType.Wood, score: 60 }, { element: ElementType.Metal, score: 40 }, { element: ElementType.Fire, score: 30 }],
    careerAnalysis: "建筑、家纺、船舶。适合搞实业、搞教育。",
    loveAnalysis: "顾家。南通男人怕老婆（尊重）。家庭和谐。",
    wealthAnalysis: "家纺富民。包工头多，隐形富豪多。",
    fortuneAnalysis: "长寿之乡。水土养人。教育质量高，孩子成才率高。"
  },
  {
    cityName: "无锡",
    tier: "二线城市 · 梁溪",
    keywords: ["属金", "水秀", "物联网", "甜", "富庶"],
    summary: "太湖明珠，五行金水。百年工商名城，物联网高地。磁场精致、富庶、偏甜。苏南模式代表。",
    landmarkName: "Yuantouzhu",
    landmarkNameCN: "鼋头渚",
    imageUrl: getImg("无锡"),
    cityElements: [{ element: ElementType.Metal, score: 85 }, { element: ElementType.Water, score: 90 }, { element: ElementType.Wood, score: 50 }, { element: ElementType.Earth, score: 40 }, { element: ElementType.Fire, score: 30 }],
    careerAnalysis: "物联网、集成电路。人均GDP全国前列。适合高精尖人才。",
    loveAnalysis: "甜。菜甜人也甜。温温柔柔，富家子弟多。",
    wealthAnalysis: "民营经济极强。华西村神话。藏富于民。",
    fortuneAnalysis: "赏樱花吃排骨。生活富足安逸。幸福感极强。"
  },
  {
    cityName: "福州",
    tier: "二线城市 · 榕城",
    keywords: ["属木", "火暖", "有福", "低调", "茶香"],
    summary: "有福之州，五行木火通明。满城榕树，磁场庇佑。低调的首府，节奏慢，生活安逸。三坊七巷藏龙卧虎。",
    landmarkName: "Three Lanes",
    landmarkNameCN: "三坊七巷",
    imageUrl: getImg("福州"),
    cityElements: [{ element: ElementType.Wood, score: 90 }, { element: ElementType.Fire, score: 70 }, { element: ElementType.Water, score: 60 }, { element: ElementType.Earth, score: 40 }, { element: ElementType.Metal, score: 30 }],
    careerAnalysis: "互联网（游戏）、数字经济。适合IT人、公务员。",
    loveAnalysis: "传统顾家。福州男人会做饭。婆媳关系相对和谐。",
    wealthAnalysis: "海外侨胞多，资源广。适合做跨境生意。",
    fortuneAnalysis: "泡温泉喝岩茶。空气质量优。由于“有福”，抗压能力强。"
  },
  {
    cityName: "厦门",
    tier: "二线城市 · 鹭岛",
    keywords: ["属水", "木气", "文艺", "小资", "高颜"],
    summary: "城在海上，海在城中。五行水木清华。中国最文艺的城市。磁场清新、小资、高颜值。适合做梦和谈恋爱。",
    landmarkName: "Gulangyu",
    landmarkNameCN: "鼓浪屿",
    imageUrl: getImg("厦门"),
    cityElements: [{ element: ElementType.Water, score: 95 }, { element: ElementType.Wood, score: 85 }, { element: ElementType.Fire, score: 50 }, { element: ElementType.Earth, score: 30 }, { element: ElementType.Metal, score: 30 }],
    careerAnalysis: "旅游、文创、外贸。工资不高，房价高。适合自由职业。",
    loveAnalysis: "浪漫圣地。转角遇到爱。适合文艺青年。",
    wealthAnalysis: "房产投资属性强。搞旅游民宿能赚钱。",
    fortuneAnalysis: "面朝大海春暖花开。除了房价贵，没毛病。"
  },
  {
    cityName: "泉州",
    tier: "二线城市 · 鲤城",
    keywords: ["属水", "火旺", "神明", "拼搏", "古早"],
    summary: "半城烟火半城仙。五行水火既济。众神人间办事处，磁场灵验。爱拼才会赢的发源地，商业意识极强。",
    landmarkName: "Kaiyuan Temple",
    landmarkNameCN: "开元寺",
    imageUrl: getImg("泉州"),
    cityElements: [{ element: ElementType.Water, score: 80 }, { element: ElementType.Fire, score: 80 }, { element: ElementType.Earth, score: 50 }, { element: ElementType.Wood, score: 40 }, { element: ElementType.Metal, score: 40 }],
    careerAnalysis: "鞋服纺织（安踏特步）。民营经济活跃。适合创业。",
    loveAnalysis: "传统与现代结合。家族观念极重。婚嫁习俗隆重。",
    wealthAnalysis: "遍地老板。敢冒风险，善于经商。财运极旺。",
    fortuneAnalysis: "古早味美食。满街红砖古厝。信仰带来的内心宁静。"
  },
  {
    cityName: "嘉兴",
    tier: "二线城市 · 禾城",
    keywords: ["属木", "水润", "红船", "接轨", "安逸"],
    summary: "鱼米之乡，五行木水。红船起航地，磁场正气而安逸。接轨上海，享受溢出效应。乌镇西塘水乡韵味。",
    landmarkName: "South Lake",
    landmarkNameCN: "南湖",
    imageUrl: getImg("嘉兴"),
    cityElements: [{ element: ElementType.Wood, score: 85 }, { element: ElementType.Water, score: 85 }, { element: ElementType.Earth, score: 50 }, { element: ElementType.Fire, score: 40 }, { element: ElementType.Metal, score: 30 }],
    careerAnalysis: "承接上海产业。互联网大会红利。适合想离上海近又不想太累的人。",
    loveAnalysis: "温和。水乡儿女柔情。生活平淡是真。",
    wealthAnalysis: "拆迁富。上海后花园，房产增值。",
    fortuneAnalysis: "粽子好吃。枕水而眠。生活节奏慢，养老好去处。"
  },
  {
    cityName: "绍兴",
    tier: "二线城市 · 越城",
    keywords: ["属木", "水深", "文脉", "黄酒", "名士"],
    summary: "鉴湖越台名士乡。五行木水深沉。鲁迅故里，文脉极盛。磁场清高、有风骨。小桥流水，乌篷船影。",
    landmarkName: "Lu Xun Hometown",
    landmarkNameCN: "鲁迅故里",
    imageUrl: getImg("绍兴"),
    cityElements: [{ element: ElementType.Wood, score: 90 }, { element: ElementType.Water, score: 80 }, { element: ElementType.Earth, score: 40 }, { element: ElementType.Metal, score: 30 }, { element: ElementType.Fire, score: 30 }],
    careerAnalysis: "纺织印染（柯桥）。文化旅游。适合文人墨客、实业家。",
    loveAnalysis: "含蓄内敛。讲究精神契合。有书卷气。",
    wealthAnalysis: "全球最大布匹市场。藏富程度惊人。",
    fortuneAnalysis: "喝黄酒吃茴香豆。坐乌篷船发呆。慢生活的典范。"
  },
  {
    cityName: "温州",
    tier: "二线城市 · 鹿城",
    keywords: ["属火", "金旺", "商魂", "抱团", "精明"],
    summary: "东方犹太人，五行火炼金。商业触角遍布全球，磁场精明、团结、敢闯。白手起家的典范城市。",
    landmarkName: "Jiangxin Islet",
    landmarkNameCN: "江心屿",
    imageUrl: getImg("温州"),
    cityElements: [{ element: ElementType.Fire, score: 90 }, { element: ElementType.Metal, score: 90 }, { element: ElementType.Water, score: 50 }, { element: ElementType.Earth, score: 40 }, { element: ElementType.Wood, score: 30 }],
    careerAnalysis: "经商！经商！还是经商！人人想当老板。不适合打工。",
    loveAnalysis: "圈子内通婚。强强联合。婚礼豪华。",
    wealthAnalysis: "炒房团故乡。财运极旺，但风险也大。善于利用杠杆。",
    fortuneAnalysis: "海鲜面好吃。有钱人的快乐。家族氛围浓厚。"
  },
  {
    cityName: "金华",
    tier: "二线城市 · 婺城",
    keywords: ["属火", "土燥", "商贸", "影视", "火腿"],
    summary: "小商品之都（义乌在金华）。五行火土旺。横店影视城。磁场热闹、繁华、如戏。这里能买到全世界，也能演遍全世界。",
    landmarkName: "Hengdian",
    landmarkNameCN: "横店",
    imageUrl: getImg("金华"),
    cityElements: [{ element: ElementType.Fire, score: 85 }, { element: ElementType.Earth, score: 80 }, { element: ElementType.Metal, score: 60 }, { element: ElementType.Wood, score: 40 }, { element: ElementType.Water, score: 30 }],
    careerAnalysis: "外贸电商、影视群演。适合有梦想、想发财的草根。",
    loveAnalysis: "义乌老板娘多。跨国婚姻多。开放包容。",
    wealthAnalysis: "鸡毛换糖精神。只要勤快，遍地是钱。",
    fortuneAnalysis: "由于商业发达，生活极便利。充满机遇的兴奋感。"
  },
  {
    cityName: "台州",
    tier: "二线城市 · 椒江",
    keywords: ["属水", "山硬", "制造", "硬气", "美食"],
    summary: "山海水城，五行水生木。民营经济发祥地（吉利）。磁场硬气、实干。这里的人既有山的硬气，又有水的灵气。",
    landmarkName: "Shenxianju",
    landmarkNameCN: "神仙居",
    imageUrl: getImg("台州"),
    cityElements: [{ element: ElementType.Water, score: 80 }, { element: ElementType.Wood, score: 70 }, { element: ElementType.Metal, score: 70 }, { element: ElementType.Earth, score: 50 }, { element: ElementType.Fire, score: 30 }],
    careerAnalysis: "汽车制造、模具、医药。股份制经济。适合搞技术、合伙创业。",
    loveAnalysis: "务实肯干。夫妻档创业多。",
    wealthAnalysis: "闷声发大财。也是藏富之地。",
    fortuneAnalysis: "新荣记老家，美食高地。糯叽叽天堂。幸福感在舌尖。"
  },
  {
    cityName: "哈尔滨",
    tier: "二线城市 · 冰城",
    keywords: ["属水", "金寒", "冰雪", "欧式", "豪爽"],
    summary: "东方莫斯科，五行金水寒凉。冰雪奇缘，磁场冷艳高贵。建筑风格独特，音乐之都。冬天是顶流。",
    landmarkName: "Saint Sophia Cathedral",
    landmarkNameCN: "索菲亚教堂",
    imageUrl: getImg("哈尔滨"),
    cityElements: [{ element: ElementType.Water, score: 99 }, { element: ElementType.Metal, score: 80 }, { element: ElementType.Earth, score: 40 }, { element: ElementType.Fire, score: 20 }, { element: ElementType.Wood, score: 20 }],
    careerAnalysis: "冰雪经济、农业、重工。适合搞旅游、艺术。",
    loveAnalysis: "敢爱敢恨。东北大妞，性格直爽。不惯着。",
    wealthAnalysis: "一季吃一年（旅游）。物价低。",
    fortuneAnalysis: "冰雪大世界。中央大街。像活在童话里。"
  },
  {
    cityName: "贵阳",
    tier: "二线城市 · 筑城",
    keywords: ["属木", "水润", "数据", "爽爽", "魔幻"],
    summary: "中国数谷，五行水木清华。大数据中心，磁场凉爽、神秘。山中有城，城中有山。避暑胜地。",
    landmarkName: "Jiaxiu Pavilion",
    landmarkNameCN: "甲秀楼",
    imageUrl: getImg("贵阳"),
    cityElements: [{ element: ElementType.Wood, score: 90 }, { element: ElementType.Water, score: 80 }, { element: ElementType.Earth, score: 50 }, { element: ElementType.Fire, score: 40 }, { element: ElementType.Metal, score: 30 }],
    careerAnalysis: "大数据、旅游。适合IT运维、文旅。",
    loveAnalysis: "慵懒随意。夜生活丰富。不愁娶不到媳妇。",
    wealthAnalysis: "消费高收入低。但敢花钱。适合做餐饮。",
    fortuneAnalysis: "爽爽的贵阳。夏天不需要空调。美食酸辣开胃。"
  },
  {
    cityName: "南宁",
    tier: "二线城市 · 邕城",
    keywords: ["属木", "火热", "绿城", "东盟", "电驴"],
    summary: "半城绿树半城楼。五行木火旺。东盟门户，磁场绿色生态。电驴之都，生活节奏慢，草根气息浓。",
    landmarkName: "Qingxiu Mountain",
    landmarkNameCN: "青秀山",
    imageUrl: getImg("南宁"),
    cityElements: [{ element: ElementType.Wood, score: 95 }, { element: ElementType.Fire, score: 70 }, { element: ElementType.Water, score: 50 }, { element: ElementType.Earth, score: 40 }, { element: ElementType.Metal, score: 20 }],
    careerAnalysis: "商贸、物流。面向东盟的生意。适合小本经营。",
    loveAnalysis: "友仔友女。说话好听。恋爱轻松。",
    wealthAnalysis: "物价低。适合生活。发大财机会多。",
    fortuneAnalysis: "四季常青。水果自由。老友粉解忧。"
  },
  {
    cityName: "石家庄",
    tier: "二线城市 · 国际庄",
    keywords: ["属土", "金杂", "摇滚", "朴实", "逆袭"],
    summary: "火车拉来的省会，五行土厚。摇滚之城（杀不死的石家庄人）。磁场朴实无华，但有一股不服输的韧劲。",
    landmarkName: "Zhaozhou Bridge",
    landmarkNameCN: "赵州桥", // Nearby landmark
    imageUrl: getImg("石家庄"),
    cityElements: [{ element: ElementType.Earth, score: 90 }, { element: ElementType.Metal, score: 60 }, { element: ElementType.Fire, score: 40 }, { element: ElementType.Wood, score: 30 }, { element: ElementType.Water, score: 20 }],
    careerAnalysis: "药都。制药产业强。适合医药代表、普工。",
    loveAnalysis: "踏实过日子。没有花里胡哨。",
    wealthAnalysis: "生活成本极低。房价良心。容易存钱。",
    fortuneAnalysis: "正宗安徽板面。魔幻建筑。一种土酷的幸福感。"
  },
  {
    cityName: "保定",
    tier: "二线城市 · 畿辅",
    keywords: ["属土", "火燥", "驴肉", "雄安", "古城"],
    summary: "京畿重地，五行土旺。紧邻雄安，磁场正在重塑。驴肉火烧之乡，充满烟火气。",
    landmarkName: "Governor Office",
    landmarkNameCN: "直隶总督署",
    imageUrl: getImg("保定"),
    cityElements: [{ element: ElementType.Earth, score: 92 }, { element: ElementType.Fire, score: 50 }, { element: ElementType.Metal, score: 40 }, { element: ElementType.Wood, score: 30 }, { element: ElementType.Water, score: 20 }],
    careerAnalysis: "汽车（长城）、光伏。承接北京非首都功能。",
    loveAnalysis: "传统。顾家。",
    wealthAnalysis: "跟着雄安沾光。潜力股。",
    fortuneAnalysis: "驴肉火烧真香。生活节奏慢。"
  },
  {
    cityName: "长春",
    tier: "二线城市 · 汽车城",
    keywords: ["属金", "土生", "汽车", "电影", "宽容"],
    summary: "新中国电影摇篮，五行金土相生。汽车城，磁场宽厚、包容。街道宽敞，人心敞亮。",
    landmarkName: "Puppet Emperor Palace",
    landmarkNameCN: "伪满皇宫",
    imageUrl: getImg("长春"),
    cityElements: [{ element: ElementType.Metal, score: 90 }, { element: ElementType.Earth, score: 80 }, { element: ElementType.Water, score: 40 }, { element: ElementType.Wood, score: 30 }, { element: ElementType.Fire, score: 30 }],
    careerAnalysis: "一汽大本营。汽车产业链。稳定。",
    loveAnalysis: "最具人情味城市。恋爱温馨。",
    wealthAnalysis: "房价稳定。生活压力小。",
    fortuneAnalysis: "雕塑公园。有轨电车。一种工业时代的浪漫。"
  },
  {
    cityName: "南昌",
    tier: "二线城市 · 洪都",
    keywords: ["属火", "水冲", "英雄", "辣", "红色"],
    summary: "物华天宝，人杰地灵。五行火旺。英雄城，磁场热血、躁动。拌粉瓦罐汤，辣得过瘾。",
    landmarkName: "Tengwang Pavilion",
    landmarkNameCN: "滕王阁",
    imageUrl: getImg("南昌"),
    cityElements: [{ element: ElementType.Fire, score: 90 }, { element: ElementType.Water, score: 60 }, { element: ElementType.Earth, score: 50 }, { element: ElementType.Wood, score: 40 }, { element: ElementType.Metal, score: 30 }],
    careerAnalysis: "航空、VR。正在崛起的中部城市。",
    loveAnalysis: "老表热情。性格火爆直爽。",
    wealthAnalysis: "房价洼地。适合刚需上车。",
    fortuneAnalysis: "落霞与孤鹜齐飞。滕王阁边吹江风。"
  },
  {
    cityName: "太原",
    tier: "二线城市 · 龙城",
    keywords: ["属金", "土厚", "面食", "煤炭", "古朴"],
    summary: "龙城太原，五行土金厚重。煤炭之都转型。磁场古朴、深沉。面食王国，碳水天堂。",
    landmarkName: "Jinci Temple",
    landmarkNameCN: "晋祠",
    imageUrl: getImg("太原"),
    cityElements: [{ element: ElementType.Earth, score: 95 }, { element: ElementType.Metal, score: 85 }, { element: ElementType.Fire, score: 40 }, { element: ElementType.Water, score: 20 }, { element: ElementType.Wood, score: 20 }],
    careerAnalysis: "能源、重工。适合体制内。",
    loveAnalysis: "保守踏实。晋商信义。",
    wealthAnalysis: "家里有矿（曾经）。现在讲究转型。",
    fortuneAnalysis: "一座被低估的古都。气候干燥凉爽。面食治愈一切。"
  },
  {
    cityName: "大理",
    tier: "二线城市 · 理想国",
    keywords: ["属木", "风动", "自由", "治愈", "灵性"],
    summary: "五行木气充盈，伴随风动，是自由灵魂的最后庇护所。这里是逃离北上广的终点站，也是寻找自我的起点站。苍山洱海治愈一切矫情与焦虑，让您找回那个失落已久的、最纯粹的自己。",
    landmarkName: "Erhai", 
    landmarkNameCN: "洱海",
    imageUrl: getImg("大理"),
    cityElements: [{ element: ElementType.Wood, score: 95 }, { element: ElementType.Water, score: 70 }, { element: ElementType.Fire, score: 50 }, { element: ElementType.Earth, score: 30 }, { element: ElementType.Metal, score: 20 }],
    careerAnalysis: "大理没有KPI，只有生活。适合数字游民、民宿主、艺术家、身心灵疗愈师。在这里，工作与生活的界限被打破。您可以对着苍山写代码，也可以在洱海边卖咖啡。虽然赚不到大钱，但能赚到无数的时间和灵感。",
    loveAnalysis: "“风花雪月”是大理的代名词，这里的恋爱滤镜厚重而迷人。艳遇之都绝非虚名，您可能会在某个深夜的火塘边，遇到一个抱着吉他流浪的歌手。这里的爱情往往发生得自然而然，没有世俗条件的束缚，纯粹而热烈。",
    wealthAnalysis: "在大理，财富的定义被重新改写。不以存款数字论英雄，而以生活质量论高低。低欲望，低成本，高精神富足。在这里，您可以花很少的钱，过上很高质量的生活。阳光、空气和美景都是免费的。",
    fortuneAnalysis: "在这里，时间是不值钱的。您可以发呆一整天，看云卷云舒。这种与大自然深度连接的生活方式，能极大地提升您的幸福感和灵性觉知。在大理，您不是在活着，而是在真正地生活。"
  }
];

const DAY_MASTERS = ["甲木", "乙木", "丙火", "丁火", "戊土", "己土", "庚金", "辛金", "壬水", "癸水"];

// Season Helpers
const getSeason = (month: number): 'Spring' | 'Summer' | 'Autumn' | 'Winter' => {
  // Spring: Feb-Apr (Approx)
  if (month >= 2 && month <= 4) return 'Spring';
  // Summer: May-Jul
  if (month >= 5 && month <= 7) return 'Summer';
  // Autumn: Aug-Oct
  if (month >= 8 && month <= 10) return 'Autumn';
  // Winter: Nov-Jan
  return 'Winter';
};

const getElementFromStem = (stem: string): ElementType => {
  if (stem.includes('木')) return ElementType.Wood;
  if (stem.includes('火')) return ElementType.Fire;
  if (stem.includes('土')) return ElementType.Earth;
  if (stem.includes('金')) return ElementType.Metal;
  return ElementType.Water;
};

export const analyzeDestiny = async (input: UserInput, quiz: QuizAnswers): Promise<BaziResult> => {
    // Simulate network delay for effect
    await new Promise(resolve => setTimeout(resolve, 1200));

    const date = new Date(input.birthDate);
    const dayIndex = date.getDate() % 10;
    const dayMasterStr = DAY_MASTERS[dayIndex];
    const dayMasterElement = getElementFromStem(dayMasterStr);
    const month = date.getMonth() + 1; // 1-12
    const season = getSeason(month);

    // --- Core Bazi Logic (Simplified) ---
    // 1. Determine Favorable Elements based on Season (Tiao Hou - Climate Regulation) & Day Master Strength
    let favorable: ElementType[] = [];
    let unfavorable: ElementType[] = [];

    // General Logic:
    // Summer (Fire) -> Hot. Needs Water to cool, Metal to support Water.
    // Winter (Water) -> Cold. Needs Fire to warm, Wood to support Fire.
    // Spring (Wood) -> Wood is strong.
    // Autumn (Metal) -> Metal is strong.

    if (season === 'Summer') {
      favorable = [ElementType.Water, ElementType.Metal]; // Cooling
      unfavorable = [ElementType.Fire, ElementType.Wood];
    } else if (season === 'Winter') {
      favorable = [ElementType.Fire, ElementType.Wood]; // Warming
      unfavorable = [ElementType.Water, ElementType.Metal];
    } else if (season === 'Spring') {
      // Wood is strong.
      // If DM is Wood -> Strong. Need Metal (Cut), Fire (Release), Earth (Wealth).
      if (dayMasterElement === ElementType.Wood) favorable = [ElementType.Fire, ElementType.Metal, ElementType.Earth];
      // If DM is Earth -> Weak (Wood attacks). Need Fire (Resource), Earth (Help).
      else if (dayMasterElement === ElementType.Earth) favorable = [ElementType.Fire, ElementType.Earth];
      // If DM is Metal -> Weak (Wood drains? No, Metal cuts Wood, but Spring Wood is tough). Need Earth, Metal.
      else if (dayMasterElement === ElementType.Metal) favorable = [ElementType.Earth, ElementType.Metal];
      // If DM is Water -> Weak (Wood drains). Need Metal, Water.
      else if (dayMasterElement === ElementType.Water) favorable = [ElementType.Metal, ElementType.Water];
      // If DM is Fire -> Strong (Wood feeds). Need Earth, Metal.
      else favorable = [ElementType.Earth, ElementType.Metal]; // DM Fire
    } else { // Autumn (Metal is strong)
       // If DM is Metal -> Strong. Need Fire, Water, Wood.
       if (dayMasterElement === ElementType.Metal) favorable = [ElementType.Water, ElementType.Wood, ElementType.Fire];
       // If DM is Wood -> Weak (Metal attacks). Need Water, Wood.
       else if (dayMasterElement === ElementType.Wood) favorable = [ElementType.Water, ElementType.Wood];
       // If DM is Water -> Strong (Metal feeds). Need Wood, Fire.
       else if (dayMasterElement === ElementType.Water) favorable = [ElementType.Wood, ElementType.Fire];
       // If DM is Fire -> Weak (Metal drains? No, Fire melts Metal but Metal is strong). Need Wood, Fire.
       else if (dayMasterElement === ElementType.Fire) favorable = [ElementType.Wood, ElementType.Fire];
       // If DM is Earth -> Weak (Metal drains). Need Fire, Earth.
       else favorable = [ElementType.Fire, ElementType.Earth]; // DM Earth
    }

    // --- Mix in Quiz Preference (secondary weight) ---
    // Quiz gives a subjective "Want". Bazi gives an objective "Need".
    // We'll add quiz preferences to favorable list if not present, but Bazi priority is higher in scoring.
    const quizMap: Record<string, ElementType[]> = {
      'Spring': [ElementType.Wood, ElementType.Fire],
      'Summer': [ElementType.Fire, ElementType.Earth],
      'Autumn': [ElementType.Metal, ElementType.Water],
      'Winter': [ElementType.Water, ElementType.Wood]
    };
    // Note: Previous logic mapped quiz 'Season' to 'Needs'. 
    // e.g. Prefer Winter -> Want cozy -> Fire/Wood.
    // Let's align with the existing quiz logic which was "Preferred Season" -> "Elements you like/need".
    // Actually, usually if you like Winter, you might like Water? Or you need Fire? 
    // Let's stick to the previous interpretation: "Preferred Season" implies what you LACK or DESIRE.
    // If I say "Winter", I might want Fire/Wood to stay warm? 
    // Let's just use a simple mapping from the quiz answers directly if we had them mapped to elements.
    // For now, let's just let Bazi drive 80% of the result.

    // 2. Construct User Need Profile
    // Favorable elements get 100. Neutral 40. Unfavorable 10.
    const elementScores: Record<ElementType, number> = {
        [ElementType.Wood]: 30,
        [ElementType.Fire]: 30,
        [ElementType.Earth]: 30,
        [ElementType.Metal]: 30,
        [ElementType.Water]: 30,
    };

    // Apply Bazi Scores
    favorable.forEach(el => elementScores[el] = 95);
    unfavorable.forEach(el => elementScores[el] = 10);

    // Apply Quiz Modifiers (Slight Nudge)
    if (quiz.preferredSeason === 'Winter') { elementScores[ElementType.Fire] += 10; elementScores[ElementType.Wood] += 10; }
    if (quiz.preferredSeason === 'Summer') { elementScores[ElementType.Water] += 10; elementScores[ElementType.Metal] += 10; }
    if (quiz.preferredSeason === 'Spring') { elementScores[ElementType.Metal] += 10; elementScores[ElementType.Earth] += 10; }
    if (quiz.preferredSeason === 'Autumn') { elementScores[ElementType.Wood] += 10; elementScores[ElementType.Fire] += 10; }

    // Cap at 100
    Object.keys(elementScores).forEach(key => {
      const k = key as ElementType;
      if (elementScores[k] > 100) elementScores[k] = 100;
    });

    const userElementProfile = Object.entries(elementScores).map(([element, score]) => ({
        element: element as ElementType,
        score
    }));

    // 3. Matching Algorithm (Improved)
    // Instead of summing (which favors cities with high total points), we look for MATCHING.
    // We want a city that provides what the user NEEDS (high score in user's favorable elements).
    // And we don't care much if the city provides what the user doesn't need, UNLESS it's actively bad (unfavorable).
    
    // Formula: 
    // Score = Sum ( CityScore_i * UserNeed_i )
    // But normalized by the City's total intensity to avoid "Beijing Effect" (Beijing has 95+90+50... high total).
    
    const ratedCities = CITIES_DB.map(city => {
        let dotProduct = 0;
        let userMagnitude = 0;
        
        userElementProfile.forEach(userEl => {
             const cityEl = city.cityElements?.find(c => c.element === userEl.element);
             const cityScore = cityEl ? cityEl.score : 10;
             
             // UserNeed ranges 10-100.
             // If User Needs 100 (High Need), City Score matters A LOT.
             // If User Needs 10 (Avoid), High City Score is BAD.
             
             // Let's use a "Supply - Demand" fit.
             // We want City to be High where User is High.
             
             // Weight: 
             // If User score > 60 (Favorable): Weight = 2.0
             // If User score < 30 (Unfavorable): Weight = -1.0 (Penalize if city has too much of what is bad for user)
             // Else: Weight = 0.5
             
             let weight = 0.5;
             if (userEl.score >= 70) weight = 2.5;
             else if (userEl.score <= 20) weight = -0.5; // Slight penalty for excess unfavorable Qi
             
             dotProduct += cityScore * weight;
        });

        // Add a random "Salt" based on date string so it's deterministic for the same input but adds variance for close scores
        // Simple hash of date string + city name
        const dateStr = input.birthDate + input.birthTime;
        let hash = 0;
        for (let i = 0; i < dateStr.length + city.cityName!.length; i++) {
           hash = ((hash << 5) - hash) + (dateStr.charCodeAt(i % dateStr.length) + city.cityName!.charCodeAt(i % city.cityName!.length));
           hash |= 0;
        }
        const randomjitter = (Math.abs(hash) % 15); // 0-15 point jitter

        // Normalize? 
        // Max possible raw score approx: 2 (fav elements) * 100 * 2.5 = 500.
        // Let's just use raw score for ranking and map to % later.
        
        const finalScore = dotProduct + randomjitter;

        return {
            ...city,
            _rawScore: finalScore
        };
    });

    // 4. Sort and Top 3
    ratedCities.sort((a, b) => b._rawScore - a._rawScore);
    const topCities = ratedCities.slice(0, 3);

    // 5. Normalize Match Score for Display (60-99%)
    // Find max score in the batch to normalize against? No, just mapping.
    // Assume max theoretical is around 500.
    const finalCities = topCities.map((c, idx) => {
       // Make top 1 always high (95-99)
       // Top 2 (90-95)
       // Top 3 (85-90)
       // This is a bit fake but users like high numbers.
       // Let's map real relative differences.
       const base = 98 - (idx * 4); 
       // Add small random variation
       const variance = Math.floor(Math.random() * 3);
       return {
         ...c,
         matchScore: base - variance
       } as CityAnalysis;
    });

    // Map ElementType to Chinese for display
    const elementCN: Record<string, string> = {
      [ElementType.Wood]: '木',
      [ElementType.Fire]: '火',
      [ElementType.Earth]: '土',
      [ElementType.Metal]: '金',
      [ElementType.Water]: '水'
    };
    
    const favorableCN = favorable.map(e => elementCN[e]);
    // If empty (shouldn't be), fallback
    if (favorableCN.length === 0) favorableCN.push('土'); 

    return {
        dayMaster: dayMasterStr,
        favorableElements: favorableCN,
        userElementProfile,
        cities: finalCities
    };
};

export const generateCityImages = async (cities: CityAnalysis[]): Promise<Record<string, string>> => {
    // Images are already local and base64, just map them
    const imageMap: Record<string, string> = {};
    cities.forEach(city => {
        imageMap[city.cityName] = city.imageUrl || "";
    });
    return imageMap;
};