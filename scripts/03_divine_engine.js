/*!
 * Innerworld — Official Hot-Update Module
 * Copyright (c) 2026 777 (QiQiQi). All Rights Reserved.
 * Author / Rights Holder: 777 (QiQiQi)
 *
 * ANTI-RIPPING & ANTI-EXTRACTION NOTICE:
 * Unauthorized card ripping, unpacking, decompilation, reverse engineering,
 * scraping, asset or prompt extraction, repackaging, redistribution, resale,
 * or AI training using this file — in whole or in part — is strictly prohibited
 * without prior written permission from 777 (QiQiQi).
 * Personal play inside SillyTavern via official release channels only.
 * Removing, altering, or obscuring this copyright notice is prohibited.
 */

/**
 * 神权 MVU 守卫与双轨动态导演引擎 (V3.0 神香疆域 × 星骰破阵版)
 * 负责：
 * 1. COMMAND_PARSED 前置守门（防堕落/战线回退、防 NPC 离场字段被整条覆盖、锁死已定开局风格）与 30 楼旧变量自动瘦身；
 * 2. 五阶堕落、臣服状态、四方战线进度（1~3幕）、【凡尘问心梦】与真身离京神香余量自动校准；
 * 3. 离场角色双轨差异化演算（已臣服侍奉筹备 vs 未臣服主动布防反制）；
 * 4. 动态装配「欲念即权柄」三环能量法则（温床双修泄压产晶 + 母晶距离代价 + BG3 二十面星骰博弈与 <ag_clash> 交锋战报无缝承接）；
 * 5. 提供 ag_launch_decree_opening 与 AGDivineEngine 全局协作桥接。
 */

const VALID_STYLES = ['皇廷金卷', '熔炉赤卷', '灵樱翠卷', '田园封印', '黑金圣谕', '暗曜星冕', '纯净原生态'];
const PENDING_ROUTE_SENTINEL = '待定·星穹遴选';

const CORRUPTION_STAGES = [
  { min: 100, label: '归一之果' },
  { min: 70, label: '盛开之花' },
  { min: 40, label: '沉沦之藤' },
  { min: 20, label: '裂痕之芽' },
  { min: 0, label: '迷茫之种' },
];

const CREST_STAGES = [
  { min: 95, label: '圣眷烙印' },
  { min: 70, label: '深层蔓延' },
  { min: 40, label: '浅层显形' },
  { min: 15, label: '潜伏神印' },
  { min: 0, label: '无印记' },
];

const FRONT_STAGE_LABELS = {
  帝国内政: {
    1: '第一幕·教工争端与灰烬暗影',
    2: '第二幕·圣晶税改与内鬼肃清',
    3: '第三幕·万炉同辉·神国永固',
  },
  东州破阵: {
    1: '第一幕·万云剑封与感化暗棋',
    2: '第二幕·锁龙裂隙与白玉京暗流',
    3: '第三幕·剑阁俯首·瑶华归心',
  },
  南境噬神: {
    1: '第一幕·绯月请柬与逆汲杀阵',
    2: '第二幕·四族博弈与母树共鸣',
    3: '第三幕·万花献蜜·树海臣服',
  },
  西海断航: {
    1: '第一幕·黑潮暗拍与金融对赌',
    2: '第二幕·七海解封与船坞易主',
    3: '第三幕·潮汐归附·黄金航路',
  },
};

const REGION_LORE = {
  '帝都·神陨大皇宫': '【区域态势：帝都·神陨大皇宫】帝国权力中枢与神陨母晶所在地，黄铜巨轮轰鸣、催情神香充盈（真身在此自动回补神力）；但需警惕教会与工坊预算争端及地下反抗网「灰烬余火」对蒸汽泵站的渗透。',
  '帝都·祈育大神殿': '【区域态势：帝都·祈育大神殿与神造樱院】前殿万民朝拜鱼龙混杂，后山至高禁区「神造樱院」灵樱暖泉可双倍平复神权负荷，是休整泄压的最佳净土。',
  '帝都·阿斯托利亚工坊': '【区域态势：帝都·阿斯托利亚魔导工坊】蒸汽重工与锁灵器械核心产线，全自动祈祷舱扩产正引发传统修女阶层不满，需严防核心母晶谐振件外泄。',
  '北境·阿兹拉特平原': '【区域态势：北境·阿兹拉特高魔焦土】熔炉军团前沿战区，单轨铁路补给脆弱；浮空祭坛下「坠星裂隙」涌出的灰白古星骸死物 100% 免疫神香与常识篡改，唯靠军团重炮与毁灭神威硬仗镇压。',
  '西境·神恩村': '【区域态势：西境·神恩村】金色麦浪与蒸汽钟楼环绕的边陲村落，仅有一座老旧中继分塔；表面祥和内卷，实则往来西海岸的私家商队夹层暗藏走私破障符与逃犯潜入隐患。',
  '东境·万云关要塞': '【区域态势：东境·万云关军事要塞】十二座认知力场塔日夜燃烧海量圣晶抵御关东「九霄锁龙剑阵」；内城「圣恩感化营」既是攻心利器，也是东州除邪暗剑死士夜袭劫营的头号目标。',
  '东方·大瑶圣朝': '【区域态势：东方·瑶华神州大瑶圣朝（无中继塔敌境）】笼罩在护国剑阵与严苛贞洁礼法之下！高阶女修识海刻有防强改的「宁玉碎·燃魂禁制」（堕落<35强行洗脑将触发禁制反弹负荷并冰封假死），真身滞留此地每轮自然流失神力，须靠攻心破防与暗线渗透步步为营。',
  '南境·妖灵大树海': '【区域态势：南境·妖灵大树海（无中继塔异域）】世界树共感魔网令机械式常识篡改消耗翻倍且效果锐减！高阶魔物娘具备「逆向汲精」天赋，未折服前（堕落<70）若分身轻敌落败反会被榨干神力反哺母树。',
  '西海岸·翡翠潮汐港': '【区域态势：西海岸·翡翠潮汐自由港（武装中立区）】受《潮汐中立契约》与退魔铜雾弹护持！若在港内违约动武强抢，将立刻触发瓦伦蒂娜与温莎的「七海联合断航令」断绝贸易并全资武装东州，宜以金融对赌、情报与技术筹码破局。',
};

const NON_NETWORK_REGIONS = ['东方·大瑶圣朝', '南境·妖灵大树海', '西海岸·翡翠潮汐港'];

const CHAR_REGISTER_MAP = {
  阿斯特蕾亚: 'WEST',
  莉莉娅: 'WEST',
  伊格尼丝: 'WEST',
  赛拉菲娜: 'WEST',
  斯凯: 'WEST',
  卡蜜拉: 'WEST',
  莉莉丝: 'WEST',
  伊芙琳: 'WEST',
  塞西莉亚: 'WEST',
  赫拉: 'WEST',
  莉莉安: 'WEST',
  克拉拉: 'WEST',
  瓦伦蒂娜: 'WEST',
  温莎: 'WEST',
  诺拉: 'WEST',
  塞壬: 'WEST',
  沈清霜: 'EAST',
  洛璃月: 'EAST',
  苏砚雪: 'EAST',
  顾红袖: 'EAST',
  云知微: 'EAST',
  秦晚舟: 'EAST',
  摩拉格丝: 'JP',
  莎赫拉: 'JP',
  维尔薇特: 'JP',
  蜜丝缇: 'JP',
  芙萝拉: 'JP',
};

