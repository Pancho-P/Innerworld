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
 * 圣典编年史 · 母晶神念玉简与四方音律引擎 (V3.3 模块3全玩法集成)
 * 负责：
 * 1. 玩法 A（Poaries β3-5）：自动提取每轮 <sum> 归档「帝国圣典编年史」、一键 /branch-create 平行分支读档、纯享小说阅读器、百轮长档 generateRaw 大总结回写世界书 #407 (@D4)；
 * 2. 玩法 B（Poaries β3-7）：可拖拽悬浮「母晶神念玉简」（<=4px 点击展开 / >4px 拖拽防越界，336x620 维多利亚黑金星盘小手机），含 27 女主跨空私聊、自定义/AI建联、主线感知开关（世界书 密传-<角色名> @D4 独立启停）与卡蜜拉暗夜密报流；
 * 3. 玩法 D（TW sillytavern-media-live2d-runtime）：四大文明动态氛围音轨（bgm / ambient 双通道增量控制 + 星骰/破甲音效 + 默认静音零联网 + CHAT_CHANGED / pagehide 严格销毁防串音 + 音频直链配置入口）。
 * 红线遵循：零外部 CDN 依赖、零全局助手命名空间前缀、所有模型文本经转义/DOM 惰性渲染。
 */

const V33_STYLE_ID = 'ag-v33-chronicle-comm-css';
const V33_ORB_ID = 'ag-v33-comm-orb';
const V33_PANEL_ID = 'ag-v33-comm-panel';
const V33_MODAL_ID = 'ag-v33-full-modal';
const V33_PREF_KEY = 'ag_v33_comm_prefs_v1';
const V33_CHAT_PREFIX = 'ag_v33_chat_data_v1::';
const V33_AUDIO_URLS_KEY = 'ag_v33_audio_urls_v1';
const V33_CLOUD_REPO_BASE = 'https://testingcf.jsdelivr.net/gh/Pancho-P/Innerworld@main';
const V33_AUDIO_VERSION = '3.3.2';

const V3_AUDIO_MANIFEST = /*__V3_AUDIO_START__*/{"bgm":{"bgm_empire":{"label":"帝都三枢 · 黄铜蒸汽与神圣管风琴","url":"https://testingcf.jsdelivr.net/gh/Pancho-P/Innerworld@v3.3.2/assets/v3_audio/bgm_empire.mp3","sizeBytes":1473134},"bgm_east":{"label":"东州大瑶 · 孤峰寒雪与太清古琴","url":"https://testingcf.jsdelivr.net/gh/Pancho-P/Innerworld@v3.3.2/assets/v3_audio/bgm_east.mp3","sizeBytes":1473135},"bgm_south":{"label":"南境树海 · 绯月幽林与魅惑竖琴","url":"https://testingcf.jsdelivr.net/gh/Pancho-P/Innerworld@v3.3.2/assets/v3_audio/bgm_south.mp3","sizeBytes":1473130},"bgm_west":{"label":"西海潮汐港 · 黄金海风与暗巷鲁特琴","url":"https://testingcf.jsdelivr.net/gh/Pancho-P/Innerworld@v3.3.2/assets/v3_audio/bgm_west.mp3","sizeBytes":1473140},"bgm_north":{"label":"北境阿兹拉特 · 焦土熔炉与星骸低鸣","url":"https://testingcf.jsdelivr.net/gh/Pancho-P/Innerworld@v3.3.2/assets/v3_audio/bgm_north.mp3","sizeBytes":1473136},"bgm_dual_spring":{"label":"温床双修 · 灵樱暖泉与神香靡音","url":"https://testingcf.jsdelivr.net/gh/Pancho-P/Innerworld@v3.3.2/assets/v3_audio/bgm_dual_spring.mp3","sizeBytes":1473120},"bgm_divine_clash":{"label":"2.5D 神威破阵 · 星骰博弈紧凑战曲","url":"https://testingcf.jsdelivr.net/gh/Pancho-P/Innerworld@v3.3.2/assets/v3_audio/bgm_divine_clash.mp3","sizeBytes":1473132}},"ambient":{"amb_palace_incense":{"label":"皇宫/修道院 · 圣香炉火与钟摆滴答","url":"https://testingcf.jsdelivr.net/gh/Pancho-P/Innerworld@v3.3.2/assets/v3_audio/amb_palace_incense.mp3","sizeBytes":360848},"amb_east_bamboo_snow":{"label":"万云关/白玉京 · 关山风雪与剑鸣","url":"https://testingcf.jsdelivr.net/gh/Pancho-P/Innerworld@v3.3.2/assets/v3_audio/amb_east_bamboo_snow.mp3","sizeBytes":360848},"amb_south_night_forest":{"label":"妖灵大树海 · 暖泉水声与夜林虫鸣","url":"https://testingcf.jsdelivr.net/gh/Pancho-P/Innerworld@v3.3.2/assets/v3_audio/amb_south_night_forest.mp3","sizeBytes":360848},"amb_west_harbor_tide":{"label":"翡翠潮汐港 · 海浪拍岸与远航船铃","url":"https://testingcf.jsdelivr.net/gh/Pancho-P/Innerworld@v3.3.2/assets/v3_audio/amb_west_harbor_tide.mp3","sizeBytes":360848}},"sfx":{"sfx_d20_roll":{"label":"二十面星骰清脆滚动落盘","url":"https://testingcf.jsdelivr.net/gh/Pancho-P/Innerworld@v3.3.2/assets/v3_audio/sfx_d20_roll.mp3","sizeBytes":23449},"sfx_nat20_miracle":{"label":"NAT 20 至高神迹圣咏金钟","url":"https://testingcf.jsdelivr.net/gh/Pancho-P/Innerworld@v3.3.2/assets/v3_audio/sfx_nat20_miracle.mp3","sizeBytes":36406},"sfx_nat1_backlash":{"label":"NAT 1 禁制反噬碎裂低震","url":"https://testingcf.jsdelivr.net/gh/Pancho-P/Innerworld@v3.3.2/assets/v3_audio/sfx_nat1_backlash.mp3","sizeBytes":26793},"sfx_ward_shatter":{"label":"护体灵甲崩解与裂帛破衣","url":"https://testingcf.jsdelivr.net/gh/Pancho-P/Innerworld@v3.3.2/assets/v3_audio/sfx_ward_shatter.mp3","sizeBytes":25121},"sfx_lust_overload":{"label":"100% 极乐过载心跳潮涌","url":"https://testingcf.jsdelivr.net/gh/Pancho-P/Innerworld@v3.3.2/assets/v3_audio/sfx_lust_overload.mp3","sizeBytes":29719},"sfx_divine_crest":{"label":"圣眷烙印铭刻神威共鸣","url":"https://testingcf.jsdelivr.net/gh/Pancho-P/Innerworld@v3.3.2/assets/v3_audio/sfx_divine_crest.mp3","sizeBytes":36406}}}/*__V3_AUDIO_END__*/;

const FACTION_VOICE_HINTS = {
  阿斯特蕾亚: '暗黑西幻太古银龙女皇腔，威严与独处依恋反差，称呼『吾主』',
  莉莉娅: '维多利亚蒸汽重工白狐女爵腔，精准冷艳带试机狂热，称呼『吾主/造物主』',
  伊格尼丝: '西幻红龙血裔军团统帅腔，炽热坦荡铿锵有力，称呼『吾主/至高统帅』',
  赛拉菲娜: '西幻六翼炽天使财政总长腔，温婉圣洁精算回报，称呼『吾主』',
  斯凯: '西幻疾风哈比信使轻快腔，明快灵动粘人，称呼『吾主』',
  卡蜜拉: '古典哥特血族女伯爵咏叹腔，优雅深邃慢品红酒，称呼『吾主』',
  莉莉丝: '深渊恶魔女公爵军统腔，火辣直率崇尚强权，自称『本公爵』称『我的主君/吾主』',
  伊芙琳: '千年森林精灵最高圣女腔，纯净空灵羞怯温柔，称呼『吾主』',
  赫拉: '西幻修道院32岁人妻首席女司铎腔，慈和暖火暗藏熟妇护食，称呼『吾主』，严禁中式古风词',
  莉莉安: '西幻修道院18岁成年天然呆丰满准司铎腔，天真憨直好哄、贪欢黏人求补课，称呼『吾主』，严禁中式古风词',
  克拉拉: '西幻跨海商会19岁成年千金大小姐腔，嘴硬轻佻挑火、嫉妒吃醋却外强中干一碰即溃，自称『本小姐』称『吾主』，严禁中式古风词',
  塞西莉亚: '西幻皇家酒庄29岁贵族遗孀女庄主腔，微醺醇熟温柔求庇护，称呼『吾主』，严禁中式古风词',
  沈清霜: '东方仙侠万仞剑阁镇关剑首古风腔，冷冽凝练半文半白、外冷内执，自称『清霜』称『阁下/尊上』',
  洛璃月: '东方太清护国圣女古风雅言，檀香古礼端庄羞怯，自称『璃月/本宫』称『阁下/尊上』',
  苏砚雪: '东方钦天监掌印女官冷隽古风腔，条分缕析克制知性，自称『苏某/砚雪』称『阁下/尊上』',
  顾红袖: '东方将门少将飒爽古风腔，快意直球护短易脸红，自称『本将/红袖』',
  云知微: '东方杏林医仙温婉古风腔，百草丹道柔润悲悯，自称『知微/妾身』称『贵客/尊上』',
  摩拉格丝: '日式奇幻始祖淫魔女王腔，慵懒魅惑毒舌护食，自称『本王』喊『神明大人♡』',
  莎赫拉: '日式奇幻黄金拉米亚大祭司腔，微嘶慵懒贪恋温暖体温，自称『莎赫拉/本祭司』喊『神明大人』',
  维尔薇特: '日式奇幻腹黑黑寡妇蛛娘主母腔，优雅调侃痴迷丝缚美学，自称『人家/维尔薇特姐姐』',
  蜜丝缇: '日式奇幻天然呆粉晶史莱姆萌系腔，软糯Q弹嘴馋神气，自称『蜜丝缇』带『咕嘟咕嘟～』',
  芙萝拉: '日式奇幻元气傲娇曼陀罗花妖腔，嘴硬护林头顶花冠诚实滴蜜，自称『本统领/人家』',
  瓦伦蒂娜: '大航海西幻黄金海盗女王豪爽腔，狂野豪迈重赌约，自称『本船长』称『我的征服者/吾主』',
  温莎: '西幻半精灵皇家银行家精英腔，冷静精算质押率与契约，称呼『阁下/吾主』',
  秦晚舟: '东方江湖沧溟船帮女龙头古风腔，烟水江湖气与温柔大妇风韵，自称『晚舟/妾身』称『贵客/当家的』',
  诺拉: '西幻蒸汽朋克混血炼金机械鬼才腔，语速飞快满口谐振参数与试机狂热，称『大老板/吾主』',
  塞壬: '西幻深海海妖歌剧首席女伶沙龙咏叹腔，空灵幽美辨听心跳，自称『塞壬』称『贵宾阁下/吾主』，严禁中式古风词',
};