const REGISTER_META = {
  WEST: {
    label: '西方奇幻（维多利亚蒸汽歌特 / 暗黑西幻 / 大航海）',
    prose: '环境、动作、心理与对白一律采用纯正西幻小说笔法（彩绘窗、黄铜齿轮、天鹅绒、蜂蜡长烛、羊皮敕令、钟点/分钟），严禁串入『朝堂、早朝、奏折、后宫、寝宫、寝殿、行宫、侍寝、宠姬、床帏、床笫、软榻、时辰、一炷香、三息、朔日、帅印、掌柜、歌姬、道心、本宫、臣妾、妾身、微臣』等中式古装词，严禁日轻撒娇口癖（哎呀呀～/库库/咕嘟/♡）。',
  },
  EAST: {
    label: '东方古风（古典仙侠 / 江湖画舫古风）',
    prose: '环境、动作、心理与对白一律采用纯正古典仙侠与古风雅言（飞檐雪松、檀烟珠帘、青锋古剑、锦缎罗裳、半炷香/时辰/数息），严禁西幻器物与译制腔（钟点/分钟/天鹅绒沙发/吾主）及日轻卖萌词或现代网词（哎呀呀/咕嘟/♡/笨蛋/元气/忠犬/超纲）。',
  },
  JP: {
    label: '日式奇幻（异世界轻小说魔物娘）',
    prose: '环境、动作、心理与对白一律采用日式奇幻轻小说笔触（发光世界树、魔素粒子、绯红满月、丝绒长椅、花茶杯、体温与嗅觉生态直球与轻快尾音），严禁串入『道心、寝殿、悬梁、榻前、软榻、扫榻奉陪、茶盏、酒盏、暖玉、帕子、万年琼浆、瓷瓮、宠姬、本宫、臣妾、时辰、一炷香』等中式古风/仙侠词。',
  },
};

function resolveSceneRegister(canonicalRegion, subLoc = '') {
  const loc = String(subLoc || '');
  if (/画舫|沧溟|剑坪|莲台|丹霞|钦天|断云峡/.test(loc)) return 'EAST';
  if (/世界树|王庭|蜕鳞|织命坊|蜜露|花障/.test(loc)) return 'JP';
  if (canonicalRegion === '东方·大瑶圣朝') return 'EAST';
  if (canonicalRegion === '南境·妖灵大树海') return 'JP';
  if (canonicalRegion === '东境·万云关要塞') {
    return /力场塔|感化营/.test(loc) ? 'WEST' : 'EAST';
  }
  return 'WEST';
}

function buildStyleIsolationBlock(canonicalRegion, subLoc, presentNames) {
  const sceneReg = resolveSceneRegister(canonicalRegion, subLoc);
  const sceneMeta = REGISTER_META[sceneReg];
  const groups = { WEST: [], EAST: [], JP: [] };
  for (const nm of presentNames) {
    const r = CHAR_REGISTER_MAP[nm] || sceneReg;
    groups[r].push(nm);
  }
  const activeRegs = Object.entries(groups).filter(([, arr]) => arr.length > 0);
  const isMixed = activeRegs.length > 1 || (activeRegs.length === 1 && activeRegs[0][0] !== sceneReg);

  const lines = [
    `【本轮文风隔离防火墙（旁白＋动作＋心理＋台词＋选项全面生效 · 严禁串味）】：`,
    `  · 当前场景环境底色 → ${sceneMeta.label}：${sceneMeta.prose}`,
  ];
  if (isMixed) {
    lines.push('  · 【跨阵营同场镜面切换令】：环境景物保持上述当前区域底色；凡写到具体角色的动作、内心独白与台词，必须逐人瞬间切换至其所属文明语系，绝不互相污染：');
    for (const [regKey, names] of activeRegs) {
      lines.push(`    - [${REGISTER_META[regKey].label}] 在场人物（${names.join('、')}）：${REGISTER_META[regKey].prose}`);
    }
  } else if (presentNames.length > 0) {
    lines.push(`  · 当前在场角色（${presentNames.join('、')}）全员同属【${sceneMeta.label}】，整章正文与选项须 100% 纯净维持该单一文风，零跨界串词！`);
  }
  return lines.join('\n');
}

const STYLE_TONE_GUIDE = {
  皇廷金卷: '歌特皇廷与帝国权柄史诗感：突出枢机威仪、内阁权谋博弈与重臣失态吃醋的强烈反差，辞藻华丽浓烈，兼具黄铜蒸汽厚重感与暗黑西幻戏剧张力。',
  熔炉赤卷: '铁血战火与狂热献祭感：突出高魔战场的灼热余烬、硬仗交锋、龙血沸腾与强者俯首的视觉冲击力。',
  灵樱翠卷: '空灵庭院与纯爱治愈反差感：笔触温润细腻、诗意舒缓，突出圣洁空灵与私密依恋交融的静好氛围。',
  田园封印: '温暖西幻田园与荒诞日常反差感：以麦浪、晚霞、壁炉暖火般柔和笔调白描边陲扭曲虔诚、豪门与修道院女信众攀比与暗藏危机。',
  黑金圣谕: '大陆战略博弈与至高神谕感：兼具宏观四方局势纵深、谍影破局的冷峻肃杀感与宝座之上的绝对支配感。',
  暗曜星冕: '暗黑奇幻与极夜魅影感：冷峻深邃的光影对比，注重高危潜入、心理防线拉锯与五感沉浸细节。',
  纯净原生态: '自然克制的沉浸小说笔触：回归纯粹细腻的人物神态、动作张力与环境白描，不堆砌浮夸辞藻。',
};

const PERSONA_RETENTION = {
  阿斯特蕾亚: '保留太古银龙女帝在枢机大厅的威严冷漠与独处时的笨拙依恋、暗自吃醋反差，绝非空洞木偶（西幻贵族君主腔）。',
  赛拉菲娜: '保留高等天使的温婉圣洁仪态与财政总长精明算计「投资回报」的职业口吻（西幻圣光司库腔）。',
  莉莉丝: '保留深渊恶魔公爵崇尚绝对力量的火辣军统气场，以及与赛拉菲娜、摩拉格丝争锋的傲气（暗黑西幻女公爵腔）。',
  卡蜜拉: '保留古老血族女伯爵的优雅从容、情报官的审慎克制与嗜好冷热温差的哥特贵族癖好（古典哥特血族腔）。',
  伊格尼丝: '保留红龙女统帅炽热直率、充满力量感的军人作风与毫无保留的狂热忠诚（西幻骑士统帅腔）。',
  伊芙琳: '保留千年精灵圣女的圣洁温柔、羞怯纯情与维护自然信仰温度的执着（西幻森林精灵圣女腔）。',
  斯凯: '保留疾风哈比活泼爽朗、追求极速与高空刺激的明快朝气（西幻皇家信使腔）。',
  莉莉娅: '保留白狐财阀女爵冰冷高效、掌控欲强且痴迷机械精密感官刺激的霸道气质（维多利亚蒸汽财阀腔）。',
  赫拉: '保留32岁丰熟人妻首席导师壁炉暖火般的慈和表象，以及借“替成年晚辈牧灵示范”不动声色独占神明垂顾的熟妇护食反差（西幻修道院首席导师腔）。',
  莉莉安: '保留18岁成年金发双马尾丰满准司铎天真憨直的纯情虔诚，把贴身侍奉当成满分功课、食髓知味后软糯黏人不知节制的贪欢反差（西幻修道院甜糯准司铎腔）。',
  克拉拉: '保留19岁成年姬发纤薄少东家爱用轻佻话激将挑火、极易吃醋的骄纵嘴硬脾气，以及外强中干一被真格拿捏就瞬间腿软银铃乱颤的崩溃反差（西幻跨海商会大小姐腔）。',
  塞西莉亚: '保留29岁皇家酒庄女庄主微醺醇熟的贵族遗孀风韵与温柔体贴的待客气度（西幻庄园贵妇腔）。',
  沈清霜: '保留镇关剑首衣冠胜雪、清冷孤直的宗师气度，私下却以素白拭剑绫自缚、执拗争当尊上前头号护剑侍的强烈反差（东方仙侠古风腔）。',
  洛璃月: '保留太清护国圣女端坐莲台宣讲古礼的圣洁无瑕仪态，以及十二幅祭服下极度怕羞敏感的隐秘狂热（东方仙宫古礼雅言）。',
  苏砚雪: '保留钦天监掌印女官冷静理性的书卷谋士口吻，化身双面内应条分缕析汇报东州阵法漏洞的知性反差（东方密奏古风腔）。',
  顾红袖: '保留将门少将鲜衣怒马、直球护短的飒爽武将脾气，披甲抱枪静守门畔期盼嘉奖的赤诚护主之忱（东方将门古风腔）。',
  云知微: '保留丹霞谷主温婉悲悯的杏林宗师风韵，痴迷以自身作药鼎炼制神恩培元丹并温柔劝导东州后辈的医仙气场（东方杏林温婉古风腔）。',
  摩拉格丝: '保留始祖淫魔女王慵懒华贵的上位气场与毒舌傲气，献出真名后如贪嘴大猫般霸占温床与莉莉丝斗嘴争宠（日式奇幻魔物娘女王腔）。',
  莎赫拉: '保留黄金拉米亚大祭司的神秘冷艳与强烈领地护食本能，动辄用十米黄金暖鳞将伴侣盘成密闭蛇巢独占神温（日式奇幻蛇娘大姐姐腔）。',
  维尔薇特: '保留千丝织命坊主母的优雅考究与毒舌品味，从织网猎手反差为痴迷用秘银蛛丝自缚成礼盒献礼的艺术级蛛娘（日式奇幻腹黑沙龙主母腔）。',
  蜜丝缇: '保留粉晶史莱姆族长软糯慢吞吞的天然呆吃货口吻，化作全天候贴身包裹按摩的活体流体圣衣（日式奇幻软萌史莱姆腔）。',
  芙萝拉: '保留北境曼陀罗花妖刀子嘴豆腐心的傲娇脾气，嘴上逞强护林、头顶伴生花冠却一见神光就诚实淌蜜献礼（日式奇幻元气傲娇花妖腔）。',
  瓦伦蒂娜: '保留黄金海盗女王肆意豪迈的海上霸主气魄，将黑珍珠旗舰改作海上私人行馆并替帝国封锁东州外海（大航海西幻海盗女王腔）。',
  温莎: '保留半精灵金融寡头戴金丝单片眼镜的精明银行家做派，跪在金库账册上用金融术语汇报如何帮您做空东州市场（西幻皇家银行家精英腔）。',
  秦晚舟: '保留沧溟船帮女龙头抽紫竹水烟的江湖大当家风情，卸下防备后展现体贴入微的江南温柔大妇韵味（东方江湖画舫古风腔）。',
  诺拉: '保留矮人混血机械鬼才语速飞快的技术狂热，把您奉为终极动力源并通宵研发跨界魔导器亲身试机（西幻蒸汽朋克炼金技师腔）。',
  塞壬: '保留深海海妖歌剧首席女伶看透世情的空灵妩媚，卸下拍卖沙龙疏离感化作灵泉水晶厅中只为您一人独唱的深海缪斯（西幻深海歌剧咏叹腔）。',
};

const OFFSCREEN_POOL = {
  阿斯特蕾亚: [
    '【机会创造】在皇宫枢机厅签署帝国羊皮敕令压制教工争端，暗自盘算今夜独占吾主的垂顾。',
    '【装备开发】在皇城私人卧殿秘密试穿新送来的魔蛛丝镂空晚礼裙，生怕落后于其他重臣。',
  ],
  赛拉菲娜: [
    '【机会创造】核算万云关力场塔圣晶账目，筹划与西海银行博弈为帝国充盈金库。',
    '【肉体锻炼】在圣光礼拜堂梳理纯白六翼，保养圣洁躯体静候传召。',
  ],
  莉莉丝: [
    '【机会创造】整肃南方军团绯月防线，准备以新战果作为向主君讨要奖赏的筹码。',
    '【肉体锻炼】吸纳深渊魔素淬炼体魄，令周身魔纹愈发艳丽诱人。',
  ],
  卡蜜拉: [
    '【机会创造】调度暗夜密探追查「灰烬余火」内鬼与西海暗拍动向，准备献上独家绝密档案。',
    '【装备开发】甄选古堡黑丝绒礼装与炼金黑蔷薇香氛，静候午夜传唤。',
  ],
  伊格尼丝: [
    '【机会创造】率熔炉龙骑清剿北境坠星裂隙外围古星骸，期盼至高统帅亲临检阅。',
    '【肉体锻炼】在熔炉演武场高强度操演，体内龙血魔纹维持炽热充盈。',
  ],
  伊芙琳: [
    '【机会创造】在神造樱院打理灵泉花露，准备随时为吾主洗刷神权负荷。',
    '【肉体锻炼】主持中央教会晚祷，维持空灵纯净的精灵圣女仪态。',
  ],
  斯凯: ['【机会创造】振翅穿梭各边疆哨站加急传递军情，时刻留意吾主的召令。'],
  莉莉娅: ['【装备开发】在零号试作室改良锁灵黄铜项圈与精密魔导胸衣，准备呈请造物主验收。'],
  赫拉: ['【机会创造】在神恩圣礼修道院主持准司铎评定，暗中稳固西境首席侍奉席位。'],
  塞西莉亚: ['【机会创造】在金麦皇家酒庄地窖甄选百年冰葡萄酒，期盼吾主再次莅临微醺私人庄园。'],
  沈清霜: ['【肉体锻炼】于剑坪静室以神恩淬炼元婴剑气，默默擦拭素白剑绫静候尊上传召。'],
  洛璃月: ['【机会创造】端坐白玉京圣女殿以古礼掩人耳目，暗中编纂《侍神素女经》替尊上浸润东州。'],
  苏砚雪: ['【机会创造】利用钦天监掌印职权篡改圣朝搜捕密档，向卡蜜拉暗线递送东州布防漏洞。'],
  顾红袖: ['【肉体锻炼】在校场加练枪术体魄，红着脸擦亮护肩战靴随时准备为尊上冲锋陷阵。'],
  云知微: ['【装备开发】在丹霞谷丹房闭关调配融合神精气息的培元灵丹，盘算下次献药试丹。'],
  摩拉格丝: ['【机会创造】在世界树王庭筹备绯月专属花宴，毒舌挑衅莉莉丝炫耀树海温床之妙。'],
  莎赫拉: ['【肉体锻炼】浸入世界树根系温泉温养十米黄金蛇鳞，期盼夜晚将神明大人盘入蛇巢。'],
  维尔薇特: ['【装备开发】用新吐出的魔蛛秘银丝编织镂空自缚礼装，盘算给猎物先生一份拆封惊喜。'],
  蜜丝缇: ['【肉体锻炼】在花露泉吸收清甜果香保养粉晶魔核，练习更软糯舒服的流体包裹拟态。'],
  芙萝拉: ['【机会创造】驱赶靠近边境花荫的闲杂人等，悄悄用花叶杯收集头顶曼陀罗清晨纯蜜留给神明大人。'],
  瓦伦蒂娜: ['【机会创造】率黑珍珠铁甲船团巡弋外海拦截东州密船，把旗舰船长室布置成奢华海上私人行馆。'],
  温莎: ['【机会创造】通过快乐商栈做空东州世家灵石储备，精细核算献给您的下一笔暴利分红。'],
  秦晚舟: ['【机会创造】调度沧溟帮快船打通江南秘密水道，备好上等水烟与江南佳酿静候当家的驾临。'],
  诺拉: ['【装备开发】顶着黑眼圈在黑礁工坊通宵组装跨界魔导谐振器，准备拿自己先做通电测试。'],
  塞壬: ['【机会创造】在潮音歌剧院收集各国权贵暗拍把柄，温润声带练习只为一人吟唱的深海咏叹调。'],
  _default: [
    '【装备开发】私下试穿流行礼服与精巧魔导饰品。',
    '【肉体锻炼】独处时保养体态并温习专属仪轨。',
    '【机会创造】打听神使近期动向，期盼下一次觐见的机会。',
  ],
};

const UNSUBJUGATED_OFFSCREEN_POOL = {
  沈清霜: '在锁龙剑坪主持护关大阵演练，冷面巡查关防并追索师妹林素衣下落。',
  洛璃月: '于白玉京太清圣女殿焚香静诵《清静经》，执灵犀照骨镜严查东州违禁风气。',
  苏砚雪: '潜行核对西海岸走私暗账，加固随身奇门匿踪阵并谨慎销毁查案痕迹。',
  顾红袖: '率玄甲轻骑在断云峡外围巡弋粮道，擦拭赤缨长枪严防帝国斥候越界。',
  云知微: '在丹霞谷密室翻阅《紫金药考》权衡利弊，对外如常督炼军用太清冰心丹。',
  摩拉格丝: '斜倚世界树王座把玩绯月请柬，与各族长老盘算如何在树海主场反客为主试探神威。',
  莎赫拉: '盘踞根庭圣泉加固迷雾排斥结界，审视古老蛇神石板上的蜕鳞预言。',
  维尔薇特: '在千丝织命坊核算秘银丝出口溢价，暗中布置感官蛛网提防外来强客。',
  蜜丝缇: '泡在树海花露泉里吐泡泡乘凉，好奇打听外面传说的神使是什么味道。',
  芙萝拉: '在树海北境催生带刺荆棘花墙，气鼓鼓地驱逐靠近林边的蒸汽斥候。',
  瓦伦蒂娜: '坐镇黑珍珠号检阅火炮船队，权衡帝国与圣朝两边的护航价码。',
  温莎: '在翡翠皇家银行顶层审阅泛大陆圣晶期货账目，严防任何势力打破商盟中立杠杆。',
  秦晚舟: '在沧溟帮总舵弹压各路海商纠纷，谨慎调整往返东州的夜间走私航线。',
  诺拉: '锁紧黑礁工坊大门改装退魔铜雾弹，对着半枚圣晶样本抓耳挠腮推导公式。',
  塞壬: '于迷雾暗巷筛选下期黑潮暗拍会压轴拍品，隔着水幕冷眼旁观各方密探角力。',
  _default: '坚守各自阵营职责加固防备，暗中审视帝国神权动向并筹措应对之策。',
};