const COMM_CHAR_REGISTER = {
  沈清霜: '东方古风仙侠（纯正古风雅言，严禁西幻词/日轻卖萌词/现代网词）',
  洛璃月: '东方古风仙侠（纯正古风雅言，严禁西幻词/日轻卖萌词/现代网词）',
  苏砚雪: '东方古风仙侠（纯正古风雅言，严禁西幻词/日轻卖萌词/现代网词）',
  顾红袖: '东方古风仙侠（纯正古风雅言，严禁西幻词/日轻卖萌词/现代网词）',
  云知微: '东方古风仙侠（纯正古风雅言，严禁西幻词/日轻卖萌词/现代网词）',
  秦晚舟: '东方江湖古风（江南画舫古风雅言，严禁西幻词/日轻卖萌词/现代网词）',
  摩拉格丝: '日式奇幻轻小说魔物娘（鲜活生态直球逻辑与轻快尾音，严禁中式古风/仙侠词）',
  莎赫拉: '日式奇幻轻小说魔物娘（吐信微嘶与贪温生态逻辑，严禁中式古风/仙侠词）',
  维尔薇特: '日式奇幻轻小说魔物娘（沙龙裁缝大姐姐调侃逻辑，严禁中式古风/仙侠词）',
  蜜丝缇: '日式奇幻轻小说魔物娘（软糯果冻拟声与吃货直球逻辑，严禁中式古风/仙侠词）',
  芙萝拉: '日式奇幻轻小说魔物娘（元气傲娇花精逻辑，严禁中式古风/仙侠词）',
};
const COMM_DEFAULT_WEST_REG = '西方奇幻（维多利亚蒸汽歌特/暗黑西幻/大航海小说笔法，严禁朝堂/奏折/寝宫/侍寝/宠姬/时辰/道心/本宫/臣妾/妾身等中式古风词与日轻卖萌词）';

function getHostWin() {
  try {
    if (window.parent && window.parent !== window && window.parent.document) return window.parent;
  } catch (e) {}
  return window;
}

function getHostDoc() {
  return getHostWin().document || document;
}

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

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

function readStat() {
  try {
    if (typeof getAllVariables === 'function') {
      const v = getAllVariables();
      if (v?.stat_data && Object.keys(v.stat_data).length) return v.stat_data;
    }
    const hw = getHostWin();
    if (hw.Mvu && typeof hw.Mvu.getMvuData === 'function') {
      const d = hw.Mvu.getMvuData({ type: 'message', message_id: 'latest' });
      if (d?.stat_data) return d.stat_data;
    }
  } catch (e) {}
  return {};
}

function getChatScopeId() {
  try {
    const ctx = getHostWin().SillyTavern?.getContext?.();
    if (ctx?.chatId) return String(ctx.chatId);
  } catch (e) {}
  return 'default_chat';
}

function loadPrefs() {
  const def = {
    showCommOrb: true,
    orbX: null,
    orbY: null,
    readerTheme: 'parchment',
    readerFontSize: 16,
    audioEnabled: false,
    bgmVolume: 0.45,
    sfxVolume: 0.65,
    autoSyncChronicleWb: true,
  };
  try {
    const raw = localStorage.getItem(V33_PREF_KEY);
    return raw ? { ...def, ...JSON.parse(raw) } : def;
  } catch (e) {
    return def;
  }
}

function savePrefs(p) {
  try {
    localStorage.setItem(V33_PREF_KEY, JSON.stringify(p));
  } catch (e) {}
}

function loadChatData(scopeId) {
  const def = {
    activeTab: 'chat', // 'chat' | 'rumor' | 'hub'
    activeContact: '阿斯特蕾亚',
    contacts: {}, // name -> { customBio?, syncToMain: false, messages: [{role:'user'|'npc', text, time}] }
    rumors: [],
    compressedChronicle: '',
  };
  try {
    const raw = localStorage.getItem(V33_CHAT_PREFIX + scopeId);
    if (!raw) return def;
    const p = JSON.parse(raw);
    return {
      ...def,
      ...p,
      contacts: p.contacts && typeof p.contacts === 'object' ? p.contacts : {},
      rumors: Array.isArray(p.rumors) ? p.rumors : [],
    };
  } catch (e) {
    return def;
  }
}

function saveChatData(scopeId, data) {
  try {
    localStorage.setItem(V33_CHAT_PREFIX + scopeId, JSON.stringify(data));
  } catch (e) {}
}

function loadCustomAudioUrls() {
  try {
    const raw = localStorage.getItem(V33_AUDIO_URLS_KEY);
    const p = raw ? JSON.parse(raw) : {};
    return p && typeof p === 'object' ? p : {};
  } catch (e) {
    return {};
  }
}

function saveCustomAudioUrls(mapObj) {
  try {
    localStorage.setItem(V33_AUDIO_URLS_KEY, JSON.stringify(mapObj || {}));
  } catch (e) {}
}

async function syncCloudAudioManifest() {
  const fetchJson = async (url, timeoutMs = 4500) => {
    const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => { try { ctrl.abort(); } catch (e) {} }, timeoutMs) : null;
    try {
      const res = await fetch(url, { cache: 'no-cache', signal: ctrl ? ctrl.signal : undefined });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } finally {
      if (timer) clearTimeout(timer);
    }
  };
  const [verDoc, audDoc] = await Promise.all([
    fetchJson(`${V33_CLOUD_REPO_BASE}/version.json`).catch(() => null),
    fetchJson(`${V33_CLOUD_REPO_BASE}/data/v3_audio_manifest.json`),
  ]);
  const nextMap = { ...loadCustomAudioUrls() };
  let count = 0;
  for (const cat of ['bgm', 'ambient', 'sfx']) {
    const grp = audDoc?.[cat];
    if (!grp || typeof grp !== 'object') continue;
    for (const [k, meta] of Object.entries(grp)) {
      const u = typeof meta === 'string' ? meta.trim() : String(meta?.url || '').trim();
      if (/^https:\/\//i.test(u)) {
        nextMap[k] = u;
        count++;
      }
    }
  }
  if (count > 0) saveCustomAudioUrls(nextMap);
  return {
    version: (verDoc && verDoc.version) || V33_AUDIO_VERSION,
    count,
  };
}

function showHostToast(msg) {
  try {
    const hw = getHostWin();
    if (hw.toastr && typeof hw.toastr.info === 'function') {
      hw.toastr.info(msg, '神陨圣典 · 神念玉简');
      return;
    }
  } catch (e) {}
  console.info('[神陨圣典·玉简]', msg);
}

/* ==================== 玩法 A：圣典编年史、分支读档、纯享小说阅读器与大总结 ==================== */