const PHEROMONE_KEYWORDS = ['催情', '粉雾', '粉色雾气', '神香', '密闭', '魔域', '温房', '大树海', '祈育', '庆典', '禁区'];

function getVal(obj, path, fallback) {
  if (!obj || typeof obj !== 'object') return fallback;
  const parts = Array.isArray(path) ? path : String(path).split('.');
  let cur = obj;
  for (const k of parts) {
    if (cur == null || typeof cur !== 'object' || !(k in cur)) return fallback;
    cur = cur[k];
  }
  return cur === undefined ? fallback : cur;
}

function cloneJson(obj) {
  try {
    return JSON.parse(JSON.stringify(obj ?? {}));
  } catch (e) {
    return {};
  }
}

function resolveCanonicalRegion(regionStr) {
  const s = String(regionStr || '');
  if (REGION_LORE[s]) return s;
  for (const k of Object.keys(REGION_LORE)) {
    const shortName = k.split('·')[1] || k;
    if (s.includes(shortName) || k.includes(s)) return k;
  }
  if (s.includes('白玉京') || s.includes('丹霞谷') || s.includes('瑶华') || s.includes('圣朝')) return '东方·大瑶圣朝';
  if (s.includes('锁龙剑坪') || s.includes('感化营') || s.includes('断云峡')) return '东境·万云关要塞';
  if (s.includes('世界树') || s.includes('王庭') || s.includes('树海')) return '南境·妖灵大树海';
  if (s.includes('黑礁') || s.includes('潮音') || s.includes('商栈') || s.includes('翡翠')) return '西海岸·翡翠潮汐港';
  return '';
}

function getCorruptionStage(val) {
  const n = Math.max(0, Math.min(100, Math.round(Number(val) || 0)));
  for (const s of CORRUPTION_STAGES) {
    if (n >= s.min) return s.label;
  }
  return '迷茫之种';
}

function getCrestStage(corrVal, currentCrest) {
  if (currentCrest && currentCrest !== '无' && currentCrest !== '无印记') return currentCrest;
  const n = Math.max(0, Math.min(100, Math.round(Number(corrVal) || 0)));
  for (const s of CREST_STAGES) {
    if (n >= s.min) return s.label;
  }
  return '无印记';
}

function isPresent(val) {
  const s = String(val ?? '').trim();
  return s === '在场' || s === 'true' || s === '是';
}

function isSubjugated(npc) {
  const flag = String(npc?.是否彻底臣服 ?? '').trim();
  return flag === '是' || flag === '已收服' || flag === 'true' || Number(npc?.堕落值 || 0) >= 80;
}

function isAffirmative(val) {
  const s = String(val ?? '').trim().toLowerCase();
  return s === '是' || s === 'true' || s === '1' || s === '开启' || s === '激活';
}

function getDefaultStatData(isHomepagePending = false) {
  return {
    开局: {
      路线名称: isHomepagePending ? PENDING_ROUTE_SENTINEL : '群龙失首·皇廷朝议线',
      界面风格: '皇廷金卷',
    },
    世界: {
      当前纪元日期: '帝国纪元427年·盛夏·初七',
      当前时段: '正午',
      当前区域: '帝都·神陨大皇宫',
      具体位置: '第七重内核阁',
      环境氛围: '黄铜齿轮轰鸣·神威笼罩',
      核心神谕目标: '执掌帝国神权，开拓泛大陆信仰版图',
      势力局势: {
        神授妄星帝国: '绝对主导 · 蒸汽魔导与神权鼎盛',
        大瑶圣朝: '敌对 · 万云关严密军事对峙',
        魔物娘联邦: '友好半臣服 · 亲善使团驻留',
        海洋商贸联盟: '中立逐利 · 双向情报与物资贸易',
        最新情报: '泛大陆四方暗流涌动，静待最高神明降下神谕。',
      },
    },
    四方战线: {
      当前焦点战线: '帝国内政暗雷',
      帝国内政: { 当前阶段: 1, 阶段名称: FRONT_STAGE_LABELS.帝国内政[1] },
      东州破阵: { 当前阶段: 1, 阶段名称: FRONT_STAGE_LABELS.东州破阵[1] },
      南境噬神: { 当前阶段: 1, 阶段名称: FRONT_STAGE_LABELS.南境噬神[1] },
      西海断航: { 当前阶段: 1, 阶段名称: FRONT_STAGE_LABELS.西海断航[1] },
      已达成里程碑: [],
    },
    问心幻梦: {
      激活中: '否',
      入梦女主: '无',
      当前幕次: 0,
      幻梦设定简述: '未开启凡尘问心试炼',
    },
    主角: {
      基本信息: {
        尊号: '帝国最高神',
        化身形态: '至高神躯真身',
        衣着: '至高神冠、神陨圣袍、手执神权法杖',
        权柄技能: '常识篡改, 神威降临, 圣眷烙印, 信仰汲取, 分身投射',
      },
      状态: {
        神力值: 100,
        神权负荷: 0,
        身体状态: '神躯完满·精力充沛',
        帝国金币: 500000,
        神力结晶: 1000,
      },
      圣物栏: {
        至高神权法杖: { 数量: 1, 描述: '象征神授妄星帝国至高神权的权杖，可增幅大范围常识篡改与神威压制。' },
      },
    },
    NPC状态: {},
  };
}

function applyJsonPatchLite(baseObj, patches) {
  const target = cloneJson(baseObj);
  if (!Array.isArray(patches)) return target;
  for (const patch of patches) {
    if (!patch || typeof patch.path !== 'string') continue;
    const parts = patch.path
      .split('/')
      .filter(Boolean)
      .map((p) => p.replace(/~1/g, '/').replace(/~0/g, '~'));
    if (!parts.length) continue;
    let parent = target;
    for (let i = 0; i < parts.length - 1; i++) {
      const k = parts[i];
      if (!parent[k] || typeof parent[k] !== 'object') parent[k] = {};
      parent = parent[k];
    }
    const last = parts[parts.length - 1];
    if (patch.op === 'replace' || patch.op === 'add' || patch.op === 'insert') {
      if (Array.isArray(parent) && (last === '-' || !Number.isNaN(Number(last)))) {
        if (last === '-') parent.push(patch.value);
        else parent[Number(last)] = patch.value;
      } else {
        parent[last] = patch.value;
      }
    } else if (patch.op === 'delta') {
      parent[last] = (Number(parent[last]) || 0) + (Number(patch.value) || 0);
    } else if (patch.op === 'remove') {
      delete parent[last];
    }
  }
  return target;
}

function enforceGuardsAndSimulate(stat, prevStat, runSimulation) {
  if (!stat || typeof stat !== 'object') return;

  // 1. 守护开局路线与界面风格（若上一轮尚处于【首页】待定态，则允许首轮密折开局正式锁定路线与风格）
  const prevStyle = getVal(prevStat, '开局.界面风格');
  const prevRoute = getVal(prevStat, '开局.路线名称');
  const wasPending = !prevRoute || prevRoute === PENDING_ROUTE_SENTINEL;
  if (!stat.开局 || typeof stat.开局 !== 'object') stat.开局 = {};

  if (!wasPending && prevStyle && VALID_STYLES.includes(prevStyle)) {
    stat.开局.界面风格 = prevStyle;
  } else if (!VALID_STYLES.includes(stat.开局.界面风格)) {
    stat.开局.界面风格 = VALID_STYLES.includes(prevStyle) ? prevStyle : '皇廷金卷';
  }

  if (!wasPending && prevRoute) {
    stat.开局.路线名称 = prevRoute;
  } else if (!stat.开局.路线名称) {
    stat.开局.路线名称 = '群龙失首·皇廷朝议线';
  }

  // 2. 校准主角状态数值范围并清理数量<=0的圣物
  const pStat = getVal(stat, '主角.状态');
  if (pStat && typeof pStat === 'object') {
    pStat.神力值 = Math.max(0, Math.min(100, Math.round(Number(pStat.神力值 ?? 100) || 0)));
    pStat.神权负荷 = Math.max(0, Math.min(100, Math.round(Number(pStat.神权负荷 ?? 0) || 0)));
    pStat.帝国金币 = Math.max(0, Math.round(Number(pStat.帝国金币 ?? 0) || 0));
    pStat.神力结晶 = Math.max(0, Math.round(Number(pStat.神力结晶 ?? 0) || 0));
  }
  const relics = getVal(stat, '主角.圣物栏');
  if (relics && typeof relics === 'object') {
    for (const [k, v] of Object.entries(relics)) {
      if (!v || Number(v.数量) <= 0) delete relics[k];
    }
  }

  // 3. 校准 V2.0 四方战线阶段（只进不退守卫 + 默认兜底）与【问心幻梦】状态归一
  const defaults = getDefaultStatData(false);
  if (!stat.四方战线 || typeof stat.四方战线 !== 'object') {
    stat.四方战线 = cloneJson(defaults.四方战线);
  } else {
    if (!stat.四方战线.当前焦点战线) stat.四方战线.当前焦点战线 = '帝国内政暗雷';
    for (const frontKey of ['帝国内政', '东州破阵', '南境噬神', '西海断航']) {
      if (!stat.四方战线[frontKey] || typeof stat.四方战线[frontKey] !== 'object') {
        stat.四方战线[frontKey] = cloneJson(defaults.四方战线[frontKey]);
      }
      const prevStage = Math.max(1, Math.min(3, Math.round(Number(getVal(prevStat, ['四方战线', frontKey, '当前阶段'], 1)) || 1)));
      let curStage = Math.max(1, Math.min(3, Math.round(Number(stat.四方战线[frontKey].当前阶段 ?? 1) || 1)));
      if (prevStat && Object.keys(prevStat).length > 0 && curStage < prevStage) {
        curStage = prevStage;
      }
      stat.四方战线[frontKey].当前阶段 = curStage;
      if (!stat.四方战线[frontKey].阶段名称 || stat.四方战线[frontKey].阶段名称 === FRONT_STAGE_LABELS[frontKey][1] && curStage > 1) {
        stat.四方战线[frontKey].阶段名称 = FRONT_STAGE_LABELS[frontKey][curStage] || stat.四方战线[frontKey].阶段名称;
      }
    }
    const prevMilestones = Array.isArray(getVal(prevStat, '四方战线.已达成里程碑')) ? getVal(prevStat, '四方战线.已达成里程碑') : [];
    const curMilestones = Array.isArray(stat.四方战线.已达成里程碑) ? stat.四方战线.已达成里程碑 : [];
    stat.四方战线.已达成里程碑 = Array.from(
      new Set([...prevMilestones, ...curMilestones].map((s) => String(s || '').trim()).filter(Boolean))
    );
  }

  if (!stat.问心幻梦 || typeof stat.问心幻梦 !== 'object') {
    stat.问心幻梦 = cloneJson(defaults.问心幻梦);
  } else {
    const active = isAffirmative(stat.问心幻梦.激活中);
    stat.问心幻梦.激活中 = active ? '是' : '否';
    if (!active) {
      stat.问心幻梦.当前幕次 = 0;
      if (!stat.问心幻梦.入梦女主) stat.问心幻梦.入梦女主 = '无';
      if (!stat.问心幻梦.幻梦设定简述) stat.问心幻梦.幻梦设定简述 = '未开启凡尘问心试炼';
    } else {
      stat.问心幻梦.当前幕次 = Math.max(1, Math.min(4, Math.round(Number(stat.问心幻梦.当前幕次 || 1))));
      if (!stat.问心幻梦.入梦女主 || stat.问心幻梦.入梦女主 === '无') stat.问心幻梦.入梦女主 = '命定敌手';
    }
  }

  // 4. 环境信息素判定与 NPC 双轨守卫 + 离场双轨后台演算
  const envText = `${getVal(stat, '世界.当前区域', '')} ${getVal(stat, '世界.具体位置', '')} ${getVal(stat, '世界.环境氛围', '')}`;
  const isPheromoneEnv = PHEROMONE_KEYWORDS.some((kw) => envText.includes(kw));
  const inDream = stat.问心幻梦.激活中 === '是';

  const npcs = stat.NPC状态;
  if (npcs && typeof npcs === 'object') {
    for (const [name, npc] of Object.entries(npcs)) {
      if (!npc || typeof npc !== 'object') continue;

      let faith = Math.max(0, Math.min(500, Math.round(Number(npc.信仰值 ?? 50) || 0)));
      let corr = Math.max(0, Math.min(100, Math.round(Number(npc.堕落值 ?? 0) || 0)));
      let lust = Math.max(0, Math.min(100, Math.round(Number(npc.情欲值 ?? 0) || 0)));
      let obey = Math.max(0, Math.min(100, Math.round(Number(npc.顺从度 ?? 20) || 0)));

      // 铁律：堕落值只升不降
      const prevCorrRaw = getVal(prevStat, ['NPC状态', name, '堕落值']);
      if (prevCorrRaw !== undefined && prevCorrRaw !== null && !Number.isNaN(Number(prevCorrRaw))) {
        const prevCorr = Math.max(0, Math.min(100, Math.round(Number(prevCorrRaw))));
        if (corr < prevCorr) corr = prevCorr;
      }

      const present = isPresent(npc.在场状态);
      npc.在场状态 = present ? '在场' : '不在场';

      let subjugated = isSubjugated({ ...npc, 堕落值: corr });
      if (getVal(prevStat, ['NPC状态', name, '是否彻底臣服']) === '是') {
        subjugated = true;
      }

      if (runSimulation && !inDream) {
        if (present && isPheromoneEnv) {
          if (subjugated || corr >= 35) {
            if (lust < 85) lust = Math.min(100, lust + 3);
            if (corr < 100 && Math.random() < 0.35) corr = Math.min(100, corr + 1);
          } else if (lust < 45) {
            lust = Math.min(100, lust + 1);
          }
        } else if (!present && subjugated) {
          const chance = 0.32 + corr / 250;
          if (Math.random() < chance) {
            if (corr < 100) corr = Math.min(100, corr + 1);
            if (lust < 75) lust = Math.min(100, lust + Math.floor(Math.random() * 6) + 2);
            const prevBg = getVal(prevStat, ['NPC状态', name, '后台动态'], '');
            if (!npc.后台动态 || npc.后台动态 === '暂无后台行动' || npc.后台动态 === prevBg) {
              const pool = OFFSCREEN_POOL[name] || OFFSCREEN_POOL._default;
              npc.后台动态 = pool[Math.floor(Math.random() * pool.length)];
            }
          }
        } else if (!present && !subjugated) {
          if (!npc.后台动态 || npc.后台动态 === '暂无后台行动') {
            npc.后台动态 = UNSUBJUGATED_OFFSCREEN_POOL[name] || UNSUBJUGATED_OFFSCREEN_POOL._default;
          }
          if (corr < 25 && lust > 0) {
            lust = Math.max(0, lust - 4);
          }
        }
      }

      if (corr >= 80) subjugated = true;
      npc.信仰值 = faith;
      npc.堕落值 = corr;
      npc.情欲值 = lust;
      npc.顺从度 = Math.max(obey, subjugated ? 80 : obey);
      npc.堕落阶段 = getCorruptionStage(corr);
      npc.是否彻底臣服 = subjugated ? '是' : '否';
      npc.神恩烙印 = getCrestStage(corr, npc.神恩烙印);
    }
  }
}