function extractCleanProseFromRaw(rawMsg) {
  let s = String(rawMsg || '');
  if (!s.trim()) return { scene: '', prose: '', sum: '' };
  if (s.trim() === '【首页】') return { scene: '星穹遴选首页', prose: '', sum: '星穹神座降临前夕' };

  const sceneMatch = s.match(/<ag_scene>\s*([\s\S]*?)\s*<\/ag_scene>/i);
  const scene = sceneMatch ? sceneMatch[1].trim() : '';

  const sumMatches = [...s.matchAll(/<sum>\s*([\s\S]*?)\s*<\/sum>/gi)];
  let sum = sumMatches.length ? sumMatches[sumMatches.length - 1][1].trim() : '';

  const contentMatches = [...s.matchAll(/<content>\s*([\s\S]*?)\s*(?:<\/content>|(?=<ag_clash>|<choices>|<sum>|<UpdateVariable|<StatusPlaceHolderImpl)|$)/gi)];
  let prose = contentMatches.length ? contentMatches[contentMatches.length - 1][1] : s;

  prose = prose
    .replace(/<ag_scene>[\s\S]*?<\/ag_scene>/gi, '')
    .replace(/<choices>[\s\S]*?(?:<\/choices>|$)/gi, '')
    .replace(/<ag_clash>[\s\S]*?(?:<\/ag_clash>|$)/gi, '')
    .replace(/<DivineEyeData>[\s\S]*?(?:<\/DivineEyeData>|$)/gi, '')
    .replace(/<UpdateVariable>[\s\S]*?(?:<\/UpdateVariable>|$)/gi, '')
    .replace(/<sum>[\s\S]*?(?:<\/sum>|$)/gi, '')
    .replace(/<StatusPlaceHolderImpl\s*\/?>/gi, '')
    .replace(/（（密折开局））[\s\S]*?（（\/密折开局））/g, '')
    .replace(/<decree>\s*([\s\S]*?)\s*<\/decree>/gi, '\n【神谕铭文：$1】\n')
    .replace(/【((?![\s/])(?:(?!【|】)[^<>"\r\n]){1,24})】([\s\S]*?)【\/\1】/g, '$1：「$2」')
    .trim();

  if (!sum && prose) {
    const firstLine = prose.replace(/\*+/g, '').split(/[。！？\r\n]/).map((x) => x.trim()).find((x) => x.length >= 6) || '';
    const locShort = scene.split(/[｜|]/)[0]?.trim() || '';
    sum = (locShort ? `${locShort}：` : '') + firstLine.slice(0, 30);
  }
  return { scene, prose, sum };
}

function collectAllChronicleActs() {
  const acts = [];
  try {
    if (typeof getLastMessageId !== 'function' || typeof getChatMessages !== 'function') return acts;
    const lastId = Number(getLastMessageId());
    if (Number.isNaN(lastId) || lastId < 0) return acts;
    const allMsgs = getChatMessages(`0-${lastId}`) || [];
    let actNo = 0;
    allMsgs.forEach((m, idx) => {
      const floorId = m?.message_id !== undefined ? Number(m.message_id) : idx;
      const role = m?.role || (m?.is_user ? 'user' : 'assistant');
      if (role !== 'assistant') return;
      const { scene, prose, sum } = extractCleanProseFromRaw(m?.message || '');
      if (!prose && !sum) return;
      actNo++;
      acts.push({
        actNo,
        floorId,
        scene: scene || `第 ${actNo} 幕`,
        sum: sum || `第 ${actNo} 幕纪事`,
        prose,
      });
    });
  } catch (e) {}
  return acts;
}

async function getPrimaryWorldbookName() {
  try {
    if (typeof getCharWorldbookNames === 'function') {
      const res = getCharWorldbookNames('current');
      if (res?.primary) return res.primary;
    }
  } catch (e) {}
  return '';
}

async function syncChronicleToWorldbook(acts, compressedHeader = '') {
  try {
    const wbName = await getPrimaryWorldbookName();
    if (!wbName || typeof getWorldbook !== 'function' || typeof replaceWorldbook !== 'function') return false;
    const entries = await getWorldbook(wbName);
    if (!Array.isArray(entries)) return false;
    const target = entries.find((e) => Number(e.uid ?? e.id) === 407 || String(e.name || e.comment || '').includes('圣典编年史'));
    if (!target) return false;

    const lines = [];
    if (compressedHeader) {
      lines.push(`【前卷史诗总览】${compressedHeader.trim()}`);
    }
    const recentActs = acts.slice(-45);
    for (const a of recentActs) {
      lines.push(`- 第${a.actNo}幕(楼#${a.floorId})：${a.sum}`);
    }
    const bodyBlock = lines.length ? `\n<圣典编年史纪要>\n${lines.join('\n')}\n</圣典编年史纪要>\n` : '\n';
    target.content = `@@private\n<!-- AG_CHRONICLE_START -->\n<!-- AG_CHRONICLE_BODY_BEGIN -->${bodyBlock}<!-- AG_CHRONICLE_BODY_END -->\n<!-- AG_CHRONICLE_END -->`;
    await replaceWorldbook(wbName, entries, { render: 'debounced' });
    return true;
  } catch (e) {
    return false;
  }
}

/* ==================== 玩法 B：世界书「密传-<角色名>」双向同步 ==================== */

async function syncPrivateContactToWorldbook(charName, contactObj, enabled) {
  try {
    const wbName = await getPrimaryWorldbookName();
    if (!wbName || typeof getWorldbook !== 'function' || typeof replaceWorldbook !== 'function') return false;
    const entries = await getWorldbook(wbName);
    if (!Array.isArray(entries)) return false;

    const entryTitle = `密传-${charName}`;
    const recentLogs = (contactObj.messages || [])
      .slice(-12)
      .map((m) => `${m.role === 'user' ? '至高神明' : charName}：${m.text}`)
      .join('\n');
    const contentText = `@@private\n<母晶神念密传记录 角色="${charName}">\n${
      contactObj.customBio ? `<补充设定>${contactObj.customBio}</补充设定>\n` : ''
    }<近期私密传讯>\n${recentLogs || '（暂无私密传讯）'}\n</近期私密传讯>\n</母晶神念密传记录>`;

    const existing = entries.find((e) => String(e.name || e.comment || '') === entryTitle);
    if (existing) {
      existing.content = contentText;
      existing.enabled = Boolean(enabled);
      if ('disable' in existing) existing.disable = !enabled;
      await replaceWorldbook(wbName, entries, { render: 'debounced' });
      return true;
    }
    if (typeof createWorldbookEntries === 'function') {
      await createWorldbookEntries(
        wbName,
        [
          {
            name: entryTitle,
            comment: entryTitle,
            content: contentText,
            enabled: Boolean(enabled),
            strategy: { type: 'constant', keys: [charName] },
            position: { type: 'in_chat', depth: 4, order: 178, role: 'system' },
            recursion: { prevent_incoming: true, prevent_outgoing: true },
          },
        ],
        { render: 'debounced' }
      );
      return true;
    }
  } catch (e) {}
  return false;
}

/* ==================== 玩法 D：四大文明动态氛围音轨与音效安全管理器 ==================== */

function createAudioRuntime(prefsRef) {
  let currentBgmKey = '';
  let currentAmbKey = '';
  let htmlBgmEl = null;
  let htmlAmbEl = null;
  const activeSfxEls = new Set();

  function resolveAudioUrl(category, key) {
    const custom = loadCustomAudioUrls();
    const u = String(custom[key] || V3_AUDIO_MANIFEST?.[category]?.[key]?.url || '').trim();
    return /^https:\/\//i.test(u) ? u : '';
  }

  function mapRegionToTracks(stat) {
    const region = String(getVal(stat, '世界.当前区域', '帝都·神陨大皇宫'));
    const subLoc = String(getVal(stat, '世界.具体位置', ''));
    if (/樱院|暖泉|寝阁|酒窖/.test(subLoc)) {
      return { bgm: resolveAudioUrl('bgm', 'bgm_dual_spring') ? 'bgm_dual_spring' : 'bgm_empire', amb: 'amb_palace_incense' };
    }
    if (/大瑶|万云关/.test(region)) return { bgm: 'bgm_east', amb: 'amb_east_bamboo_snow' };
    if (/大树海/.test(region)) return { bgm: 'bgm_south', amb: 'amb_south_night_forest' };
    if (/翡翠潮汐港/.test(region)) return { bgm: 'bgm_west', amb: 'amb_west_harbor_tide' };
    if (/阿兹拉特/.test(region)) return { bgm: 'bgm_north', amb: 'amb_east_bamboo_snow' };
    return { bgm: 'bgm_empire', amb: 'amb_palace_incense' };
  }

  function stopHtmlTracks() {
    if (htmlBgmEl) {
      try { htmlBgmEl.pause(); htmlBgmEl.removeAttribute('src'); } catch (e) {}
      htmlBgmEl = null;
    }
    if (htmlAmbEl) {
      try { htmlAmbEl.pause(); htmlAmbEl.removeAttribute('src'); } catch (e) {}
      htmlAmbEl = null;
    }
    for (const a of Array.from(activeSfxEls)) {
      try { a.pause(); a.removeAttribute('src'); } catch (e) {}
      activeSfxEls.delete(a);
    }
  }

  function teardown() {
    currentBgmKey = '';
    currentAmbKey = '';
    stopHtmlTracks();
    try {
      if (typeof pauseAudio === 'function') {
        pauseAudio('bgm');
        pauseAudio('ambient');
      }
    } catch (e) {}
  }

  function syncSceneAudio(stat, forceClash = false) {
    const prefs = prefsRef();
    if (!prefs.audioEnabled) {
      teardown();
      return;
    }
    const picked = forceClash ? { bgm: 'bgm_divine_clash', amb: currentAmbKey } : mapRegionToTracks(stat || readStat());
    const bgmUrl = picked.bgm ? resolveAudioUrl('bgm', picked.bgm) : '';
    const ambUrl = picked.amb ? resolveAudioUrl('ambient', picked.amb) : '';

    if (bgmUrl && picked.bgm !== currentBgmKey) {
      currentBgmKey = picked.bgm;
      if (typeof playAudio === 'function') {
        try { playAudio('bgm', { url: bgmUrl, volume: prefs.bgmVolume }); } catch (e) {}
      } else {
        if (!htmlBgmEl) {
          htmlBgmEl = new Audio();
          htmlBgmEl.loop = true;
        }
        htmlBgmEl.volume = Math.max(0, Math.min(1, Number(prefs.bgmVolume) || 0.45));
        htmlBgmEl.src = bgmUrl;
        htmlBgmEl.play().catch(() => {});
      }
    } else if (!bgmUrl && currentBgmKey) {
      currentBgmKey = '';
      if (htmlBgmEl) htmlBgmEl.pause();
      try { if (typeof pauseAudio === 'function') pauseAudio('bgm'); } catch (e) {}
    }

    if (ambUrl && picked.amb !== currentAmbKey) {
      currentAmbKey = picked.amb;
      if (typeof playAudio === 'function') {
        try { playAudio('ambient', { url: ambUrl, volume: Math.max(0.1, prefs.bgmVolume * 0.75) }); } catch (e) {}
      } else {
        if (!htmlAmbEl) {
          htmlAmbEl = new Audio();
          htmlAmbEl.loop = true;
        }
        htmlAmbEl.volume = Math.max(0, Math.min(1, (Number(prefs.bgmVolume) || 0.45) * 0.7));
        htmlAmbEl.src = ambUrl;
        htmlAmbEl.play().catch(() => {});
      }
    }
  }

  function playSfx(sfxKey) {
    const prefs = prefsRef();
    if (!prefs.audioEnabled) return;
    const url = resolveAudioUrl('sfx', sfxKey);
    if (!url) return;
    try {
      const a = new Audio(url);
      a.volume = Math.max(0, Math.min(1, Number(prefs.sfxVolume) || 0.65));
      activeSfxEls.add(a);
      a.addEventListener('ended', () => activeSfxEls.delete(a));
      a.addEventListener('error', () => activeSfxEls.delete(a));
      a.play().catch(() => activeSfxEls.delete(a));
    } catch (e) {}
  }

  return {
    resolveAudioUrl,
    syncSceneAudio,
    playSfx,
    teardown,
    getCurrentTrackKeys: () => ({ bgm: currentBgmKey, amb: currentAmbKey }),
  };
}

/* ==================== UI 样式与主控制器 ==================== */

const V33_CSS = `
#${V33_ORB_ID} {
  position: fixed;
  right: 18px;
  bottom: 92px;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: radial-gradient(circle at 32% 28%, #2e2240, #0d0a14 76%);
  border: 2px solid #e2b857;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.62), 0 0 14px rgba(226, 184, 87, 0.28);
  color: #f8dfa1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: grab;
  z-index: 9992;
  user-select: none;
  touch-action: none;
  font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
  transition: transform 0.16s ease, box-shadow 0.16s ease;
}
#${V33_ORB_ID}:hover { transform: scale(1.06); box-shadow: 0 8px 24px rgba(0,0,0,0.7), 0 0 18px rgba(244,114,182,0.45); }
#${V33_ORB_ID}.is-dragging { cursor: grabbing; transform: scale(1.08); transition: none; }
#${V33_ORB_ID} .orb-ico { font-size: 20px; line-height: 1; }
#${V33_ORB_ID} .orb-txt { font-size: 9.5px; font-weight: 700; letter-spacing: 0.5px; margin-top: 2px; color: #f6d58e; }

#${V33_PANEL_ID} {
  position: fixed;
  right: 18px;
  bottom: 24px;
  width: min(344px, calc(100vw - 20px));
  height: min(620px, calc(100vh - 40px));
  border-radius: 32px;
  background: linear-gradient(165deg, #120e1c 0%, #1b1429 55%, #0e0b16 100%);
  border: 2px solid rgba(226, 184, 87, 0.72);
  box-shadow: 0 18px 46px rgba(0, 0, 0, 0.78), inset 0 0 0 1px rgba(255, 236, 179, 0.14);
  color: #f3ead8;
  z-index: 10020;
  display: none;
  flex-direction: column;
  overflow: hidden;
  font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
}
#${V33_PANEL_ID}.is-open { display: flex; }
.v33-p-head {
  padding: 12px 16px 10px;
  background: linear-gradient(90deg, #1b1328, #2c1d3d, #181124);
  border-bottom: 1px solid rgba(226, 184, 87, 0.35);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.v33-p-title { font-size: 13.5px; font-weight: 700; color: #f5d68a; letter-spacing: 0.6px; }
.v33-min-btn {
  width: 30px; height: 30px; border-radius: 50%;
  border: 1px solid rgba(226,184,87,0.45); background: rgba(0,0,0,0.35);
  color: #f5d68a; cursor: pointer; font-weight: 700; font-size: 14px;
}
.v33-tabs {
  display: grid; grid-template-columns: repeat(3, 1fr);
  background: #0d0a14; border-bottom: 1px solid rgba(226,184,87,0.25);
}
.v33-tab {
  padding: 8px 4px; border: none; background: transparent;
  color: #a99bb8; font-size: 12px; font-weight: 600; cursor: pointer;
  border-bottom: 2px solid transparent;
}
.v33-tab.active { color: #f7d98c; border-bottom-color: #f472b6; background: rgba(244,114,182,0.08); }
.v33-body { flex: 1; min-height: 0; display: flex; flex-direction: column; padding: 10px 12px; overflow-y: auto; gap: 8px; }
.v33-row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.v33-sel, .v33-inp {
  background: #0b0812; color: #f3ead8; border: 1px solid rgba(226,184,87,0.42);
  border-radius: 8px; padding: 6px 9px; font-size: 12px; box-sizing: border-box;
}
.v33-btn {
  background: linear-gradient(135deg, #2b1e3d, #1c1429);
  color: #f5d68a; border: 1px solid rgba(226,184,87,0.48);
  border-radius: 8px; padding: 6px 10px; font-size: 11.8px; font-weight: 600;
  cursor: pointer;
}
.v33-btn:hover { background: rgba(226,184,87,0.22); }
.v33-btn.pink { background: linear-gradient(135deg, #6b1846, #3e1130); border-color: rgba(244,114,182,0.6); color: #ffe4ef; }
.v33-chat-stream {
  flex: 1; min-height: 220px; max-height: 330px; overflow-y: auto;
  background: rgba(7, 5, 12, 0.66); border: 1px solid rgba(226,184,87,0.22);
  border-radius: 12px; padding: 9px; display: flex; flex-direction: column; gap: 8px;
}
.v33-msg { max-width: 86%; padding: 7px 10px; border-radius: 11px; font-size: 12.2px; line-height: 1.55; word-break: break-word; }
.v33-msg.user { align-self: flex-end; background: linear-gradient(135deg, #4b1d3f, #2d1436); border: 1px solid rgba(244,114,182,0.45); color: #fdf2f8; }
.v33-msg.npc { align-self: flex-start; background: rgba(26, 21, 39, 0.95); border: 1px solid rgba(226,184,87,0.38); color: #f3ead8; }
.v33-chip {
  padding: 3px 8px; border-radius: 99px; font-size: 11px;
  background: rgba(226,184,87,0.12); border: 1px solid rgba(226,184,87,0.34);
  color: #f3d796; cursor: pointer;
}

#${V33_MODAL_ID} {
  position: fixed; inset: 0; z-index: 10060;
  background: rgba(5, 4, 10, 0.82);
  display: none; align-items: center; justify-content: center; padding: 14px;
  font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
}
#${V33_MODAL_ID}.is-open { display: flex; }
.v33-m-card {
  width: min(920px, 100%); max-height: min(88vh, 860px);
  background: linear-gradient(160deg, #130f1e, #1b152a);
  border: 1.5px solid #deb349; border-radius: 14px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.85);
  color: #f3ead8; display: flex; flex-direction: column; overflow: hidden;
}
.v33-m-head {
  padding: 12px 16px; background: #0e0b16; border-bottom: 1px solid rgba(222,179,73,0.35);
  display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
}
.v33-m-body { flex: 1; overflow-y: auto; padding: 14px 18px; }
.v33-act-item {
  display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
  padding: 9px 12px; margin-bottom: 7px; border-radius: 9px;
  background: rgba(255,255,255,0.04); border: 1px solid rgba(222,179,73,0.25);
}
.v33-reader-page {
  max-width: 760px; margin: 0 auto; padding: 24px 26px; border-radius: 10px; line-height: 1.95;
  font-family: "Noto Serif SC", "STZhongsong", "Songti SC", Georgia, serif;
}
.v33-reader-page[data-rtheme="parchment"] { background: #f8efd9; color: #261d11; border: 1px solid #c9a353; }
.v33-reader-page[data-rtheme="night"] { background: #101322; color: #e2e8f0; border: 1px solid rgba(148,163,184,0.28); }
.v33-reader-page[data-rtheme="ink"] { background: #f3f4f6; color: #1e293b; border: 1px solid #cbd5e1; }
.v33-reader-page p { text-indent: 2em; margin: 11px 0; text-align: justify; }
.v33-reader-chap {
  text-indent: 0 !important; font-weight: 700; font-size: 0.92em;
  padding: 6px 10px; margin: 18px 0 10px; border-left: 3px solid #c59626;
  background: rgba(197,150,38,0.12); border-radius: 0 6px 6px 0;
}
@media (prefers-reduced-motion: reduce) {
  #${V33_ORB_ID} { transition: none !important; }
}
`;

function initChronicleAndCommunicator() {
  const doc = getHostDoc();
  const win = getHostWin();
  let prefs = loadPrefs();
  let scopeId = getChatScopeId();
  let chatData = loadChatData(scopeId);
  let sendingPrivate = false;
  let sendingRumor = false;
  let panelOpen = false;

  const audioRuntime = createAudioRuntime(() => prefs);

  function ensureCss() {
    let st = doc.getElementById(V33_STYLE_ID);
    if (!st) {
      st = doc.createElement('style');
      st.id = V33_STYLE_ID;
      doc.head.appendChild(st);
    }
    st.textContent = V33_CSS;
  }

  function refreshScope() {
    const next = getChatScopeId();
    if (next !== scopeId) {
      scopeId = next;
      chatData = loadChatData(scopeId);
    }
  }

  function getAvailableRoster(stat) {
    const npcs = getVal(stat, 'NPC状态', {}) || {};
    const all27 = Object.keys(FACTION_VOICE_HINTS);
    const customNames = Object.keys(chatData.contacts || {}).filter((k) => !all27.includes(k));
    const ordered = [
      ...Object.keys(npcs).filter((k) => npcs[k]?.是否彻底臣服 === '是' || Number(npcs[k]?.堕落值 || 0) >= 80),
      ...Object.keys(npcs).filter((k) => !(npcs[k]?.是否彻底臣服 === '是' || Number(npcs[k]?.堕落值 || 0) >= 80)),
      ...customNames,
      ...all27.filter((k) => !npcs[k]),
    ];
    return Array.from(new Set(ordered));
  }

  function ensureContactRecord(name) {
    if (!chatData.contacts[name]) {
      chatData.contacts[name] = { customBio: '', syncToMain: false, messages: [] };
    }
    return chatData.contacts[name];
  }

  /* ---------- 悬浮球与星盘玉简小手机面板 ---------- */
  function clampOrbIntoViewport(orb) {
    if (!orb || prefs.orbX === null || prefs.orbY === null) return;
    const vw = win.innerWidth || 390;
    const vh = win.innerHeight || 720;
    const nx = Math.max(8, Math.min(vw - 64, Number(prefs.orbX) || 8));
    const ny = Math.max(8, Math.min(vh - 64, Number(prefs.orbY) || 8));
    orb.style.left = `${nx}px`;
    orb.style.top = `${ny}px`;
    orb.style.right = 'auto';
    orb.style.bottom = 'auto';
  }

  function ensureFloatingOrb() {
    ensureCss();
    let orb = doc.getElementById(V33_ORB_ID);
    if (!orb) {
      orb = doc.createElement('div');
      orb.id = V33_ORB_ID;
      orb.setAttribute('role', 'button');
      orb.setAttribute('tabindex', '0');
      orb.setAttribute('title', '打开「母晶神念玉简」（支持拖拽位置）');
      orb.innerHTML = `<span class="orb-ico">🔮</span><span class="orb-txt">神念玉简</span>`;

      let dragging = false;
      let moved = false;
      let sx = 0, sy = 0, ox = 0, oy = 0;

      orb.addEventListener('pointerdown', (e) => {
        if (e.button && e.button !== 0) return;
        dragging = true;
        moved = false;
        sx = e.clientX;
        sy = e.clientY;
        const r = orb.getBoundingClientRect();
        ox = r.left;
        oy = r.top;
        orb.setPointerCapture?.(e.pointerId);
      });

      orb.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dx = e.clientX - sx;
        const dy = e.clientY - sy;
        // Poaries β3-7 规格：移动超过 4px 判定为拖拽不展开，<=4px 判定点击
        if (Math.hypot(dx, dy) > 4) {
          moved = true;
          orb.classList.add('is-dragging');
          const vw = win.innerWidth || 390;
          const vh = win.innerHeight || 720;
          const nl = Math.max(8, Math.min(vw - orb.offsetWidth - 8, ox + dx));
          const nt = Math.max(8, Math.min(vh - orb.offsetHeight - 8, oy + dy));
          orb.style.left = `${Math.round(nl)}px`;
          orb.style.top = `${Math.round(nt)}px`;
          orb.style.right = 'auto';
          orb.style.bottom = 'auto';
          prefs.orbX = Math.round(nl);
          prefs.orbY = Math.round(nt);
        }
      });

      const endDrag = (e) => {
        if (!dragging) return;
        dragging = false;
        orb.classList.remove('is-dragging');
        if (orb.hasPointerCapture?.(e.pointerId)) orb.releasePointerCapture(e.pointerId);
        if (moved) savePrefs(prefs);
        else toggleCommunicator();
      };
      orb.addEventListener('pointerup', endDrag);
      orb.addEventListener('pointercancel', endDrag);
      orb.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleCommunicator();
        }
      });

      doc.body.appendChild(orb);
    }
    orb.style.display = prefs.showCommOrb ? 'flex' : 'none';
    clampOrbIntoViewport(orb);
  }

  function ensurePanelEl() {
    ensureCss();
    let el = doc.getElementById(V33_PANEL_ID);
    if (!el) {
      el = doc.createElement('div');
      el.id = V33_PANEL_ID;
      doc.body.appendChild(el);
    }
    return el;
  }

  async function sendPrivateTelepathy(charName, userText) {
    const clean = String(userText || '').trim();
    if (!clean || sendingPrivate) return;
    if (typeof generateRaw !== 'function') {
      showHostToast('当前处于离线预览环境，请在 SillyTavern 内使用神念密传实时对话。');
      return;
    }
    sendingPrivate = true;
    const stat = readStat();
    const npc = getVal(stat, ['NPC状态', charName], null);
    const contact = ensureContactRecord(charName);
    contact.messages.push({ role: 'user', text: clean, time: getVal(stat, '世界.当前时段', '此刻') });
    saveChatData(scopeId, chatData);
    renderCommunicator();

    try {
      const corr = Number(npc?.堕落值 ?? 50);
      const done = npc?.是否彻底臣服 === '是' || corr >= 80;
      const stage = npc?.堕落阶段 || (done ? '彻底臣服' : '博弈拉锯');
      const voice = FACTION_VOICE_HINTS[charName] || contact.customBio || '贴合其身份与阵营腔调';
      const styleLock = COMM_CHAR_REGISTER[charName] || COMM_DEFAULT_WEST_REG;
      const recentMainActs = collectAllChronicleActs().slice(-4).map((a) => a.sum).join('；');
      const historyTxt = contact.messages.slice(-8).map((m) => `${m.role === 'user' ? '至高神明' : charName}：${m.text}`).join('\n');

      const prompt = [
        `你现在扮演Innerworld中的角色「${charName}」，正在通过跨空法器【母晶神念玉简】与至高神明（玩家）进行私密单线传讯。`,
        `- 角色语系与人设锚点：${voice}。${contact.customBio ? '补充设定：' + contact.customBio : ''}`,
        `- 【文风绝对隔离铁律】：本条回应的微动作描写与对白必须 100% 严格遵循「${styleLock}」，绝不允许跨文明串味！`,
        `- 当前实时状态：位置「${npc?.当前位置 || '各自驻地'}」｜堕落值 ${corr}%（${stage}，${done ? '已倾心臣服眷属轨' : '尚未彻底臣服，须严守当前心防分寸'}）｜情欲 ${npc?.情欲值 ?? 15}%｜衣着「${npc?.衣着 || '常规服饰'}」。`,
        recentMainActs ? `- 近期主线大势背景：${recentMainActs}` : '',
        `- 历史玉简传讯：\n${historyTxt}`,
        `请直接输出「${charName}」通过神念玉简发回的一条回应（70～150字，可含极简神态微动作如（指尖轻颤着抚过玉简）与直接回话，不要输出任何XML标签、不要输出选项或变量块）：`,
      ].filter(Boolean).join('\n');

      const reply = await generateRaw({
        user_input: prompt,
        ordered_prompts: ['user_input'],
        max_chat_history: 0,
      });
      const cleanReply = String(reply || '').replace(/<\/?[a-z_]+[^>]*>/gi, '').trim() || '（玉简微光轻闪，似乎正羞窘得不知如何回禀……）';
      contact.messages.push({ role: 'npc', text: cleanReply, time: getVal(stat, '世界.当前时段', '此刻') });
      saveChatData(scopeId, chatData);
      if (contact.syncToMain) {
        await syncPrivateContactToWorldbook(charName, contact, true);
      }
    } catch (err) {
      showHostToast('神念传讯受阻，请检查当前模型 API 连接。');
    } finally {
      sendingPrivate = false;
      renderCommunicator();
    }
  }

  async function refreshSpyRumors() {
    if (sendingRumor) return;
    if (typeof generateRaw !== 'function') {
      showHostToast('请在 SillyTavern 内调用暗夜司实时密报生成。');
      return;
    }
    sendingRumor = true;
    renderCommunicator();
    try {
      const stat = readStat();
      const fronts = getVal(stat, '四方战线', {});
      const acts = collectAllChronicleActs().slice(-4).map((a) => a.sum).join('；');
      const prompt = `你是帝国暗夜情报大臣「卡蜜拉·冯·卡斯坦因」麾下的暗夜密探网。根据当前局势（焦点战线：${fronts.当前焦点战线 || '四方博弈'}；近期大事：${acts || '神明临朝'}），用简练生动的西幻谍报与江湖八卦笔触，生成3条四方最新秘闻（每条45~75字，分别涉及帝国内政/后宫争宠、东州剑阁/圣女殿、南境树海或西海商盟，每行以「• 」开头，不要输出多余前缀或XML）：`;
      const res = await generateRaw({ user_input: prompt, ordered_prompts: ['user_input'], max_chat_history: 0 });
      const lines = String(res || '')
        .split(/\r?\n/)
        .map((l) => l.replace(/^[•\-\d\.\s]+/, '').trim())
        .filter((l) => l.length >= 10)
        .slice(0, 4);
      if (lines.length) {
        chatData.rumors = lines;
        saveChatData(scopeId, chatData);
      }
    } catch (e) {
      showHostToast('暗夜密探传讯超时。');
    } finally {
      sendingRumor = false;
      renderCommunicator();
    }
  }

  function renderCommunicator() {
    refreshScope();
    const panel = ensurePanelEl();
    if (!panelOpen) {
      panel.classList.remove('is-open');
      return;
    }
    panel.classList.add('is-open');

    const stat = readStat();
    const roster = getAvailableRoster(stat);
    if (!chatData.activeContact || !roster.includes(chatData.activeContact)) {
      chatData.activeContact = roster[0] || '阿斯特蕾亚';
    }
    const target = chatData.activeContact;
    const npc = getVal(stat, ['NPC状态', target], null);
    const contact = ensureContactRecord(target);
    const npcsObj = getVal(stat, 'NPC状态', {}) || {};

    let bodyHtml = '';
    if (chatData.activeTab === 'chat') {
      const corr = Number(npc?.堕落值 ?? 0);
      const done = npc?.是否彻底臣服 === '是' || corr >= 80;
      const statusBadge = npc ? `${done ? '👑已臣服' : '⚔️博弈中'} · 堕${corr}% 欲${Number(npc.情欲值 || 0)}%` : '📜名录直连';
      bodyHtml = `
        <div class="v33-row">
          <select class="v33-sel" id="v33-contact-sel" style="flex:1;min-width:130px;">
            ${roster
              .map((n) => {
                const d = npcsObj[n];
                const tag = d ? (d.是否彻底臣服 === '是' || Number(d.堕落值 || 0) >= 80 ? '👑' : '✦') : '◇';
                return `<option value="${esc(n)}" ${n === target ? 'selected' : ''}>${tag} ${esc(n)}</option>`;
              })
              .join('')}
          </select>
          <button type="button" class="v33-btn" id="v33-add-contact" title="手填或AI生成新建密传联系人">＋建联</button>
        </div>
        <div class="v33-row" style="justify-content:space-between;font-size:11.3px;color:#d6c6e1;background:rgba(255,255,255,0.04);padding:5px 8px;border-radius:8px;">
          <span>${esc(statusBadge)}</span>
          <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;" title="开启后将私聊记录写入世界书 @D4，主线剧情 AI 将知晓你们的私密约定！">
            <input type="checkbox" id="v33-sync-main" ${contact.syncToMain ? 'checked' : ''}>
            <span style="color:${contact.syncToMain ? '#6ee7b7' : '#a99bb8'};">🎛️ 主线感知</span>
          </label>
        </div>
        <div class="v33-chat-stream" id="v33-chat-stream">
          ${
            contact.messages.length
              ? contact.messages
                  .map((m) => `<div class="v33-msg ${m.role === 'user' ? 'user' : 'npc'}">${esc(m.text)}</div>`)
                  .join('')
              : `<div style="color:#9488a6;font-size:11.8px;text-align:center;margin:auto 0;">✨ 母晶谐振已锁定「${esc(target)}」<br>可随时跨空私聊调情、安抚醋意或下达暗令，不推进主线楼层。</div>`
          }
          ${sendingPrivate ? `<div class="v33-msg npc" style="opacity:0.75;">🔮 玉简星纹闪烁，正在感应「${esc(target)}」回音……</div>` : ''}
        </div>
        <div class="v33-row">
          <span class="v33-chip" data-qmsg="今夜政务毕后，孤准你独自入内堂侍奉。">🕯️ 传召侍寝</span>
          <span class="v33-chip" data-qmsg="莫要吃旁人飞醋，孤心里自有你的位置。">💗 安抚醋意</span>
          <span class="v33-chip" data-qmsg="速将你驻地近期的暗线异动密报于孤。">🕊️ 垂询密报</span>
          ${contact.messages.length ? `<span class="v33-chip" id="v33-clear-chat" style="color:#fda4af;">🗑️ 清空</span>` : ''}
        </div>
        <div class="v33-row" style="margin-top:auto;">
          <input type="text" class="v33-inp" id="v33-msg-inp" style="flex:1;" placeholder="向 ${esc(target)} 降下私密神念……">
          <button type="button" class="v33-btn pink" id="v33-msg-send" ${sendingPrivate ? 'disabled' : ''}>传讯</button>
        </div>
      `;
    } else if (chatData.activeTab === 'rumor') {
      const offscreenNotes = Object.entries(npcsObj)
        .filter(([, d]) => d && d.后台动态 && d.后台动态 !== '暂无后台行动')
        .slice(0, 8);
      bodyHtml = `
        <div class="v33-row" style="justify-content:space-between;">
          <strong style="font-size:12.5px;color:#f5d68a;">🦇 卡蜜拉暗夜司 · 四方实时密报流</strong>
          <button type="button" class="v33-btn pink" id="v33-gen-rumor" ${sendingRumor ? 'disabled' : ''}>${sendingRumor ? '刺探中…' : '🕊️ 刷新秘闻'}</button>
        </div>
        <div style="font-size:11.8px;color:#e5d8f0;background:rgba(0,0,0,0.35);border:1px solid rgba(226,184,87,0.28);border-radius:10px;padding:9px;line-height:1.6;">
          <div style="color:#f472b6;font-weight:700;margin-bottom:4px;">📡 泛大陆焦点：${esc(getVal(stat, '世界.势力局势.最新情报', '四方暗流涌动'))}</div>
          ${
            chatData.rumors.length
              ? chatData.rumors.map((r) => `<div style="margin-top:6px;padding-top:6px;border-top:1px dashed rgba(255,255,255,0.1);">• ${esc(r)}</div>`).join('')
              : `<div style="color:#9c8fb0;font-size:11.3px;">点右上角「🕊️ 刷新秘闻」可随时差遣暗夜密探刺探四方后宫与敌境最新八卦。</div>`
          }
        </div>
        <div style="font-size:12px;font-weight:700;color:#f5d68a;margin-top:4px;">🔮 众女后台动态追踪（${offscreenNotes.length}）</div>
        <div style="display:flex;flex-direction:column;gap:6px;">
          ${
            offscreenNotes.length
              ? offscreenNotes
                  .map(([n, d]) => `<div style="padding:7px 9px;border-radius:8px;background:rgba(255,255,255,0.04);border:1px solid rgba(226,184,87,0.2);font-size:11.6px;"><b style="color:#fde68a;">${esc(n)}</b> <small style="color:#9ca3af;">(${esc(d.当前位置 || '')})</small>：${esc(d.后台动态)}</div>`)
                  .join('')
              : '<div style="font-size:11.5px;color:#9488a6;">暂无额外离场动态。</div>'
          }
        </div>
      `;
    } else {
      const acts = collectAllChronicleActs();
      const customAudio = loadCustomAudioUrls();
      const configuredAudioCnt = Object.values(customAudio).filter(Boolean).length;
      bodyHtml = `
        <div style="padding:10px;border-radius:11px;background:rgba(226,184,87,0.08);border:1px solid rgba(226,184,87,0.34);">
          <div style="font-weight:700;color:#f7d98c;font-size:12.8px;margin-bottom:6px;">📜 帝国圣典编年史（已录 ${acts.length} 幕）</div>
          <div style="font-size:11.5px;color:#d6cae0;line-height:1.55;margin-bottom:8px;">支持任意历史楼层一键 <code>/branch-create</code> 平行分支读档、纯享实体书小说阅读模式与百轮长档防失忆大总结。</div>
          <div class="v33-row">
            <button type="button" class="v33-btn pink" id="v33-open-chronicle">📜 编年史与分支读档</button>
            <button type="button" class="v33-btn" id="v33-open-reader">📖 纯享小说阅读器</button>
          </div>
        </div>

        <div style="padding:10px;border-radius:11px;background:rgba(255,255,255,0.04);border:1px solid rgba(226,184,87,0.26);">
          <div class="v33-row" style="justify-content:space-between;margin-bottom:6px;">
            <strong style="font-size:12.6px;color:#f7d98c;">🎵 四方文明动态氛围音轨</strong>
            <label style="display:inline-flex;align-items:center;gap:5px;font-size:11.5px;cursor:pointer;">
              <input type="checkbox" id="v33-audio-toggle" ${prefs.audioEnabled ? 'checked' : ''}>
              <span style="color:${prefs.audioEnabled ? '#6ee7b7' : '#a99bb8'};">${prefs.audioEnabled ? '已开启' : '默认静音'}</span>
            </label>
          </div>
          <div style="font-size:11.3px;color:#bdb0cc;line-height:1.5;margin-bottom:6px;">
            按区域自动淡入帝都/东州/南境/西海/双修/破阵音轨，切卡自动销毁零串音（当前已挂载自定义音频直链：${configuredAudioCnt} 条）。
          </div>
          <div class="v33-row" style="font-size:11.3px;">
            <span>BGM音量</span>
            <input type="range" id="v33-bgm-vol" min="0" max="100" value="${Math.round((prefs.bgmVolume || 0.45) * 100)}" style="flex:1;">
            <button type="button" class="v33-btn" id="v33-open-audio-cfg">⚙️ 填入音频链接</button>
          </div>
        </div>

        <div class="v33-row" style="justify-content:space-between;padding:4px 2px;font-size:11.3px;color:#a99bb8;">
          <label style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
            <input type="checkbox" id="v33-orb-vis" ${prefs.showCommOrb ? 'checked' : ''}>
            <span>显示右侧「神念玉简」悬浮球</span>
          </label>
        </div>
      `;
    }

    panel.innerHTML = `
      <div class="v33-p-head">
        <div>
          <div class="v33-p-title">🔮 母晶神念玉简 · 四方密传</div>
          <div style="font-size:10.5px;color:#b8a9c9;">跨空私聊 · 暗夜谍报 · 圣典读档与音律</div>
        </div>
        <button type="button" class="v33-min-btn" id="v33-min-btn" title="收起回悬浮球">—</button>
      </div>
      <div class="v33-tabs">
        <button type="button" class="v33-tab ${chatData.activeTab === 'chat' ? 'active' : ''}" data-v33-tab="chat">💌 神念密传</button>
        <button type="button" class="v33-tab ${chatData.activeTab === 'rumor' ? 'active' : ''}" data-v33-tab="rumor">🕊️ 暗夜密报</button>
        <button type="button" class="v33-tab ${chatData.activeTab === 'hub' ? 'active' : ''}" data-v33-tab="hub">📜 圣典/音律</button>
      </div>
      <div class="v33-body">${bodyHtml}</div>
    `;

    const stream = panel.querySelector('#v33-chat-stream');
    if (stream) stream.scrollTop = stream.scrollHeight;

    panel.querySelector('#v33-min-btn')?.addEventListener('click', () => {
      panelOpen = false;
      renderCommunicator();
    });
    panel.querySelectorAll('[data-v33-tab]').forEach((b) => {
      b.addEventListener('click', () => {
        chatData.activeTab = b.getAttribute('data-v33-tab');
        saveChatData(scopeId, chatData);
        renderCommunicator();
      });
    });
    panel.querySelector('#v33-contact-sel')?.addEventListener('change', (e) => {
      chatData.activeContact = e.target.value;
      saveChatData(scopeId, chatData);
      renderCommunicator();
    });
    panel.querySelector('#v33-sync-main')?.addEventListener('change', async (e) => {
      contact.syncToMain = Boolean(e.target.checked);
      saveChatData(scopeId, chatData);
      const ok = await syncPrivateContactToWorldbook(target, contact, contact.syncToMain);
      showHostToast(
        contact.syncToMain
          ? `已开启「${target}」主线感知${ok ? '（已同步至世界书 @D4）' : ''}！`
          : `已关闭「${target}」主线感知，私聊保持独立零Token消耗。`
      );
      renderCommunicator();
    });
    panel.querySelector('#v33-add-contact')?.addEventListener('click', () => openNewContactModal());
    panel.querySelectorAll('[data-qmsg]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const inp = panel.querySelector('#v33-msg-inp');
        if (inp) {
          inp.value = chip.getAttribute('data-qmsg') || '';
          inp.focus();
        }
      });
    });
    panel.querySelector('#v33-clear-chat')?.addEventListener('click', async () => {
      contact.messages = [];
      saveChatData(scopeId, chatData);
      if (contact.syncToMain) await syncPrivateContactToWorldbook(target, contact, false);
      renderCommunicator();
    });
    const doSend = () => {
      const inp = panel.querySelector('#v33-msg-inp');
      if (inp && inp.value.trim()) sendPrivateTelepathy(target, inp.value.trim());
    };
    panel.querySelector('#v33-msg-send')?.addEventListener('click', doSend);
    panel.querySelector('#v33-msg-inp')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        doSend();
      }
    });
    panel.querySelector('#v33-gen-rumor')?.addEventListener('click', refreshSpyRumors);
    panel.querySelector('#v33-open-chronicle')?.addEventListener('click', () => openChronicleModal('timeline'));
    panel.querySelector('#v33-open-reader')?.addEventListener('click', () => openChronicleModal('reader'));
    panel.querySelector('#v33-open-audio-cfg')?.addEventListener('click', () => openChronicleModal('audio'));
    panel.querySelector('#v33-audio-toggle')?.addEventListener('change', (e) => {
      prefs.audioEnabled = Boolean(e.target.checked);
      savePrefs(prefs);
      audioRuntime.syncSceneAudio(stat);
      renderCommunicator();
    });
    panel.querySelector('#v33-bgm-vol')?.addEventListener('input', (e) => {
      prefs.bgmVolume = Math.max(0, Math.min(1, Number(e.target.value) / 100));
      savePrefs(prefs);
      audioRuntime.syncSceneAudio(stat);
    });
    panel.querySelector('#v33-orb-vis')?.addEventListener('change', (e) => {
      prefs.showCommOrb = Boolean(e.target.checked);
      savePrefs(prefs);
      ensureFloatingOrb();
    });
  }

  function toggleCommunicator(forceTab = '') {
    if (forceTab) {
      chatData.activeTab = forceTab;
      saveChatData(scopeId, chatData);
      panelOpen = true;
    } else {
      panelOpen = !panelOpen;
    }
    renderCommunicator();
  }

  /* ---------- 新建联系人弹窗（支持手填 & AI 自动补全） ---------- */
  function openNewContactModal() {
    const modal = ensureFullModalEl();
    modal.innerHTML = `
      <div class="v33-m-card" style="max-width:500px;">
        <div class="v33-m-head">
          <strong style="color:#f5d68a;">➕ 铭刻新神念密传联系人（支持手填或 AI 补全）</strong>
          <button type="button" class="v33-btn" data-m-close>✕ 关闭</button>
        </div>
        <div class="v33-m-body" style="display:flex;flex-direction:column;gap:10px;">
          <input type="text" class="v33-inp" id="nc-name" placeholder="角色姓名（必填，如：林素衣 / 某位新邂逅女修）">
          <textarea class="v33-inp" id="nc-bio" rows="4" placeholder="角色身份、性格腔调与与你的关系简述（可只写一句话，点下方『AI扩写人设』自动补全）"></textarea>
          <div class="v33-row" style="justify-content:flex-end;">
            <button type="button" class="v33-btn" id="nc-ai-fill">✨ AI 自动补全设定</button>
            <button type="button" class="v33-btn pink" id="nc-save">💾 存入神念名录</button>
          </div>
        </div>
      </div>`;
    modal.classList.add('is-open');
    modal.querySelector('[data-m-close]')?.addEventListener('click', () => modal.classList.remove('is-open'));
    modal.querySelector('#nc-ai-fill')?.addEventListener('click', async () => {
      const nm = modal.querySelector('#nc-name')?.value.trim();
      const seed = modal.querySelector('#nc-bio')?.value.trim();
      if (!nm || typeof generateRaw !== 'function') {
        showHostToast('请先填写姓名（需在 SillyTavern 内调用 AI 补全）。');
        return;
      }
      showHostToast('正在由 AI 凝练角色密传设定……');
      try {
        const res = await generateRaw({
          user_input: `为Innerworld角色「${nm}」生成一段80字以内的精炼人设与说话腔调锚点（参考线索：${seed || '新结识女性角色'}），纯文本输出：`,
          ordered_prompts: ['user_input'],
          max_chat_history: 0,
        });
        if (res) modal.querySelector('#nc-bio').value = String(res).trim();
      } catch (e) {}
    });
    modal.querySelector('#nc-save')?.addEventListener('click', () => {
      const nm = modal.querySelector('#nc-name')?.value.trim();
      const bio = modal.querySelector('#nc-bio')?.value.trim();
      if (!nm) return;
      const rec = ensureContactRecord(nm);
      rec.customBio = bio;
      chatData.activeContact = nm;
      saveChatData(scopeId, chatData);
      modal.classList.remove('is-open');
      panelOpen = true;
      renderCommunicator();
      showHostToast(`已将「${nm}」镌刻入母晶神念名录！`);
    });
  }

  /* ---------- 全屏圣典编年史 / 分支读档 / 纯享小说阅读器 / 音频直链配置 ---------- */
  function ensureFullModalEl() {
    ensureCss();
    let m = doc.getElementById(V33_MODAL_ID);
    if (!m) {
      m = doc.createElement('div');
      m.id = V33_MODAL_ID;
      m.addEventListener('click', (e) => {
        if (e.target === m) m.classList.remove('is-open');
      });
      doc.body.appendChild(m);
    }
    return m;
  }

  function openChronicleModal(initialMode = 'timeline') {
    refreshScope();
    const modal = ensureFullModalEl();
    let mode = initialMode; // 'timeline' | 'reader' | 'compress' | 'audio'

    const renderModal = () => {
      const acts = collectAllChronicleActs();
      let contentHtml = '';

      if (mode === 'timeline') {
        contentHtml = `
          <div class="v33-row" style="justify-content:space-between;margin-bottom:10px;">
            <span style="font-size:12.3px;color:#d6cae0;">共归档 <b>${acts.length}</b> 幕历史节点。点「🌿 开启平行分支」可在任意节点无损回溯剧情与 MVU 变量！</span>
            <button type="button" class="v33-btn" id="chr-sync-wb">🔄 同步至世界书 #407</button>
          </div>
          ${
            chatData.compressedChronicle
              ? `<div style="padding:10px 12px;margin-bottom:10px;border-radius:9px;background:rgba(226,184,87,0.12);border:1px solid rgba(226,184,87,0.45);font-size:12.3px;line-height:1.6;"><strong style="color:#fde68a;">📜 前卷史诗大总结：</strong>${esc(chatData.compressedChronicle)}</div>`
              : ''
          }
          ${
            acts.length
              ? acts
                  .slice()
                  .reverse()
                  .map(
                    (a) => `
                  <div class="v33-act-item">
                    <div style="flex:1;min-width:220px;">
                      <div style="font-size:11.3px;color:#f5d68a;font-weight:700;">第 ${a.actNo} 幕 · 楼层 #${a.floorId} ｜ ${esc(a.scene)}</div>
                      <div style="font-size:12.6px;color:#f3ead8;margin-top:2px;">${esc(a.sum)}</div>
                    </div>
                    <button type="button" class="v33-btn pink" data-branch-floor="${a.floorId}" data-branch-act="${a.actNo}">🌿 在此幕开分支读档</button>
                  </div>`
                  )
                  .join('')
              : '<div style="padding:24px;text-align:center;color:#9c8fb0;">当前会话尚无已归档剧情幕次。</div>'
          }
        `;
      } else if (mode === 'reader') {
        contentHtml = `
          <div class="v33-row" style="justify-content:space-between;margin-bottom:12px;">
            <div class="v33-row">
              <span style="font-size:12px;color:#cbbcd8;">纸张主题：</span>
              <button type="button" class="v33-chip" data-rtheme-pick="parchment">📜 暖金羊皮</button>
              <button type="button" class="v33-chip" data-rtheme-pick="night">🌙 极夜护眼</button>
              <button type="button" class="v33-chip" data-rtheme-pick="ink">📖 素笺水墨</button>
            </div>
            <div class="v33-row">
              <button type="button" class="v33-chip" data-rfont="-1">A-</button>
              <span style="font-size:11.5px;">${prefs.readerFontSize}px</span>
              <button type="button" class="v33-chip" data-rfont="1">A+</button>
            </div>
          </div>
          <div class="v33-reader-page" data-rtheme="${esc(prefs.readerTheme)}" style="font-size:${Number(prefs.readerFontSize) || 16}px;">
            ${
              acts.length
                ? acts
                    .map(
                      (a) =>
                        `<div class="v33-reader-chap">第 ${a.actNo} 幕 · ${esc(a.scene)}</div>` +
                        a.prose
                          .split(/\n+/)
                          .map((p) => p.trim())
                          .filter(Boolean)
                          .map((p) => `<p>${esc(p)}</p>`)
                          .join('')
                    )
                    .join('')
                : '<p>暂无可阅读的正文楼层。</p>'
            }
          </div>
        `;
      } else if (mode === 'compress') {
        const maxAct = Math.max(1, acts.length);
        contentHtml = `
          <div style="display:flex;flex-direction:column;gap:10px;">
            <div style="font-size:12.5px;color:#d6cae0;line-height:1.6;">
              当游玩超过数十轮后，可选定前中期幕次区间一键调用 <code>generateRaw</code> 浓缩为 200～300 字高密度史诗纪要并写入世界书 <b>#407【圣典编年史】(@D4)</b>，配合 <code>/hide</code> 隐藏旧楼层即可实现百轮长档不失忆、省 Token！
            </div>
            <div class="v33-row">
              <span>起始幕次</span>
              <input type="number" class="v33-inp" id="cmp-start" min="1" max="${maxAct}" value="1" style="width:76px;">
              <span>结束幕次</span>
              <input type="number" class="v33-inp" id="cmp-end" min="1" max="${maxAct}" value="${maxAct}" style="width:76px;">
              <span>目标字数</span>
              <select class="v33-sel" id="cmp-words">
                <option value="200">约 200 字精炼纪要</option>
                <option value="320">约 320 字详实史诗</option>
              </select>
              <button type="button" class="v33-btn pink" id="cmp-run">✨ AI 提炼史诗大总结</button>
            </div>
            <textarea class="v33-inp" id="cmp-box" rows="7" style="width:100%;line-height:1.6;" placeholder="提炼后的长档史诗总览将显示在此，也可手动编辑后写回世界书……">${esc(chatData.compressedChronicle || '')}</textarea>
            <div class="v33-row" style="justify-content:flex-end;">
              <button type="button" class="v33-btn pink" id="cmp-save-wb">💾 确认写入世界书【圣典编年史】(@D4)</button>
            </div>
          </div>
        `;
      } else if (mode === 'audio') {
        const customMap = loadCustomAudioUrls();
        const exportObj = {};
        for (const cat of ['bgm', 'ambient', 'sfx']) {
          for (const [k, meta] of Object.entries(V3_AUDIO_MANIFEST?.[cat] || {})) {
            exportObj[k] = customMap[k] || meta?.url || '';
          }
        }
        const readyCnt = Object.values(exportObj).filter((u) => /^https:\/\//i.test(String(u || ''))).length;
        contentHtml = `
          <div style="display:flex;flex-direction:column;gap:10px;">
            <div style="font-size:12.3px;color:#d6cae0;line-height:1.6;">
              当前已绑定 <b>${readyCnt}/17</b> 条四方氛围音轨与星骰音效（默认走 GitHub 仓库 <code>Pancho-P/Innerworld</code> 的 jsDelivr CDN · v${V33_AUDIO_VERSION}，零卡包膨胀、默认静音仅在勾选启用后按需懒加载）。后续仓库推送新版音轨时，点击右侧「☁️ 云端热更新音轨」即可零重打包即时生效：
            </div>
            <textarea class="v33-inp" id="aud-json-box" rows="11" style="width:100%;font-family:monospace;font-size:11.5px;">${esc(JSON.stringify(exportObj, null, 2))}</textarea>
            <div class="v33-row" style="justify-content:space-between;flex-wrap:wrap;gap:8px;">
              <label style="display:inline-flex;align-items:center;gap:6px;font-size:12px;cursor:pointer;">
                <input type="checkbox" id="aud-enable-chk" ${prefs.audioEnabled ? 'checked' : ''}>
                <span>启用四大文明动态氛围音轨与星骰音效</span>
              </label>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="v33-btn" id="aud-cloud-sync">☁️ 云端热更新音轨</button>
                <button type="button" class="v33-btn pink" id="aud-save-btn">💾 保存音频直链配置</button>
              </div>
            </div>
          </div>
        `;
      }

      modal.innerHTML = `
        <div class="v33-m-card">
          <div class="v33-m-head">
            <div class="v33-row">
              <strong style="color:#f5d68a;font-size:15px;">📜 帝国圣典编年史 · 阅读器 · 四方音律台</strong>
              <button type="button" class="v33-btn ${mode === 'timeline' ? 'pink' : ''}" data-m-mode="timeline">📜 编年史与分支读档</button>
              <button type="button" class="v33-btn ${mode === 'reader' ? 'pink' : ''}" data-m-mode="reader">📖 纯享小说阅读器</button>
              <button type="button" class="v33-btn ${mode === 'compress' ? 'pink' : ''}" data-m-mode="compress">🧠 长档大总结</button>
              <button type="button" class="v33-btn ${mode === 'audio' ? 'pink' : ''}" data-m-mode="audio">🎵 四方音律配置</button>
            </div>
            <button type="button" class="v33-btn" data-m-close>✕ 关闭</button>
          </div>
          <div class="v33-m-body">${contentHtml}</div>
        </div>
      `;

      modal.querySelector('[data-m-close]')?.addEventListener('click', () => modal.classList.remove('is-open'));
      modal.querySelectorAll('[data-m-mode]').forEach((b) => {
        b.addEventListener('click', () => {
          mode = b.getAttribute('data-m-mode');
          renderModal();
        });
      });

      modal.querySelector('#chr-sync-wb')?.addEventListener('click', async () => {
        const ok = await syncChronicleToWorldbook(acts, chatData.compressedChronicle);
        showHostToast(ok ? '已将当前编年史同步写入绑定世界书 #407 (@D4)！' : '离线模式或未找到 #407 条目，已在本地归档保存。');
      });

      modal.querySelectorAll('[data-branch-floor]').forEach((b) => {
        b.addEventListener('click', async () => {
          const fl = Number(b.getAttribute('data-branch-floor'));
          const actNo = b.getAttribute('data-branch-act');
          if (typeof triggerSlash !== 'function') {
            showHostToast('请在 SillyTavern 聊天界面内执行分支回档。');
            return;
          }
          await triggerSlash(`/branch-create ${fl}`);
          modal.classList.remove('is-open');
          showHostToast(`已从第 ${actNo} 幕（楼层 #${fl}）创建平行存档分支！`);
        });
      });

      modal.querySelectorAll('[data-rtheme-pick]').forEach((b) => {
        b.addEventListener('click', () => {
          prefs.readerTheme = b.getAttribute('data-rtheme-pick');
          savePrefs(prefs);
          renderModal();
        });
      });
      modal.querySelectorAll('[data-rfont]').forEach((b) => {
        b.addEventListener('click', () => {
          prefs.readerFontSize = Math.max(13, Math.min(22, (Number(prefs.readerFontSize) || 16) + Number(b.getAttribute('data-rfont'))));
          savePrefs(prefs);
          renderModal();
        });
      });

      modal.querySelector('#cmp-run')?.addEventListener('click', async () => {
        if (typeof generateRaw !== 'function') {
          showHostToast('请在 SillyTavern 内运行 AI 大总结。');
          return;
        }
        const sIdx = Math.max(1, Number(modal.querySelector('#cmp-start')?.value) || 1);
        const eIdx = Math.max(sIdx, Number(modal.querySelector('#cmp-end')?.value) || acts.length);
        const words = Number(modal.querySelector('#cmp-words')?.value) || 200;
        const slice = acts.filter((a) => a.actNo >= sIdx && a.actNo <= eIdx);
        if (!slice.length) return;
        const rawList = slice.map((a) => `第${a.actNo}幕：${a.sum}`).join('\n');
        showHostToast(`正在浓缩第 ${sIdx}~${eIdx} 幕史诗纪要……`);
        try {
          const res = await generateRaw({
            user_input: `请将以下Innerworld第${sIdx}至第${eIdx}幕编年史浓缩为一段约${words}字的高密度中文史诗纪要，保留所有关键收服人物、战线突破与未解伏笔，纯文本无XML标签：\n\n${rawList}`,
            ordered_prompts: ['user_input'],
            max_chat_history: 0,
          });
          if (res) modal.querySelector('#cmp-box').value = String(res).trim();
        } catch (e) {
          showHostToast('大总结生成失败，请检查模型连接。');
        }
      });

      modal.querySelector('#cmp-save-wb')?.addEventListener('click', async () => {
        chatData.compressedChronicle = (modal.querySelector('#cmp-box')?.value || '').trim();
        saveChatData(scopeId, chatData);
        const ok = await syncChronicleToWorldbook(acts, chatData.compressedChronicle);
        showHostToast(ok ? '史诗大总结已写入世界书 #407 (@D4)！' : '已保存史诗大总结至本地档案。');
      });

      modal.querySelector('#aud-cloud-sync')?.addEventListener('click', async () => {
        showHostToast('正在从 Pancho-P/Innerworld 同步最新音轨清单……');
        try {
          const res = await syncCloudAudioManifest();
          audioRuntime.syncSceneAudio(readStat());
          showHostToast(`云端音轨热更新完成（v${res.version}）：已同步 ${res.count}/17 条 CDN 音频直链！`);
          renderModal();
        } catch (err) {
          showHostToast(`云端同步失败（当前内置 17 条 CDN 音轨照常可用）：${err?.message || '网络超时'}`);
        }
      });

      modal.querySelector('#aud-save-btn')?.addEventListener('click', () => {
        const raw = (modal.querySelector('#aud-json-box')?.value || '').trim();
        const next = {};
        let cnt = 0;
        try {
          const parsed = JSON.parse(raw);
          for (const [k, v] of Object.entries(parsed || {})) {
            if (typeof v === 'string' && /^https:\/\//i.test(v.trim())) {
              next[k] = v.trim();
              cnt++;
            }
          }
        } catch (e) {
          for (const line of raw.split(/\r?\n/)) {
            const um = line.match(/https:\/\/[^\s"'<>]+/i);
            if (!um) continue;
            const keyPart = line.replace(um[0], '').replace(/[:=,"']/g, ' ').trim();
            if (keyPart) {
              next[keyPart] = um[0];
              cnt++;
            }
          }
        }
        saveCustomAudioUrls(next);
        prefs.audioEnabled = Boolean(modal.querySelector('#aud-enable-chk')?.checked);
        savePrefs(prefs);
        audioRuntime.syncSceneAudio(readStat());
        showHostToast(`已保存 ${cnt} 条 HTTPS 音频链接（音轨状态：${prefs.audioEnabled ? '已开启' : '静音'}）！`);
      });
    };

    renderModal();
    modal.classList.add('is-open');
  }

  /* ---------- 生命周期绑定与严格销毁 ---------- */
  function onResize() {
    const orb = doc.getElementById(V33_ORB_ID);
    if (orb) clampOrbIntoViewport(orb);
  }

  function cleanupAll() {
    audioRuntime.teardown();
    win.removeEventListener('resize', onResize);
    doc.getElementById(V33_ORB_ID)?.remove();
    doc.getElementById(V33_PANEL_ID)?.remove();
    doc.getElementById(V33_MODAL_ID)?.remove();
  }

  ensureFloatingOrb();
  win.addEventListener('resize', onResize);
  window.addEventListener('pagehide', cleanupAll);
  window.addEventListener('unload', cleanupAll);

  if (typeof eventOn === 'function') {
    eventOn('ag_stat_synced', (payload) => {
      refreshScope();
      audioRuntime.syncSceneAudio(payload?.stat_data);
      if (panelOpen) renderCommunicator();
    });

    if (typeof tavern_events !== 'undefined') {
      if (tavern_events.GENERATION_ENDED) {
        eventOn(tavern_events.GENERATION_ENDED, () => {
          setTimeout(async () => {
            if (prefs.autoSyncChronicleWb) {
              const acts = collectAllChronicleActs();
              if (acts.length) await syncChronicleToWorldbook(acts, chatData.compressedChronicle);
            }
          }, 220);
        });
      }
      if (tavern_events.CHAT_CHANGED) {
        eventOn(tavern_events.CHAT_CHANGED, () => {
          audioRuntime.teardown();
          refreshScope();
          if (panelOpen) renderCommunicator();
          setTimeout(() => audioRuntime.syncSceneAudio(readStat()), 160);
        });
      }
    }

    if (typeof getButtonEvent === 'function') {
      eventOn(getButtonEvent('圣典编年史与读档'), () => openChronicleModal('timeline'));
      eventOn(getButtonEvent('纯享小说阅读器'), () => openChronicleModal('reader'));
      eventOn(getButtonEvent('母晶神念玉简'), () => toggleCommunicator('chat'));
      eventOn(getButtonEvent('四方音律设置'), () => openChronicleModal('audio'));
    }
  }

  const publicApi = {
    version: '3.3.2',
    openChronicle: () => openChronicleModal('timeline'),
    openNovelReader: () => openChronicleModal('reader'),
    openCompressor: () => openChronicleModal('compress'),
    openAudioSettings: () => openChronicleModal('audio'),
    openCommunicator: (charName = '', tab = 'chat') => {
      refreshScope();
      if (charName) chatData.activeContact = charName;
      if (tab) chatData.activeTab = tab;
      saveChatData(scopeId, chatData);
      panelOpen = true;
      renderCommunicator();
    },
    toggleCommunicator,
    playSfx: (k) => audioRuntime.playSfx(k),
    syncSceneAudio: (st, isClash) => audioRuntime.syncSceneAudio(st, isClash),
    teardownAudio: () => audioRuntime.teardown(),
    collectAllChronicleActs,
  };

  try {
    window.AGChroniclePhone = publicApi;
    win.AGChroniclePhone = publicApi;
  } catch (e) {}
}

if (typeof $ === 'function' && typeof errorCatched === 'function') {
  $(errorCatched(initChronicleAndCommunicator));
} else if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initChronicleAndCommunicator);
} else {
  initChronicleAndCommunicator();
}