function buildDynamicDirectorPrompt(stat) {
  if (!stat || typeof stat !== 'object') return '';
  const styleName = getVal(stat, '开局.界面风格', '皇廷金卷');
  const routeName = getVal(stat, '开局.路线名称', '群龙失首·皇廷朝议线');
  const region = getVal(stat, '世界.当前区域', '帝都·神陨大皇宫');
  const subLoc = getVal(stat, '世界.具体位置', '');
  const toneText = STYLE_TONE_GUIDE[styleName] || STYLE_TONE_GUIDE.皇廷金卷;

  const canonicalRegion = resolveCanonicalRegion(region);
  const regionDesc = REGION_LORE[canonicalRegion] || '';

  const pForm = String(getVal(stat, '主角.基本信息.化身形态', '至高神躯真身'));
  const pPwr = Number(getVal(stat, '主角.状态.神力值', 100) || 0);
  const pLoad = Number(getVal(stat, '主角.状态.神权负荷', 0) || 0);
  const isTrueBody = pForm.includes('真身') && !pForm.includes('分身');
  const outOfNetwork = canonicalRegion
    ? NON_NETWORK_REGIONS.includes(canonicalRegion)
    : !region.includes('帝都') && !region.includes('神恩村') && !region.includes('万云关');

  const dream = getVal(stat, '问心幻梦', {});
  const inDream = dream?.激活中 === '是';

  const hazardCues = [];
  if (inDream) {
    hazardCues.push(
      `🌙【逆位试炼·凡尘问心梦生效中（第${dream.当前幕次 || 1}/4幕｜绑定女主：${dream.入梦女主 || '未知'}｜设定：${dream.幻梦设定简述 || '封印神权记忆的凡尘轮回'}）】：当前处于问心幻阵内部！未破阵醒来前暂停外部四方战报打断，严格遵循世界书《【逆位试炼·凡尘问心梦】》四幕悲喜导演法则推进羁绊与情感冲击！`
    );
  } else {
    if (isTrueBody && outOfNetwork) {
      hazardCues.push('⚠️【母晶枷锁生效中】：至高真身当前处于无中继塔覆盖的异域，每轮须自然扣除 8~15 点神力值（除非消耗神力结晶或现场汲取高阶奉献），且真身久离帝都将诱发内阁摩擦或灰烬余火破坏！');
    } else if (!isTrueBody) {
      hazardCues.push('⚖️【分身位格限制】：当前行动体为神使分身（仅具本尊3~4成权能），正面硬撼元婴宗师/始祖女王/护国大阵须经高难掷骰检定，失利将导致分身溃散并反噬本尊神力与负荷！');
    }
    if (pLoad >= 85) {
      hazardCues.push(`🔥【神权负荷过载红线(${pLoad}/100)】：神念濒临反噬极限！本轮若强行对未破防目标施展跨阶常识篡改，术式必失控溃散并遭反击！`);
    } else if (pLoad >= 60) {
      hazardCues.push(`⚡【神权负荷警戒(${pLoad}/100)】：神念出现杂音，跨阶强改检定难度上升，宜寻机休整或借已臣服眷属泄压。`);
    }
    if (pPwr <= 25) {
      hazardCues.push(`🪫【神力枯竭预警(${pPwr}/100)】：剩余神力不足以支撑大型神迹或跨阶覆写，强行透支将陷入虚弱被动！`);
    }
  }

  const fronts = getVal(stat, '四方战线', {});
  const frontSummary = !inDream && fronts
    ? `【四方战线进度（焦点：${fronts.当前焦点战线 || '帝国内政暗雷'}）】：帝国内政[第${getVal(fronts, '帝国内政.当前阶段', 1)}幕]｜东州破阵[第${getVal(fronts, '东州破阵.当前阶段', 1)}幕]｜南境噬神[第${getVal(fronts, '南境噬神.当前阶段', 1)}幕]｜西海断航[第${getVal(fronts, '西海断航.当前阶段', 1)}幕]`
    : '';

  const npcs = getVal(stat, 'NPC状态', {});
  const presentLines = [];
  const presentNames = [];
  let hasIntenseIntimacy = false;

  if (npcs && typeof npcs === 'object') {
    for (const [name, d] of Object.entries(npcs)) {
      if (!d || d.在场状态 !== '在场') continue;
      presentNames.push(name);
      const charReg = CHAR_REGISTER_MAP[name] || resolveSceneRegister(canonicalRegion, subLoc);
      const regShort = charReg === 'EAST' ? '东方古风' : charReg === 'JP' ? '日式奇幻魔物娘' : '西方奇幻';
      const corr = Number(d.堕落值 || 0);
      const lust = Number(d.情欲值 || 0);
      const done = d.是否彻底臣服 === '是';
      if (lust >= 60 || String(d.当前状态 || '').includes('发情')) {
        hasIntenseIntimacy = true;
      }

      let trackRule = '';
      if (!done && corr < 40) {
        trackRule = `【未臣服·硬核抗拒博弈轨(堕落${corr}/100)】必须严格恪守其阵营立场、护身底牌（如燃魂禁制/逆向汲精/商盟契约）与傲骨，面对未破防的强压坚决反制或周旋，严禁无铺垫秒跪倒贴！`;
      } else if (!done && corr < 80) {
        const crackLabel = charReg === 'EAST' ? '道心撕裂轨' : charReg === 'JP' ? '本能破防轨' : '信念动摇轨';
        trackRule = `【半沦陷·${crackLabel}(堕落${corr}/100)】旧观念防线松动与生理本能苏醒激烈拉锯，口头抗拒逞强而身体反应诚实动摇。`;
      } else {
        const persona = PERSONA_RETENTION[name] || '保留其鲜明身份特征、说话习惯与吃醋反差，严禁写成千篇一律的机械复读机。';
        trackRule = `【彻底臣服·鲜活眷属轨(堕落${corr}/100)】身心已归属{{user}}，反同质化要求：${persona}`;
      }

      let lustCue = '呼吸平稳，保持常态仪态与戒备';
      if (lust >= 85) lustCue = '情欲沸腾濒临失神，理智防线大幅退让';
      else if (lust >= 60) lustCue = '呼吸急促体温升高，眼神迷离，言行夹杂明显动摇或渴求';
      else if (lust >= 30) lustCue = '耳根微红心跳加速，在神威注视下产生微妙酥麻感';

      presentLines.push(
        `- ${name}（${d.身份位阶 || '具名人物'}｜专属文风：${regShort}）：${trackRule}\n  · 实时衣着锁定：「${d.衣着 || '常服'}」（严密承接上一轮外装/内衬/配饰穿脱损毁细节，严禁凭空穿回已褪衣物）\n  · 当前情欲表现（${lust}/100）：${lustCue}`
      );
    }
  }

  const styleFirewallBlock = buildStyleIsolationBlock(canonicalRegion, subLoc, presentNames);

  const pacingRule = inDream
    ? '【节奏指令·幻梦沉浸】当前处于问心幻梦副本中，专注刻画贴合绑定女主所属文明的凡尘细节、宿命羁绊与破阵前后的剧烈情感震荡。'
    : hasIntenseIntimacy
      ? '【节奏指令·亲密互动不打断】当前正处于高张力亲密/破防场面，严禁用外部突发袭击强行打断！请细腻完整地展开交锋过程。'
      : '【节奏指令·危机与战略推进】若平淡日常交谈已超过2轮，请结合当前焦点战线、区域反扑或「灰烬余火」暗袭自然切入实质性难题推进局势。';

  return [
    `<dynamic_divine_director>`,
    `【当前开局路线与文风锚定】：${routeName}（视觉与行文基调：${styleName} —— ${toneText}）`,
    styleFirewallBlock,
    regionDesc ? `${regionDesc}（当前具体位置：${subLoc || region}）` : `【当前域外位置】：${region} · ${subLoc}（无帝国中继塔覆盖）`,
    ...(frontSummary ? [frontSummary] : []),
    ...(hazardCues.length > 0 ? [`【实时神权限制与导演法则】：\n  ${hazardCues.join('\n  ')}`] : []),
    presentLines.length > 0
      ? `【在场角色双轨演绎与衣着承接铁律】：\n${presentLines.join('\n')}`
      : `【在场提示】：当前画面尚无已登记在场角色；若有具名角色（含东州/树海/自由港人物）登场，请及时用 insert 写入 /NPC状态/角色名 并赋予合理初始抗拒状态。`,
    pacingRule,
    buildClashAndEroticLoopRule(stat, isTrueBody, outOfNetwork, pLoad, inDream),
    `</dynamic_divine_director>`,
  ].join('\n');
}

function getLastUserMessageText() {
  try {
    const topWin = window.parent && window.parent !== window ? window.parent : window;
    const chat = topWin.SillyTavern?.getContext?.()?.chat;
    if (Array.isArray(chat)) {
      for (let i = chat.length - 1; i >= 0; i--) {
        if (chat[i]?.is_user) return String(chat[i].mes || '');
      }
    }
  } catch (e) {}
  return '';
}

function getImperialAbsenceTurns() {
  try {
    if (typeof getVariables === 'function') {
      return Math.max(0, Number(getVariables({ type: 'chat' })?.ag_imperial_absence_turns || 0) || 0);
    }
  } catch (e) {}
  return 0;
}

function buildClashAndEroticLoopRule(stat, isTrueBody, outOfNetwork, pLoad, inDream) {
  if (inDream) return '';
  const lastUser = getLastUserMessageText();
  const absence = getImperialAbsenceTurns();
  const lines = [
    `【欲念即权柄·温床与星骰判定基准】：神权负荷无法靠普通休息消除——在樱院灵泉、皇城卧殿、私人庄园、树海暖泉或东州丹庐与已臣服/动情眷属进行深度亲密共鸣侍奉（东州线称灵肉双修）时，请在 <UpdateVariable> 中结算神权负荷大幅泄压（-25~-60）、神力回补，并可按角色专长提纯神力结晶或赐入圣物栏（如云知微『神恩融雪丹』、莉莉娅『便携谐振拘束锚』、维尔薇特『秘银缚灵蛛丝』）。日常高风险检定采用博德之门3式二十面星骰基准（d20 + 位格/神香/神侍加值 vs 难度等级 DC 10/14/18/22，衣损或高情欲赋予双骰取高『优势』，过载或异域压制承受双骰取低『劣势』）。`,
  ];
  if (absence >= 3) {
    lines.push(`🚨【帝都神香失压警报（真身已离京 ${absence} 轮）】：皇城母晶久缺主魂坐镇，蒸汽神香浓度下滑！留守内阁重臣邀功摩擦或『灰烬余火』暗探偷袭风险显著上升，返回帝都坐镇或灵泉亲密泄压即可重置警报。`);
  }
  if (lastUser.includes('【神威星骰交锋战报】')) {
    lines.push(
      `🎲【最高优先·承接神威星骰交锋战报】：玩家刚在 2.5D 星骰交锋台完成了本场博弈！本轮**严禁再次输出 <ag_clash>**，必须紧扣战报中记录的【d20 关键骰点（含 NAT 20 至高神迹 / NAT 1 禁制擦枪）】【最终四段衣着破损细节】【灵甲与欲念过载经过】【随驾神侍助战表现】及【终局神裁结果（铭刻神印 / 剥甲生擒 / 留欲放归 / 分身受创或落入魔物娘温床遭逆位榨取）】写出极具五感冲击力的战后高潮正文，并在 <UpdateVariable> 中如实落盘战报对应的神力、负荷、衣着、情欲与堕落增幅（单场破防胜利堕落可跃升 +15~+30）！`
    );
  } else if (
    lastUser.includes('【发起神威交锋】') ||
    lastUser.includes('【开启星骰破阵】')
  ) {
    lines.push(
      `⚔️【本轮触发 2.5D 星骰破阵交锋台】：玩家已明确发起神威战术交锋！请将 <content> 正文写至双方气机锁定、护身灵光升起、第一记交锋将落未落的高张力瞬间收笔（本轮先不写打完的结果），随后在 </content> 之后、<choices> 之前独立输出一段合法单行 JSON 的 <ag_clash> 块：\n<ag_clash>{"title":"交锋名","mode":"auto","region":"${String(getVal(stat, '世界.当前区域', '东境·万云关要塞')).replace(/"/g, '')}","enemy":{"name":"对手标准名","title":"头衔","faction":"east|south|west|north|empire","dc":15,"ward":100,"lust":${Math.min(80, Number(getVal(stat, 'NPC状态.' + (Object.keys(getVal(stat, 'NPC状态', {}) || {})[0] || '') + '.情欲值', 15)) || 15)},"outfit":"对手当前四段衣着"},"allies":[],"stakes":"破防赌注简述"}</ag_clash>\n（注：faction 按对手阵营填 east=东州防燃魂 / south=南境逆汲拔河 / west=西海契约赌局 / north=无魂死物净灭 / empire=帝国暗桩肃清；dc 按位阶填 12~20）。`
    );
  }
  return lines.join('\n');
}

// ── COMMAND_PARSED 前置守门：在 MVU 执行模型命令前拦截越权回退与整对象误覆盖 ──
function stripVarPrefix(raw) {
  return String(raw ?? '')
    .replace(/^[\s"'`]+|[\s"'`]+$/g, '')
    .replace(/^(?:stat_data|status_current_variables)\./, '');
}

function parseCmdVal(raw) {
  if (typeof raw !== 'string') return raw;
  try {
    return JSON.parse(raw);
  } catch (e) {
    return raw;
  }
}

function toBracketPath(segs) {
  return segs.map((x) => '["' + String(x).replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"]').join('');
}

function deepMergePlain(target, patch) {
  if (!patch || typeof patch !== 'object' || Array.isArray(patch)) return patch;
  const out = cloneJson(target && typeof target === 'object' && !Array.isArray(target) ? target : {});
  for (const [k, v] of Object.entries(patch)) {
    if (v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length > 0 && out[k] && typeof out[k] === 'object' && !Array.isArray(out[k])) {
      out[k] = deepMergePlain(out[k], v);
    } else {
      out[k] = cloneJson(v);
    }
  }
  return out;
}

function guardParsedCommands(variables, commands) {
  if (!Array.isArray(commands)) return;
  const sd = getVal(variables, 'stat_data', {}) || {};
  const curRoute = getVal(sd, '开局.路线名称', '');
  const routeLocked = Boolean(curRoute && curRoute !== PENDING_ROUTE_SENTINEL);
  const toPathFn = typeof _ !== 'undefined' && typeof _.toPath === 'function'
    ? (s) => _.toPath(s)
    : (s) => String(s || '').split(/[.[\]"']+/).filter(Boolean);

  for (let i = commands.length - 1; i >= 0; i--) {
    const c = commands[i];
    if (!c || c.type === 'move') {
      commands.splice(i, 1);
      continue;
    }
    const args = c.args || [];
    let segs = toPathFn(stripVarPrefix(args[0]));
    if (c.type === 'insert' && args.length >= 3) {
      segs = [...segs, String(parseCmdVal(args[1]))];
    }
    if (!segs.length) {
      commands.splice(i, 1);
      continue;
    }
    const root = segs[0];
    const val = parseCmdVal(args[args.length - 1]);

    // 1. 锁定首轮之后的开局路线与界面风格
    if (root === '开局' && routeLocked) {
      commands.splice(i, 1);
      continue;
    }
    // 2. 严禁删空 NPC状态 或 四方战线 记录
    if (c.type === 'delete' && (root === 'NPC状态' || root === '四方战线') && segs.length <= 2) {
      commands.splice(i, 1);
      continue;
    }
    if ((root === 'NPC状态' || root === '四方战线') && segs.length === 1 && c.type === 'set' && (!val || typeof val !== 'object' || !Object.keys(val).length)) {
      commands.splice(i, 1);
      continue;
    }
    // 3. 四方战线阶段只进不退
    if (root === '四方战线' && segs[2] === '当前阶段') {
      const prevStage = Number(getVal(sd, ['四方战线', segs[1], '当前阶段'], 1)) || 1;
      const nextStage = Number(val);
      if (Number.isFinite(nextStage) && nextStage < prevStage) {
        commands.splice(i, 1);
        continue;
      }
    }
    // 4. 对已有 NPC 记录整对象写入时改为深合并，并守护堕落值只升不降、彻底臣服不可逆
    if (root === 'NPC状态' && segs[1]) {
      const npcName = segs[1];
      const prevNpc = getVal(sd, ['NPC状态', npcName], null);
      if (segs.length === 2 && (c.type === 'set' || c.type === 'insert') && val && typeof val === 'object' && !Array.isArray(val) && prevNpc && typeof prevNpc === 'object') {
        const merged = deepMergePlain(prevNpc, val);
        const prevCorr = Number(prevNpc.堕落值 || 0);
        if (Number(merged.堕落值 || 0) < prevCorr) merged.堕落值 = prevCorr;
        if (prevNpc.是否彻底臣服 === '是') merged.是否彻底臣服 = '是';
        c.type = 'set';
        c.args = [toBracketPath(['NPC状态', npcName]), JSON.stringify(merged)];
      } else if (segs.length === 3 && segs[2] === '堕落值' && prevNpc) {
        const prevCorr = Number(prevNpc.堕落值 || 0);
        if (c.type === 'delta' && Number(val) < 0) {
          commands.splice(i, 1);
          continue;
        }
        if ((c.type === 'set' || c.type === 'replace') && Number(val) < prevCorr) {
          c.args[c.args.length - 1] = JSON.stringify(prevCorr);
        }
      } else if (segs.length === 3 && segs[2] === '是否彻底臣服' && prevNpc?.是否彻底臣服 === '是' && String(val) !== '是') {
        commands.splice(i, 1);
        continue;
      }
    }
  }
}

// ── 30 楼以前旧楼层冗余变量自动瘦身 + 帝都离京计数同步 ──
function pruneOldFloorsAndSyncAbsence(stat) {
  try {
    const topWin = window.parent && window.parent !== window ? window.parent : window;
    const chat = topWin.SillyTavern?.getContext?.()?.chat;
    if (Array.isArray(chat) && chat.length > 34) {
      const cutoff = chat.length - 30;
      for (let j = 1; j < cutoff; j++) {
        if (chat[j] && chat[j].variables) {
          delete chat[j].variables;
        }
      }
    }
  } catch (e) {}

  try {
    if (typeof updateVariablesWith === 'function' && stat) {
      const region = String(getVal(stat, '世界.当前区域', '帝都·神陨大皇宫'));
      const pForm = String(getVal(stat, '主角.基本信息.化身形态', '至高神躯真身'));
      const isTrueBody = pForm.includes('真身') && !pForm.includes('分身');
      const inCapital = region.includes('帝都');
      updateVariablesWith((vars) => {
        const cur = Math.max(0, Number(vars.ag_imperial_absence_turns || 0) || 0);
        vars.ag_imperial_absence_turns = !isTrueBody || inCapital ? 0 : cur + 1;
        return vars;
      }, { type: 'chat' });
    }
  } catch (e) {}
}

function refreshDirectorInjection(passedStat) {
  try {
    if (typeof injectPrompts !== 'function') return;
    const allVars = typeof getAllVariables === 'function' ? getAllVariables() : {};
    const stat = passedStat || getVal(allVars, 'stat_data', {});
    const content = buildDynamicDirectorPrompt(stat);
    if (!content) return;
    if (typeof uninjectPrompts === 'function') {
      uninjectPrompts(['ag-v1-director']);
    }
    injectPrompts([
      {
        id: 'ag-v1-director',
        role: 'system',
        content,
        position: 'in_chat',
        depth: 4,
        should_scan: true,
      },
    ]);
  } catch (err) {
    console.warn('[神权导演引擎] 动态提示词装配跳过:', err);
  }
}

async function syncFloorZeroGreeting() {
  try {
    if (typeof getLastMessageId !== 'function' || typeof getChatMessages !== 'function') return;
    if (getLastMessageId() !== 0) {
      refreshDirectorInjection();
      return;
    }
    const msgs = getChatMessages(0);
    if (!msgs || !msgs.length) return;
    const msgText = msgs[0].message || '';
    const isHomepage = msgText.trim() === '【首页】';

    const patchMatch = msgText.match(/<JSONPatch>\s*([\s\S]*?)\s*<\/JSONPatch>/i);
    let nextStat = getDefaultStatData(isHomepage);
    if (patchMatch && patchMatch[1]) {
      nextStat = applyJsonPatchLite(nextStat, JSON.parse(patchMatch[1]));
    }
    enforceGuardsAndSimulate(nextStat, {}, false);

    if (typeof replaceVariables === 'function') {
      const existing = typeof getVariables === 'function' ? (getVariables({ type: 'message', message_id: 0 }) || {}) : {};
      await replaceVariables({ ...existing, stat_data: nextStat }, { type: 'message', message_id: 0 });
    } else if (typeof insertOrAssignVariables === 'function') {
      await insertOrAssignVariables({ stat_data: nextStat }, { type: 'message', message_id: 0 });
    }

    refreshDirectorInjection(nextStat);
    if (typeof eventEmit === 'function') {
      eventEmit('ag_stat_synced', { stat_data: nextStat });
    }
  } catch (err) {
    console.warn('[神权导演引擎] 第0楼开场白同步跳过:', err);
  }
}

/**
 * 响应首页「四方密折 · 26角色动态降临签」桥接事件
 * payload: { visibleAction: string, hiddenDirectorBlock: string }
 * 遵循 ST-C10 与 opening-strategies 规范：不伪造底层 MVU 事件，统一组装成一条真实玩家首轮消息走正常生成与双解析更新链！
 */
async function handleLaunchDecreeOpening(payload) {
  try {
    if (!payload || typeof triggerSlash !== 'function') return;
    const visible = String(payload.visibleAction || '').replace(/\|/g, '｜').trim();
    const director = String(payload.hiddenDirectorBlock || '').replace(/\|/g, '｜').trim();
    if (!visible && !director) return;
    const combined = director ? `${visible}\n\n（（密折开局））\n${director}\n（（/密折开局））` : visible;
    if (payload.style && VALID_STYLES.includes(payload.style) && typeof eventEmit === 'function') {
      eventEmit('ag_style_manual_change', { style: payload.style });
    }
    await triggerSlash(`/send ${combined} | /trigger`);
  } catch (err) {
    console.error('[神权导演引擎] 四方密折动态开局触发失败:', err);
  }
}

async function initEngine() {
  if (typeof waitGlobalInitialized === 'function') {
    await waitGlobalInitialized('Mvu');
  }

  if (typeof eventOn === 'function') {
    if (typeof Mvu !== 'undefined' && Mvu?.events?.COMMAND_PARSED) {
      eventOn(Mvu.events.COMMAND_PARSED, (variables, commands) => {
        try {
          guardParsedCommands(variables, commands);
        } catch (err) {
          console.warn('[神权导演引擎] COMMAND_PARSED 守门跳过:', err);
        }
      });
    }

    if (typeof Mvu !== 'undefined' && Mvu?.events?.VARIABLE_UPDATE_ENDED) {
      eventOn(Mvu.events.VARIABLE_UPDATE_ENDED, (variables, variablesBeforeUpdate) => {
        const stat = getVal(variables, 'stat_data');
        if (!stat) return;
        const prevStat = getVal(variablesBeforeUpdate, 'stat_data', {});
        const hasPrev = prevStat && Object.keys(prevStat).length > 0;
        enforceGuardsAndSimulate(stat, prevStat, hasPrev);
        pruneOldFloorsAndSyncAbsence(stat);
        refreshDirectorInjection(stat);
        if (typeof eventEmit === 'function') {
          eventEmit('ag_stat_synced', { stat_data: stat });
        }
      });
    }

    eventOn('ag_launch_decree_opening', handleLaunchDecreeOpening);

    if (typeof tavern_events !== 'undefined') {
      if (tavern_events.CHAT_CHANGED) {
        eventOn(tavern_events.CHAT_CHANGED, () => setTimeout(syncFloorZeroGreeting, 80));
      }
      if (tavern_events.MESSAGE_SWIPED) {
        eventOn(tavern_events.MESSAGE_SWIPED, (messageId) => {
          if (!messageId || Number(messageId) === 0) {
            setTimeout(syncFloorZeroGreeting, 60);
          } else {
            setTimeout(() => refreshDirectorInjection(), 80);
          }
        });
      }
    }
  }

  setTimeout(syncFloorZeroGreeting, 100);
}

try {
  const engineApi = {
    version: '3.0.0-shenxiang',
    getAbsenceTurns: getImperialAbsenceTurns,
    refreshDirectorInjection,
  };
  window.AGDivineEngine = engineApi;
  if (window.parent && window.parent !== window) window.parent.AGDivineEngine = engineApi;
} catch (e) {}

if (typeof $ === 'function' && typeof errorCatched === 'function') {
  $(errorCatched(initEngine));
} else if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => { initEngine().catch(console.error); });
} else {
  initEngine().catch(console.error);
}
