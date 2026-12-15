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
 * 多风格撞色卷轴美化与交互挂载引擎 (V1.2 皇家撞色增强版)
 * 核心功能：
 * 1. 自动读取玩家所选开场白的「开局.界面风格」（支持6大撞色主题：皇廷金卷/熔炉赤卷/灵樱翠卷/田园封印/黑金圣谕/暗曜星冕）或终端手动覆盖偏好，并与楼尾状态栏实时联动切换。
 * 2. 采用「刻印正文卷轴 × 撞色世界栏/圣谕选项台/神权状态栏」双层撞色美学（如开场一：香槟金刻印正文 × 普鲁士皇室蓝金字栏位；开场二：焦痕牛皮军报 × 熔岩赤铁金字栏位等），每套配备独立底纹暗刻、四角徽饰与专属印鉴。
 * 3. 全面兼容 SillyTavern DOMPurify 的 custom- 类名前缀改写机制，内置防漏标签兜底与行动选项一键发送/填入编辑代理。
 * 4. V2.0：署名台词阵营火漆铭牌（行内阅读流）+ 悬停/轻点/聚焦弹出的角色实时状态浮签 + 6 维天机圣谕选项槽位徽标。
 */

const STYLE_ID = 'ag-v1-theme-css';
const VALID_STYLES = ['皇廷金卷', '熔炉赤卷', '灵樱翠卷', '田园封印', '黑金圣谕', '暗曜星冕', '纯净原生态'];
const SWIPE_STYLE_MAP = {
  1: '皇廷金卷',
  2: '熔炉赤卷',
  3: '灵樱翠卷',
  4: '田园封印',
  5: '黑金圣谕',
  6: '暗曜星冕',
  7: '黑金圣谕',
};


const SPEAKER_PROFILES = {
  "沈清霜": {
    "faction": "东方·大瑶圣朝",
    "factionBadge": "🗡️",
    "crest": "❄️",
    "color": "#93c5fd"
  },
  "洛璃月": {
    "faction": "东方·大瑶圣朝",
    "factionBadge": "🗡️",
    "crest": "🪷",
    "color": "#e0f2fe"
  },
  "苏砚雪": {
    "faction": "东方·大瑶圣朝",
    "factionBadge": "🗡️",
    "crest": "🧭",
    "color": "#67e8f9"
  },
  "顾红袖": {
    "faction": "东方·大瑶圣朝",
    "factionBadge": "🗡️",
    "crest": "🚩",
    "color": "#fca5a5"
  },
  "云知微": {
    "faction": "东方·大瑶圣朝",
    "factionBadge": "🗡️",
    "crest": "🌿",
    "color": "#86efac"
  },
  "摩拉格丝": {
    "faction": "南境·魔物娘联邦",
    "factionBadge": "🌺",
    "crest": "👑",
    "color": "#f472b6"
  },
  "莎赫拉": {
    "faction": "南境·魔物娘联邦",
    "factionBadge": "🌺",
    "crest": "🐍",
    "color": "#fcd34d"
  },
  "维尔薇特": {
    "faction": "南境·魔物娘联邦",
    "factionBadge": "🌺",
    "crest": "🕸️",
    "color": "#c084fc"
  },
  "蜜丝缇": {
    "faction": "南境·魔物娘联邦",
    "factionBadge": "🌺",
    "crest": "💧",
    "color": "#f9a8d4"
  },
  "芙萝拉": {
    "faction": "南境·魔物娘联邦",
    "factionBadge": "🌺",
    "crest": "🌹",
    "color": "#fb7185"
  },
  "瓦伦蒂娜": {
    "faction": "西海岸·海洋商盟",
    "factionBadge": "⚓",
    "crest": "🏴‍☠️",
    "color": "#fbbf24"
  },
  "温莎": {
    "faction": "西海岸·海洋商盟",
    "factionBadge": "⚓",
    "crest": "💎",
    "color": "#34d399"
  },
  "秦晚舟": {
    "faction": "西海岸·海洋商盟",
    "factionBadge": "⚓",
    "crest": "🌊",
    "color": "#60a5fa"
  },
  "诺拉": {
    "faction": "西海岸·海洋商盟",
    "factionBadge": "⚓",
    "crest": "⚙️",
    "color": "#fb923c"
  },
  "塞壬": {
    "faction": "西海岸·海洋商盟",
    "factionBadge": "⚓",
    "crest": "🧜‍♀️",
    "color": "#38bdf8"
  },
  "阿斯特蕾亚": {
    "faction": "神授妄星帝国",
    "factionBadge": "⚜️",
    "crest": "🐉",
    "color": "#fde047"
  },
  "莉莉娅": {
    "faction": "神授妄星帝国",
    "factionBadge": "⚜️",
    "crest": "🦊",
    "color": "#e9d5ff"
  },
  "伊格尼丝": {
    "faction": "神授妄星帝国",
    "factionBadge": "⚜️",
    "crest": "🔥",
    "color": "#f87171"
  },
  "赛拉菲娜": {
    "faction": "神授妄星帝国",
    "factionBadge": "⚜️",
    "crest": "🪽",
    "color": "#fef08a"
  },
  "斯凯": {
    "faction": "神授妄星帝国",
    "factionBadge": "⚜️",
    "crest": "🌪️",
    "color": "#38bdf8"
  },
  "卡蜜拉": {
    "faction": "神授妄星帝国",
    "factionBadge": "⚜️",
    "crest": "🍷",
    "color": "#f43f5e"
  },
  "莉莉丝": {
    "faction": "神授妄星帝国",
    "factionBadge": "⚜️",
    "crest": "😈",
    "color": "#c084fc"
  },
  "伊芙琳": {
    "faction": "神授妄星帝国",
    "factionBadge": "⚜️",
    "crest": "🌸",
    "color": "#a7f3d0"
  },
  "塞西莉亚": {
    "faction": "神授妄星帝国",
    "factionBadge": "⚜️",
    "crest": "🍷",
    "color": "#f472b6"
  },
  "赫拉": {
    "faction": "神授妄星帝国",
    "factionBadge": "⚜️",
    "crest": "🕯️",
    "color": "#fda4af"
  },
  "莉莉安": {
    "faction": "神授妄星帝国",
    "factionBadge": "⚜️",
    "crest": "📖",
    "color": "#fde68a"
  },
  "克拉拉": {
    "faction": "神授妄星帝国",
    "factionBadge": "⚜️",
    "crest": "💎",
    "color": "#d8b4fe"
  },
  "至高神明": {
    "faction": "至高神权本源",
    "factionBadge": "👑",
    "crest": "☀️",
    "color": "#fde047"
  }
};

const STAMP_TEXT_MAP = {
  皇廷金卷: '皇廷圣谕',
  熔炉赤卷: '熔炉军令',
  灵樱翠卷: '神造灵樱',
  田园封印: '神恩钦封',
  黑金圣谕: '万云天宪',
  暗曜星冕: '暗曜星冕',
  纯净原生态: '',
};

// 6 维天机圣谕：<choices> 内按槽位 1～6 固定对应
const CHOICE_SLOTS = [
  { num: '壹', name: '神威强压' },
  { num: '贰', name: '攻心周旋' },
  { num: '叁', name: '红颜异动' },
  { num: '肆', name: '星晷快进' },
  { num: '伍', name: '欢愉升温' },
  { num: '陆', name: '四方奇变' },
];

const POP_ID = 'ag-sp-pop';
const SPEECH_SELECTOR = '.ag-speech, .custom-ag-speech';
const BADGE_SELECTOR = '.ag-speaker-badge, .custom-ag-speaker-badge';
const OPT_SELECTOR = '.ag-opt, .custom-ag-opt';
const EDIT_SELECTOR = '.ag-opt-edit, .custom-ag-opt-edit';
const PROFILE_KEYS_BY_LEN = Object.keys(SPEAKER_PROFILES).sort((a, b) => b.length - a.length);

const THEME_CSS = `
/* ======================================================================
   六大撞色双生主题变量体系
   --ag-bg / --ag-text          : 正文卷轴本体（暖金刻印 / 战地牛皮 / 绯樱和纸 / 暖麦信笺 / 白玉诏书 / 星砂夜幕）
   --ag-panel-*                 : 撞色搭档套件（世界横幅 <ag_scene> + 圣谕选项台 <choices>，与楼尾状态栏同色系呼应）
   ====================================================================== */

/* 风格1：皇廷金卷（蓝金皇室 · 高贵神谕风 —— 金底圣徽刻印正文 × 皇室深蓝金字栏位） */
#chat[data-ag-style],
.ag-sp-pop[data-ag-style] {
  --ag-font: "STZhongsong", "Noto Serif SC", "Source Han Serif SC", "KaiTi", Georgia, serif;
  --ag-bg:
    repeating-linear-gradient(45deg, rgba(184, 134, 11, 0.042) 0px, rgba(184, 134, 11, 0.042) 1px, transparent 1px, transparent 18px),
    repeating-linear-gradient(-45deg, rgba(22, 58, 112, 0.028) 0px, rgba(22, 58, 112, 0.028) 1px, transparent 1px, transparent 18px),
    linear-gradient(135deg, #fdf5df 0%, #f3e2b3 52%, #fbf0d1 100%);
  --ag-border: 3px solid #c59626;
  --ag-radius: 13px;
  --ag-shadow: inset 0 0 0 4px #fcf3db, inset 0 0 0 5.5px rgba(21, 56, 114, 0.38), 0 10px 28px rgba(12, 30, 66, 0.28);
  --ag-text: #271f14;
  --ag-muted: #6e5c3e;
  --ag-accent: #143a75;
  --ag-gold: #c59626;
  --ag-action: #4b3d6e;
  --ag-dlg-fg: #7d220d;
  --ag-dlg-bg: rgba(20, 58, 117, 0.06);
  --ag-dlg-bd: 3px solid #184385;
  --ag-mind-fg: #6b5a42;
  --ag-decree-bg: linear-gradient(90deg, rgba(20, 58, 117, 0.08), rgba(197, 150, 38, 0.16), rgba(20, 58, 117, 0.08));
  --ag-decree-fg: #123469;
  --ag-corner-char: "⚜";
  --ag-corner-color: #163d7a;
  --ag-stamp-bg: linear-gradient(135deg, #102a56, #1b4382);
  --ag-stamp-fg: #fde699;
  --ag-stamp-bd: #deb349;

  /* 撞色皇家深蓝金字套件 */
  --ag-panel-bg:
    repeating-linear-gradient(135deg, rgba(234, 179, 8, 0.04) 0px, rgba(234, 179, 8, 0.04) 1px, transparent 1px, transparent 14px),
    linear-gradient(135deg, #0b1e40 0%, #153568 55%, #0e264f 100%);
  --ag-panel-bd: #deb349;
  --ag-panel-shadow: 0 8px 22px rgba(8, 20, 46, 0.42), inset 0 0 0 1px rgba(253, 230, 138, 0.16);
  --ag-panel-fg: #fce59b;
  --ag-panel-sub: #b8cbe8;
  --ag-opt-bg: rgba(8, 21, 46, 0.78);
  --ag-opt-hover: rgba(222, 179, 73, 0.22);
  --ag-opt-bd: rgba(222, 179, 73, 0.48);
  --ag-opt-bar: #facc15;
  --ag-opt-fg: #fff4d2;
}

/* 风格2：熔炉赤卷（火红战场 · 焦痕牛皮铁血风 —— 粗犷牛皮军报 × 熔岩赤铁金字栏位） */
#chat[data-ag-style="熔炉赤卷"],
.ag-sp-pop[data-ag-style="熔炉赤卷"] {
  --ag-font: "Palatino Linotype", "Noto Serif SC", "STZhongsong", Georgia, serif;
  --ag-bg:
    repeating-linear-gradient(0deg, rgba(112, 58, 22, 0.05) 0px, rgba(112, 58, 22, 0.05) 2px, transparent 2px, transparent 6px),
    repeating-linear-gradient(90deg, rgba(92, 42, 16, 0.03) 0px, rgba(92, 42, 16, 0.03) 3px, transparent 3px, transparent 9px),
    linear-gradient(160deg, #ebd2a4 0%, #d8b27c 54%, #e3c290 100%);
  --ag-border: 3px solid #7f1d14;
  --ag-radius: 9px;
  --ag-shadow: 0 0 0 2px #c28b3b, inset 0 0 42px rgba(108, 42, 14, 0.26), 0 10px 28px rgba(52, 14, 8, 0.45);
  --ag-text: #301a0d;
  --ag-muted: #6e4c32;
  --ag-accent: #851d13;
  --ag-gold: #b07222;
  --ag-action: #57331a;
  --ag-dlg-fg: #69120a;
  --ag-dlg-bg: rgba(133, 29, 19, 0.085);
  --ag-dlg-bd: 3px solid #851d13;
  --ag-mind-fg: #664730;
  --ag-decree-bg: rgba(133, 29, 19, 0.12);
  --ag-decree-fg: #6e130b;
  --ag-corner-char: "⚔";
  --ag-corner-color: #7f1d14;
  --ag-stamp-bg: linear-gradient(135deg, #5c110a, #8c1f15);
  --ag-stamp-fg: #ffdca8;
  --ag-stamp-bd: #e09238;

  /* 撞色火红熔炉锻铁套件 */
  --ag-panel-bg:
    repeating-linear-gradient(-45deg, rgba(251, 146, 60, 0.05) 0px, rgba(251, 146, 60, 0.05) 2px, transparent 2px, transparent 10px),
    linear-gradient(135deg, #360b07 0%, #5e160f 55%, #3d0d09 100%);
  --ag-panel-bd: #e09238;
  --ag-panel-shadow: 0 8px 24px rgba(48, 10, 6, 0.5), inset 0 0 0 1px rgba(253, 186, 116, 0.18);
  --ag-panel-fg: #ffdfb0;
  --ag-panel-sub: #f5b59d;
  --ag-opt-bg: rgba(40, 8, 5, 0.8);
  --ag-opt-hover: rgba(224, 146, 56, 0.24);
  --ag-opt-bd: rgba(224, 146, 56, 0.5);
  --ag-opt-bar: #fb923c;
  --ag-opt-fg: #ffedd5;
}

/* 风格3：灵樱翠卷（落樱和纸 · 苍翠林泉风 —— 柔粉云母和纸 × 幽深翡翠林泉栏位） */
#chat[data-ag-style="灵樱翠卷"],
.ag-sp-pop[data-ag-style="灵樱翠卷"] {
  --ag-font: "Noto Serif SC", "KaiTi", "STKaiti", serif;
  --ag-bg:
    radial-gradient(circle at 88% 12%, rgba(236, 168, 196, 0.22), transparent 38%),
    radial-gradient(circle at 12% 86%, rgba(167, 209, 178, 0.18), transparent 40%),
    linear-gradient(160deg, #fff8fa 0%, #f8ebf0 55%, #f5efe6 100%);
  --ag-border: 2.5px solid #6b9c7e;
  --ag-radius: 18px;
  --ag-shadow: inset 0 0 0 4px #fff9fb, inset 0 0 0 5px rgba(219, 158, 184, 0.45), 0 8px 26px rgba(22, 58, 44, 0.22);
  --ag-text: #382e33;
  --ag-muted: #786970;
  --ag-accent: #1f5c48;
  --ag-gold: #6b9c7e;
  --ag-action: #3f6351;
  --ag-dlg-fg: #7a2e52;
  --ag-dlg-bg: rgba(232, 168, 196, 0.18);
  --ag-dlg-bd: 2.5px solid #d482a6;
  --ag-mind-fg: #7a6872;
  --ag-decree-bg: rgba(107, 156, 126, 0.12);
  --ag-decree-fg: #1d5441;
  --ag-corner-char: "❀";
  --ag-corner-color: #d17ea3;
  --ag-stamp-bg: linear-gradient(135deg, #163d30, #255e4b);
  --ag-stamp-fg: #fce7f3;
  --ag-stamp-bd: #e8a8c4;

  /* 撞色深林翡翠樱金套件 */
  --ag-panel-bg:
    radial-gradient(circle at top right, rgba(244, 114, 182, 0.14), transparent 50%),
    linear-gradient(135deg, #102b22 0%, #1b4638 55%, #133329 100%);
  --ag-panel-bd: #e5a4c0;
  --ag-panel-shadow: 0 8px 22px rgba(14, 40, 32, 0.38), inset 0 0 0 1px rgba(167, 243, 208, 0.16);
  --ag-panel-fg: #fdf2f8;
  --ag-panel-sub: #b9e6cf;
  --ag-opt-bg: rgba(12, 33, 26, 0.78);
  --ag-opt-hover: rgba(229, 164, 192, 0.22);
  --ag-opt-bd: rgba(143, 209, 174, 0.45);
  --ag-opt-bar: #f472b6;
  --ag-opt-fg: #fdf4f8;
}

/* 风格4：田园封印（暖麦信笺 · 朱砂古祠木刻风 —— 手工横格麦笺 × 朱砂深木金字栏位） */
#chat[data-ag-style="田园封印"],
.ag-sp-pop[data-ag-style="田园封印"] {
  --ag-font: "Noto Serif SC", "STKaiti", "KaiTi", serif;
  --ag-bg:
    repeating-linear-gradient(0deg, transparent, transparent 29px, rgba(150, 108, 58, 0.085) 30px),
    linear-gradient(155deg, #f9efd8 0%, #eedcb6 55%, #f5e6c5 100%);
  --ag-border: 2.5px solid #9e6b30;
  --ag-radius: 10px;
  --ag-shadow: inset 0 0 38px rgba(156, 112, 54, 0.2), 0 8px 24px rgba(62, 32, 18, 0.3);
  --ag-text: #362614;
  --ag-muted: #755c40;
  --ag-accent: #8f2d1e;
  --ag-gold: #b07a35;
  --ag-action: #5c4326;
  --ag-dlg-fg: #7c2416;
  --ag-dlg-bg: rgba(143, 45, 30, 0.075);
  --ag-dlg-bd: 3px solid #9e3826;
  --ag-mind-fg: #70583c;
  --ag-decree-bg: rgba(158, 56, 38, 0.1);
  --ag-decree-fg: #822417;
  --ag-corner-char: "❧";
  --ag-corner-color: #9e3826;
  --ag-stamp-bg: rgba(168, 42, 28, 0.12);
  --ag-stamp-fg: #9e2416;
  --ag-stamp-bd: #a82a1c;

  /* 撞色古祠胭脂朱砂胡桃木套件 */
  --ag-panel-bg:
    repeating-linear-gradient(90deg, rgba(217, 160, 91, 0.04) 0px, rgba(217, 160, 91, 0.04) 2px, transparent 2px, transparent 16px),
    linear-gradient(135deg, #3b1711 0%, #5c251b 55%, #421a13 100%);
  --ag-panel-bd: #dca258;
  --ag-panel-shadow: 0 8px 22px rgba(46, 18, 12, 0.42), inset 0 0 0 1px rgba(253, 224, 171, 0.16);
  --ag-panel-fg: #ffefd1;
  --ag-panel-sub: #e6bfa0;
  --ag-opt-bg: rgba(43, 16, 11, 0.8);
  --ag-opt-hover: rgba(220, 162, 88, 0.22);
  --ag-opt-bd: rgba(220, 162, 88, 0.48);
  --ag-opt-bar: #f59e0b;
  --ag-opt-fg: #fff5e0;
}

/* 风格5：黑金圣谕（白玉诏书 · 玄黑曜石霸权风 —— 象牙云纹诏书 × 玄黑纯金栏位） */
#chat[data-ag-style="黑金圣谕"],
.ag-sp-pop[data-ag-style="黑金圣谕"] {
  --ag-font: "Palatino Linotype", "Noto Serif SC", Georgia, serif;
  --ag-bg:
    repeating-linear-gradient(90deg, rgba(184, 148, 31, 0.035) 0px, rgba(184, 148, 31, 0.035) 1px, transparent 1px, transparent 22px),
    linear-gradient(135deg, #faf7f0 0%, #ede4ce 55%, #f6f1e3 100%);
  --ag-border: 3px solid #c49a22;
  --ag-radius: 8px;
  --ag-shadow: inset 0 0 0 3px #faf7f0, inset 0 0 0 4.5px rgba(24, 20, 14, 0.55), 0 10px 30px rgba(12, 10, 8, 0.45);
  --ag-text: #211b10;
  --ag-muted: #695c43;
  --ag-accent: #1c1710;
  --ag-gold: #c49a22;
  --ag-action: #4f432b;
  --ag-dlg-fg: #6b4708;
  --ag-dlg-bg: rgba(196, 154, 34, 0.11);
  --ag-dlg-bd: 3px solid #1f1a12;
  --ag-mind-fg: #63563e;
  --ag-decree-bg: rgba(24, 20, 14, 0.08);
  --ag-decree-fg: #1c160c;
  --ag-corner-char: "◈";
  --ag-corner-color: #1c1710;
  --ag-stamp-bg: linear-gradient(135deg, #12100e, #292318);
  --ag-stamp-fg: #f5d061;
  --ag-stamp-bd: #d4a72c;

  /* 撞色玄黑曜石帝王金套件 */
  --ag-panel-bg:
    radial-gradient(circle at top left, rgba(212, 175, 55, 0.12), transparent 48%),
    linear-gradient(135deg, #0b0b0e 0%, #1a1712 55%, #100f12 100%);
  --ag-panel-bd: #d9ae38;
  --ag-panel-shadow: 0 10px 26px rgba(0, 0, 0, 0.58), inset 0 0 0 1px rgba(245, 208, 97, 0.2);
  --ag-panel-fg: #f7d774;
  --ag-panel-sub: #c7bda6;
  --ag-opt-bg: rgba(18, 16, 14, 0.88);
  --ag-opt-hover: rgba(217, 174, 56, 0.2);
  --ag-opt-bd: rgba(217, 174, 56, 0.48);
  --ag-opt-bar: #eab308;
  --ag-opt-fg: #f7f2e4;
}

/* 风格6：暗曜星冕（极夜星砂 · 绯月紫晶魅影风 —— 墨蓝星砂护眼卷 × 勃艮第酒红紫晶栏位） */
#chat[data-ag-style="暗曜星冕"],
.ag-sp-pop[data-ag-style="暗曜星冕"] {
  --ag-font: "PingFang SC", "Noto Serif SC", "Microsoft YaHei", serif;
  --ag-bg:
    radial-gradient(circle at 85% 15%, rgba(99, 102, 241, 0.14), transparent 45%),
    linear-gradient(155deg, #101326 0%, #171b34 55%, #0e1020 100%);
  --ag-border: 1.5px solid rgba(165, 180, 252, 0.38);
  --ag-radius: 14px;
  --ag-shadow: 0 12px 32px rgba(0, 0, 0, 0.65), inset 0 0 0 1px rgba(253, 230, 138, 0.08);
  --ag-text: #e6e4f2;
  --ag-muted: #9ba0c0;
  --ag-accent: #fde68a;
  --ag-gold: #d4af37;
  --ag-action: #a5b4fc;
  --ag-dlg-fg: #fda4af;
  --ag-dlg-bg: rgba(244, 63, 142, 0.1);
  --ag-dlg-bd: 2.5px solid #f472b6;
  --ag-mind-fg: #94a3b8;
  --ag-decree-bg: rgba(212, 175, 55, 0.12);
  --ag-decree-fg: #fde68a;
  --ag-corner-char: "✧";
  --ag-corner-color: #eab308;
  --ag-stamp-bg: linear-gradient(135deg, #3b102e, #26123b);
  --ag-stamp-fg: #fbcfe8;
  --ag-stamp-bd: #f472b6;

  /* 撞色皇家勃艮第酒红紫晶套件 */
  --ag-panel-bg:
    radial-gradient(circle at top right, rgba(244, 63, 142, 0.18), transparent 52%),
    linear-gradient(135deg, #2e0f25 0%, #221136 58%, #190d29 100%);
  --ag-panel-bd: rgba(244, 114, 182, 0.55);
  --ag-panel-shadow: 0 10px 26px rgba(0, 0, 0, 0.58), inset 0 0 0 1px rgba(253, 230, 138, 0.14);
  --ag-panel-fg: #fde68a;
  --ag-panel-sub: #f5d0fe;
  --ag-opt-bg: rgba(24, 11, 34, 0.84);
  --ag-opt-hover: rgba(244, 114, 182, 0.22);
  --ag-opt-bd: rgba(244, 114, 182, 0.42);
  --ag-opt-bar: #f472b6;
  --ag-opt-fg: #fdf2f8;
}

/* 风格7：纯净原生态（无正文美化卷轴包裹 · 回归酒馆原生阅读体验，仅保留轻量透明交互与浮签） */
#chat[data-ag-style="纯净原生态"],
.ag-sp-pop[data-ag-style="纯净原生态"] {
  --ag-font: inherit;
  --ag-bg: transparent;
  --ag-border: none;
  --ag-radius: 0px;
  --ag-shadow: none;
  --ag-text: inherit;
  --ag-muted: rgba(160, 168, 184, 0.85);
  --ag-accent: inherit;
  --ag-gold: rgba(212, 175, 55, 0.55);
  --ag-action: inherit;
  --ag-dlg-fg: inherit;
  --ag-dlg-bg: transparent;
  --ag-dlg-bd: none;
  --ag-mind-fg: inherit;
  --ag-decree-bg: rgba(128, 128, 128, 0.08);
  --ag-decree-fg: inherit;
  --ag-corner-char: "";
  --ag-corner-color: transparent;
  --ag-stamp-bg: transparent;
  --ag-stamp-fg: transparent;
  --ag-stamp-bd: transparent;

  --ag-panel-bg: rgba(20, 24, 34, 0.72);
  --ag-panel-bd: rgba(148, 163, 184, 0.28);
  --ag-panel-shadow: none;
  --ag-panel-fg: #e2e8f0;
  --ag-panel-sub: #94a3b8;
  --ag-opt-bg: rgba(15, 23, 42, 0.45);
  --ag-opt-hover: rgba(148, 163, 184, 0.18);
  --ag-opt-bd: rgba(148, 163, 184, 0.26);
  --ag-opt-bar: #94a3b8;
  --ag-opt-fg: #f1f5f9;
}

#chat[data-ag-style="纯净原生态"] .mes:not([is_user="true"]) .mes_text .ag-scene-bar,
#chat[data-ag-style="纯净原生态"] .mes:not([is_user="true"]) .mes_text .custom-ag-scene-bar {
  background: transparent !important;
  border: none !important;
  border-bottom: 1px dashed rgba(148, 163, 184, 0.28) !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  padding: 2px 0 6px !important;
  margin: 2px 0 8px !important;
  max-width: none !important;
  opacity: 0.86;
}
#chat[data-ag-style="纯净原生态"] .mes:not([is_user="true"]) .mes_text .ag-scene-bar *,
#chat[data-ag-style="纯净原生态"] .mes:not([is_user="true"]) .mes_text .custom-ag-scene-bar * {
  color: inherit !important;
}
#chat[data-ag-style="纯净原生态"] .mes:not([is_user="true"]) .mes_text .ag-decree,
#chat[data-ag-style="纯净原生态"] .mes:not([is_user="true"]) .mes_text .custom-ag-decree {
  background: transparent !important;
  border-left: 2px solid rgba(212, 175, 55, 0.45) !important;
  border-top: none !important;
  border-bottom: none !important;
  border-radius: 0 !important;
  text-align: left !important;
  padding: 4px 12px !important;
  margin: 10px 0 !important;
  color: inherit !important;
  font-weight: 500 !important;
}
#chat[data-ag-style="纯净原生态"] .mes:not([is_user="true"]) .mes_text .ag-dlg,
#chat[data-ag-style="纯净原生态"] .mes:not([is_user="true"]) .mes_text .ag-mind,
#chat[data-ag-style="纯净原生态"] .mes:not([is_user="true"]) .mes_text .ag-speech-body,
#chat[data-ag-style="纯净原生态"] .mes:not([is_user="true"]) .mes_text .custom-ag-speech-body {
  background: transparent !important;
  border: none !important;
  color: inherit !important;
  font-weight: inherit !important;
  padding: 0 !important;
}
#chat[data-ag-style="纯净原生态"] .mes:not([is_user="true"]) .mes_text .ag-speaker-badge,
#chat[data-ag-style="纯净原生态"] .mes:not([is_user="true"]) .mes_text .custom-ag-speaker-badge {
  background: rgba(148, 163, 184, 0.14) !important;
  color: inherit !important;
  box-shadow: none !important;
  font-family: inherit !important;
}
#chat[data-ag-style="纯净原生态"] .mes:not([is_user="true"]) .mes_text .ag-choices,
#chat[data-ag-style="纯净原生态"] .mes:not([is_user="true"]) .mes_text .custom-ag-choices,
#chat[data-ag-style="纯净原生态"] .mes .mes_text details.ag-fold,
#chat[data-ag-style="纯净原生态"] .mes .mes_text details.custom-ag-fold {
  max-width: none !important;
}

/* ====== 圣典编年史单幕纪事微章 (<sum>) ====== */
#chat .mes:not([is_user="true"]) .mes_text .ag-sum-bar,
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-sum-bar {
  max-width: 860px;
  margin: 4px auto 6px;
  padding: 5px 12px;
  border-radius: 7px;
  background: rgba(15, 20, 34, 0.52);
  border: 1px dashed var(--ag-panel-bd, rgba(212, 175, 55, 0.35));
  color: var(--ag-panel-sub, #cbd5e1);
  font-size: 11.8px;
  line-height: 1.45;
  font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
}
#chat[data-ag-style="纯净原生态"] .mes:not([is_user="true"]) .mes_text .ag-sum-bar,
#chat[data-ag-style="纯净原生态"] .mes:not([is_user="true"]) .mes_text .custom-ag-sum-bar {
  max-width: none;
  background: transparent;
  border: none;
  padding: 2px 0;
  opacity: 0.72;
  color: inherit;
}

/* ====== 净化前端代码块 <pre> 与 iframe 黑底容器 ====== */
#chat .mes .mes_text pre:has(iframe),
#chat .mes .mes_text pre:has(.TH-render),
#chat .mes .mes_text pre.ag-iframe-host,
#chat .mes .mes_text .ag-iframe-host,
#chat .mes .mes_text .TH-render,
#chat .mes .mes_text iframe {
  background: transparent !important;
  background-color: transparent !important;
  border: none !important;
  padding: 0 !important;
  margin: 0 auto !important;
  box-shadow: none !important;
}

#chat .mes .mes_text .ag-prose-start,
#chat .mes .mes_text .custom-ag-prose-start,
#chat .mes .mes_text .ag-prose-end,
#chat .mes .mes_text .custom-ag-prose-end {
  display: none !important;
}

/* ====== 1. 顶部撞色世界读数栏 (<ag_scene>) ====== */
#chat .mes:not([is_user="true"]) .mes_text .ag-scene-bar,
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-scene-bar {
  display: flex !important;
  align-items: center;
  gap: 11px;
  max-width: 860px;
  margin: 6px auto 10px;
  background: var(--ag-panel-bg) !important;
  color: var(--ag-panel-fg) !important;
  border: 1.5px solid var(--ag-panel-bd) !important;
  border-radius: 10px;
  padding: 10px 15px;
  box-shadow: var(--ag-panel-shadow) !important;
  font-family: "PingFang SC", "Microsoft YaHei", sans-serif !important;
}

#chat .mes:not([is_user="true"]) .mes_text .ag-scene-bar *,
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-scene-bar * {
  color: var(--ag-panel-fg) !important;
}

#chat .mes:not([is_user="true"]) .mes_text .ag-scene-crest,
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-scene-crest {
  font-size: 18px;
  flex-shrink: 0;
  filter: drop-shadow(0 0 6px rgba(250, 204, 21, 0.35));
}

#chat .mes:not([is_user="true"]) .mes_text .ag-scene-main,
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-scene-main {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 4px 12px;
  width: 100%;
  font-size: 12.5px;
}

#chat .mes:not([is_user="true"]) .mes_text .ag-scene-loc,
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-scene-loc {
  font-weight: 700;
  font-size: 13.8px;
  letter-spacing: 0.6px;
}

#chat .mes:not([is_user="true"]) .mes_text .ag-scene-meta,
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-scene-meta {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 10px;
  color: var(--ag-panel-sub) !important;
  font-size: 12px;
}

/* ====== 2. 中央刻印正文卷轴 (.ag-scroll-frame) ====== */
#chat .mes:not([is_user="true"]) .mes_text .ag-scroll-frame {
  position: relative;
  max-width: 860px;
  margin: 0 auto 10px;
  padding: 28px 28px 24px;
  background: var(--ag-bg) !important;
  border: var(--ag-border) !important;
  border-radius: var(--ag-radius) !important;
  box-shadow: var(--ag-shadow) !important;
  color: var(--ag-text) !important;
  font-family: var(--ag-font) !important;
  line-height: 1.94 !important;
  font-size: 15.5px !important;
  overflow: hidden;
}

#chat .mes:not([is_user="true"]) .mes_text .ag-scroll-frame::before,
#chat .mes:not([is_user="true"]) .mes_text .ag-scroll-frame::after {
  content: var(--ag-corner-char);
  position: absolute;
  color: var(--ag-corner-color);
  font-size: 18px;
  opacity: 0.85;
  pointer-events: none;
}
#chat .mes:not([is_user="true"]) .mes_text .ag-scroll-frame::before { top: 8px; left: 13px; }
#chat .mes:not([is_user="true"]) .mes_text .ag-scroll-frame::after { bottom: 8px; right: 13px; }

/* 六套路线各自专属铭牌/火漆/朱砂印章 */
#chat .mes:not([is_user="true"]) .mes_text .ag-scroll-frame .ag-seal-stamp {
  display: inline-block;
  position: absolute;
  top: 10px;
  right: 16px;
  background: var(--ag-stamp-bg) !important;
  border: 1.5px solid var(--ag-stamp-bd) !important;
  color: var(--ag-stamp-fg) !important;
  font-family: "STZhongsong", "KaiTi", serif !important;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 4px;
  letter-spacing: 2px;
  opacity: 0.9;
  pointer-events: none;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.16);
}

#chat[data-ag-style="田园封印"] .mes:not([is_user="true"]) .mes_text .ag-scroll-frame .ag-seal-stamp {
  transform: rotate(-7deg);
  border-width: 2px !important;
}

/* ====== 正文段落、动作、引号、对话、内心独白 ====== */
#chat .mes:not([is_user="true"]) .mes_text .ag-scroll-frame p,
#chat .mes:not([is_user="true"]) .mes_text .ag-scroll-frame li {
  margin: 12px 0;
  text-indent: 2em;
  color: var(--ag-text) !important;
  text-align: justify;
  text-shadow: none !important;
}

#chat .mes:not([is_user="true"]) .mes_text .ag-scroll-frame hr {
  border: none !important;
  height: 1.5px !important;
  margin: 20px 0 !important;
  background: linear-gradient(90deg, transparent, var(--ag-gold), transparent) !important;
  opacity: 0.72;
}

#chat .mes:not([is_user="true"]) .mes_text .ag-scroll-frame em,
#chat .mes:not([is_user="true"]) .mes_text .ag-scroll-frame i {
  font-style: italic !important;
  color: var(--ag-action) !important;
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  text-shadow: none !important;
}

#chat .mes:not([is_user="true"]) .mes_text .ag-scroll-frame strong,
#chat .mes:not([is_user="true"]) .mes_text .ag-scroll-frame b {
  color: var(--ag-accent) !important;
  font-weight: 700 !important;
}

#chat .mes:not([is_user="true"]) .mes_text .ag-scroll-frame q,
#chat .mes:not([is_user="true"]) .mes_text .ag-choices q,
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-choices q {
  color: inherit !important;
  background: transparent !important;
  border: none !important;
  padding: 0 !important;
  margin: 0 !important;
  box-shadow: none !important;
  text-shadow: none !important;
  quotes: none !important;
  font-style: inherit !important;
}

#chat .mes:not([is_user="true"]) .mes_text .ag-scroll-frame q::before,
#chat .mes:not([is_user="true"]) .mes_text .ag-scroll-frame q::after,
#chat .mes:not([is_user="true"]) .mes_text .ag-choices q::before,
#chat .mes:not([is_user="true"]) .mes_text .ag-choices q::after,
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-choices q::before,
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-choices q::after {
  content: none !important;
  display: none !important;
}

#chat .mes:not([is_user="true"]) .mes_text .ag-scroll-frame .ag-dlg {
  color: var(--ag-dlg-fg) !important;
  font-weight: 600 !important;
  background: var(--ag-dlg-bg) !important;
  border-left: var(--ag-dlg-bd) !important;
  padding: 1px 5px !important;
  border-radius: 3px !important;
  font-style: normal !important;
}

#chat .mes:not([is_user="true"]) .mes_text .ag-scroll-frame .ag-mind {
  color: var(--ag-mind-fg) !important;
  background: transparent !important;
  font-size: 0.95em !important;
}

#chat .mes:not([is_user="true"]) .mes_text .ag-decree,
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-decree {
  margin: 16px 0 !important;
  padding: 12px 16px !important;
  background: var(--ag-decree-bg) !important;
  border-top: 1.5px solid var(--ag-gold) !important;
  border-bottom: 1.5px solid var(--ag-gold) !important;
  border-radius: 6px;
  text-align: center !important;
  color: var(--ag-decree-fg) !important;
  font-weight: 700 !important;
  letter-spacing: 1px;
  text-indent: 0 !important;
}

/* ====== 3. 底部撞色圣谕行动抉择台 (<choices>，独立撞色面板呼应世界栏与状态栏) ====== */
#chat .mes:not([is_user="true"]) .mes_text .ag-choices,
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-choices {
  max-width: 860px;
  margin: 10px auto 8px;
  padding: 12px 15px 14px;
  background: var(--ag-panel-bg) !important;
  border: 1.5px solid var(--ag-panel-bd) !important;
  border-radius: 10px !important;
  box-shadow: var(--ag-panel-shadow) !important;
  font-family: "PingFang SC", "Microsoft YaHei", sans-serif !important;
}

#chat .mes:not([is_user="true"]) .mes_text .ag-choices summary,
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-choices summary {
  cursor: pointer;
  list-style: none !important;
  display: flex !important;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  margin-bottom: 10px;
  padding-bottom: 7px;
  border-bottom: 1px dashed rgba(255, 255, 255, 0.16);
  user-select: none;
}

#chat .mes:not([is_user="true"]) .mes_text .ag-choices summary::-webkit-details-marker,
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-choices summary::-webkit-details-marker {
  display: none !important;
}

#chat .mes:not([is_user="true"]) .mes_text .ag-ch-title,
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-ch-title {
  font-weight: 700 !important;
  font-size: 13.5px !important;
  color: var(--ag-panel-fg) !important;
  letter-spacing: 1px;
}

#chat .mes:not([is_user="true"]) .mes_text .ag-ch-sub,
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-ch-sub {
  font-size: 11.5px !important;
  color: var(--ag-panel-sub) !important;
}

#chat .mes:not([is_user="true"]) .mes_text .ag-opts,
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-opts {
  display: grid !important;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 8px;
}

#chat .mes:not([is_user="true"]) .mes_text .ag-opt,
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-opt {
  display: flex !important;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  background: var(--ag-opt-bg) !important;
  border: 1px solid var(--ag-opt-bd) !important;
  border-left: 3.5px solid var(--ag-opt-bar) !important;
  border-radius: 7px !important;
  padding: 9px 11px !important;
  transition: all 0.18s ease;
  cursor: pointer;
}

#chat .mes:not([is_user="true"]) .mes_text .ag-opt:hover,
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-opt:hover {
  background: var(--ag-opt-hover) !important;
  transform: translateX(3px);
}

#chat .mes:not([is_user="true"]) .mes_text .ag-opt.ag-sending,
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-opt.ag-sending {
  opacity: 0.55;
  pointer-events: none;
}

#chat .mes:not([is_user="true"]) .mes_text .ag-opt-txt,
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-opt-txt {
  flex: 1;
  font-size: 12.8px !important;
  line-height: 1.52 !important;
  color: var(--ag-opt-fg) !important;
  text-indent: 0 !important;
  text-align: left !important;
}

#chat .mes:not([is_user="true"]) .mes_text .ag-opt-edit,
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-opt-edit {
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  appearance: none !important;
  -webkit-appearance: none !important;
  background: rgba(255, 255, 255, 0.08) !important;
  border: 1px solid var(--ag-opt-bd) !important;
  color: var(--ag-panel-fg) !important;
  border-radius: 5px !important;
  width: 26px;
  height: 26px;
  padding: 0 !important;
  font-size: 12px !important;
  line-height: 1 !important;
  cursor: pointer;
  flex-shrink: 0;
  box-shadow: none !important;
}

#chat .mes:not([is_user="true"]) .mes_text .ag-opt-edit:hover,
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-opt-edit:hover {
  background: rgba(250, 204, 21, 0.25) !important;
}

/* ====== 4. 变量更新折叠胶囊框（跟随撞色面板主题） ====== */
#chat .mes .mes_text details.ag-fold,
#chat .mes .mes_text details.custom-ag-fold {
  max-width: 860px;
  margin: 8px auto !important;
  background: var(--ag-panel-bg) !important;
  border: 1px solid var(--ag-panel-bd) !important;
  border-radius: 9px !important;
  overflow: hidden;
  font-family: "PingFang SC", "Microsoft YaHei", sans-serif !important;
  font-size: 12px !important;
  color: var(--ag-opt-fg) !important;
}

#chat .mes .mes_text details.ag-fold.ag-fold-live,
#chat .mes .mes_text details.custom-ag-fold.custom-ag-fold-live {
  border-color: rgba(244, 63, 94, 0.58) !important;
}

#chat .mes .mes_text details.ag-fold > summary,
#chat .mes .mes_text details.custom-ag-fold > summary {
  padding: 7px 14px !important;
  cursor: pointer;
  color: var(--ag-panel-fg) !important;
  font-weight: 600 !important;
  list-style: none !important;
  user-select: none;
}

#chat .mes .mes_text details.ag-fold > summary::-webkit-details-marker,
#chat .mes .mes_text details.custom-ag-fold > summary::-webkit-details-marker {
  display: none !important;
}

#chat .mes .mes_text details.ag-fold.ag-fold-live > summary,
#chat .mes .mes_text details.custom-ag-fold.custom-ag-fold-live > summary {
  color: #fda4af !important;
}

#chat .mes .mes_text .ag-fold-body,
#chat .mes .mes_text .custom-ag-fold-body {
  padding: 8px 14px 10px !important;
  border-top: 1px solid rgba(255, 255, 255, 0.12) !important;
  max-height: 240px;
  overflow-y: auto;
}

#chat .mes .mes_text .ag-ana,
#chat .mes .mes_text .custom-ag-ana {
  color: var(--ag-panel-sub) !important;
  white-space: pre-wrap;
  font-size: 11.5px !important;
  line-height: 1.5 !important;
  margin-bottom: 6px;
}

#chat .mes .mes_text .ag-ops,
#chat .mes .mes_text .custom-ag-ops {
  display: flex !important;
  flex-wrap: wrap;
  gap: 5px;
}

#chat .mes .mes_text .ag-op,
#chat .mes .mes_text .custom-ag-op {
  display: inline-flex !important;
  align-items: center;
  gap: 5px;
  background: rgba(0, 0, 0, 0.28) !important;
  border: 1px solid var(--ag-opt-bd) !important;
  border-radius: 5px !important;
  padding: 2px 8px !important;
  font-size: 11.5px !important;
  color: var(--ag-opt-fg) !important;
}

#chat .mes .mes_text .ag-op-badge,
#chat .mes .mes_text .custom-ag-op-badge {
  font-size: 10px !important;
  text-transform: uppercase;
  padding: 0 4px;
  border-radius: 3px;
  background: rgba(212, 175, 55, 0.24) !important;
  color: #fde68a !important;
}

#chat .mes .mes_text .ag-op-delta .ag-op-badge,
#chat .mes .mes_text .ag-op-delta .custom-ag-op-badge,
#chat .mes .mes_text .custom-ag-op-delta .ag-op-badge,
#chat .mes .mes_text .custom-ag-op-delta .custom-ag-op-badge {
  background: rgba(56, 189, 248, 0.24) !important;
  color: #7dd3fc !important;
}

#chat .mes .mes_text .ag-op-insert .ag-op-badge,
#chat .mes .mes_text .ag-op-insert .custom-ag-op-badge,
#chat .mes .mes_text .custom-ag-op-insert .ag-op-badge,
#chat .mes .mes_text .custom-ag-op-insert .custom-ag-op-badge {
  background: rgba(244, 63, 94, 0.24) !important;
  color: #fda4af !important;
}

#chat .mes .mes_text .ag-op-k small,
#chat .mes .mes_text .custom-ag-op-k small {
  color: var(--ag-panel-sub) !important;
}

#chat .mes .mes_text .ag-op-v,
#chat .mes .mes_text .custom-ag-op-v {
  color: #fef08a !important;
  font-weight: 600 !important;
  max-width: 220px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* ====== 5. 署名台词 · 阵营火漆铭牌 + 角色色微光台词（保持行内古卷阅读流） ====== */
#chat .mes:not([is_user="true"]) .mes_text .ag-speech,
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-speech {
  --ag-sp-color: var(--ag-gold);
  display: inline;
}

#chat .mes:not([is_user="true"]) .mes_text .ag-speaker-badge,
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-speaker-badge {
  display: inline-flex !important;
  align-items: center;
  gap: 4px;
  vertical-align: 0.06em;
  margin: 0 5px 0 1px;
  padding: 0 8px 0 2px;
  min-height: 1.6em;
  background: var(--ag-panel-bg) !important;
  color: var(--ag-panel-fg) !important;
  border: 1px solid var(--ag-sp-color) !important;
  border-radius: 999px 5px 5px 999px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.22), inset 0 0 0 1px rgba(255, 255, 255, 0.06);
  font-family: "STZhongsong", "Noto Serif SC", "KaiTi", serif !important;
  font-size: 0.8em !important;
  font-weight: 700 !important;
  font-style: normal !important;
  line-height: 1.5 !important;
  letter-spacing: 1px;
  text-indent: 0 !important;
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  transition: box-shadow 0.18s ease, transform 0.18s ease;
}

#chat .mes:not([is_user="true"]) .mes_text .ag-speaker-badge:hover,
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-speaker-badge:hover,
#chat .mes:not([is_user="true"]) .mes_text .ag-speaker-badge[aria-expanded="true"],
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-speaker-badge[aria-expanded="true"] {
  transform: translateY(-1px);
  box-shadow: 0 0 0 1px var(--ag-sp-color), 0 3px 10px rgba(0, 0, 0, 0.3);
}

#chat .mes:not([is_user="true"]) .mes_text .ag-speaker-badge:focus-visible,
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-speaker-badge:focus-visible {
  outline: 2px solid var(--ag-sp-color);
  outline-offset: 2px;
}

#chat .mes .mes_text .ag-sp-crest {
  display: inline-grid;
  place-items: center;
  width: 1.45em;
  height: 1.45em;
  border-radius: 50%;
  background: radial-gradient(circle at 34% 30%, rgba(255, 255, 255, 0.55), transparent 44%), var(--ag-sp-color);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.3), 0 0 6px var(--ag-sp-color);
  font-size: 0.82em;
  line-height: 1;
  letter-spacing: 0;
  overflow: hidden;
  flex-shrink: 0;
}
#chat .mes .mes_text .ag-sp-crest.has-inline-ava {
  width: 1.56em;
  height: 1.56em;
  background: #120f0c;
}
#chat .mes .mes_text .ag-sp-crest img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
  display: block;
}

#chat .mes:not([is_user="true"]) .mes_text .ag-speech-body,
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-speech-body {
  color: var(--ag-dlg-fg) !important;
  font-weight: 600 !important;
  font-style: normal !important;
  background: var(--ag-dlg-bg) !important;
  border-bottom: 1px solid var(--ag-sp-color) !important;
  border-radius: 3px 3px 0 0;
  padding: 0 3px !important;
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
}

@supports (background: color-mix(in srgb, red 10%, transparent)) {
  #chat .mes:not([is_user="true"]) .mes_text .ag-speech-body,
  #chat .mes:not([is_user="true"]) .mes_text .custom-ag-speech-body {
    background: linear-gradient(180deg, transparent 10%, color-mix(in srgb, var(--ag-sp-color) 18%, transparent) 100%) !important;
    border-bottom-color: color-mix(in srgb, var(--ag-sp-color) 65%, var(--ag-dlg-fg)) !important;
  }
}

/* ====== 6. 角色实时状态浮签（挂在宿主 body，避免被卷轴 overflow 裁切） ====== */
.ag-sp-pop {
  position: fixed;
  z-index: 10050;
  left: 0;
  top: 0;
  box-sizing: border-box;
  width: min(288px, calc(100vw - 16px));
  padding: 12px 14px;
  background: var(--ag-panel-bg, #15120d);
  color: var(--ag-panel-fg, #f7e3a1);
  border: 1px solid var(--ag-sp-color, #c49a22);
  border-top: 3px solid var(--ag-sp-color, #c49a22);
  border-radius: 10px;
  box-shadow: var(--ag-panel-shadow, 0 10px 26px rgba(0, 0, 0, 0.5)), 0 0 22px -8px var(--ag-sp-color, #c49a22);
  font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
  font-size: 12.5px;
  line-height: 1.55;
  text-align: left;
  opacity: 0;
  transform: translateY(4px);
  transition: opacity 0.16s ease, transform 0.16s ease;
}
.ag-sp-pop[hidden] { display: none !important; }
.ag-sp-pop.is-open { opacity: 1; transform: none; }
.ag-sp-pop.is-above { transform: translateY(-4px); }
.ag-sp-pop.is-above.is-open { transform: none; }

.ag-sp-pop__head { display: flex; align-items: center; gap: 10px; }
.ag-sp-pop__crest {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: radial-gradient(circle at 34% 30%, rgba(255, 255, 255, 0.55), transparent 44%), var(--ag-sp-color, #c49a22);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35), 0 0 10px var(--ag-sp-color, #c49a22);
  font-size: 17px;
  line-height: 1;
  overflow: hidden;
}
.ag-sp-pop__crest--avatar {
  width: 48px;
  height: 48px;
  background: #0f0c09;
  border: 1.5px solid var(--ag-sp-color, #c49a22);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.5), 0 4px 12px rgba(0, 0, 0, 0.45), 0 0 12px -2px var(--ag-sp-color, #c49a22);
  cursor: zoom-in;
}
.ag-sp-pop__crest--avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
  display: block;
}
.ag-sp-pop__id { min-width: 0; flex: 1; }
.ag-sp-pop__tools {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
  flex-shrink: 0;
}
.ag-sp-pop__tbtn {
  appearance: none;
  padding: 2px 7px;
  border-radius: 99px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(255, 255, 255, 0.06);
  color: var(--ag-panel-fg, #f7e3a1);
  font-size: 10.5px;
  line-height: 1.35;
  cursor: pointer;
  white-space: nowrap;
}
.ag-sp-pop__tbtn:hover {
  border-color: var(--ag-sp-color, #c49a22);
  background: rgba(255, 255, 255, 0.14);
}
.ag-sp-pop__name {
  font-family: "STZhongsong", "Noto Serif SC", "KaiTi", serif;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 1px;
  color: var(--ag-panel-fg, #f7e3a1);
}
.ag-sp-pop__faction { font-size: 11.5px; color: var(--ag-panel-sub, #c7bda6); }
.ag-sp-pop__rank {
  margin-top: 9px;
  padding-top: 8px;
  border-top: 1px dashed rgba(255, 255, 255, 0.16);
  color: var(--ag-panel-sub, #c7bda6);
  font-size: 12px;
  overflow-wrap: anywhere;
}
.ag-sp-pop__meter { margin-top: 8px; }
.ag-sp-pop__row { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
.ag-sp-pop__label { color: var(--ag-panel-sub, #c7bda6); font-size: 11.5px; }
.ag-sp-pop__label b { color: var(--ag-panel-fg, #f7e3a1); font-weight: 700; }
.ag-sp-pop__val { font-weight: 700; font-variant-numeric: tabular-nums; }
.ag-sp-pop__track {
  height: 6px;
  margin-top: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  overflow: hidden;
}
.ag-sp-pop__fill {
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--ag-sp-color, #c49a22), var(--ag-opt-bar, #eab308));
}
.ag-sp-pop__fill--lust { background: linear-gradient(90deg, #f9a8d4, #f43f5e); }
.ag-sp-pop__thought {
  margin-top: 10px;
  padding: 7px 10px;
  border-left: 2px solid var(--ag-sp-color, #c49a22);
  border-radius: 0 6px 6px 0;
  background: rgba(255, 255, 255, 0.05);
}
.ag-sp-pop__thought p {
  margin: 2px 0 0;
  font-family: "STKaiti", "KaiTi", "Noto Serif SC", serif;
  font-size: 13.5px;
  font-style: normal;
  color: var(--ag-panel-fg, #f7e3a1);
  overflow-wrap: anywhere;
}
.ag-sp-pop__note { margin-top: 9px; color: var(--ag-panel-sub, #c7bda6); font-size: 12px; }

/* ====== 7. 6 维天机圣谕选项槽位徽标 ====== */
#chat .mes .mes_text .ag-opt[data-ag-slot="1"], #chat .mes .mes_text .custom-ag-opt[data-ag-slot="1"] { --ag-slot: #f5b942; }
#chat .mes .mes_text .ag-opt[data-ag-slot="2"], #chat .mes .mes_text .custom-ag-opt[data-ag-slot="2"] { --ag-slot: #7dd3fc; }
#chat .mes .mes_text .ag-opt[data-ag-slot="3"], #chat .mes .mes_text .custom-ag-opt[data-ag-slot="3"] { --ag-slot: #f9a8d4; }
#chat .mes .mes_text .ag-opt[data-ag-slot="4"], #chat .mes .mes_text .custom-ag-opt[data-ag-slot="4"] { --ag-slot: #c4b5fd; }
#chat .mes .mes_text .ag-opt[data-ag-slot="5"], #chat .mes .mes_text .custom-ag-opt[data-ag-slot="5"] { --ag-slot: #fb7185; }
#chat .mes .mes_text .ag-opt[data-ag-slot="6"], #chat .mes .mes_text .custom-ag-opt[data-ag-slot="6"] { --ag-slot: #6ee7b7; }

#chat .mes:not([is_user="true"]) .mes_text .ag-opt[data-ag-slot],
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-opt[data-ag-slot] {
  border-left-color: var(--ag-slot, var(--ag-opt-bar)) !important;
}

#chat .mes:not([is_user="true"]) .mes_text .ag-opt:focus-visible,
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-opt:focus-visible,
#chat .mes:not([is_user="true"]) .mes_text .ag-opt-edit:focus-visible,
#chat .mes:not([is_user="true"]) .mes_text .custom-ag-opt-edit:focus-visible {
  outline: 2px solid var(--ag-slot, var(--ag-opt-bar));
  outline-offset: 2px;
}

#chat .mes .mes_text .ag-opt-sigil {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 52px;
  padding: 3px 0 2px;
  border: 1px solid var(--ag-slot, var(--ag-opt-bd));
  border-radius: 5px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.06), rgba(0, 0, 0, 0.2));
  line-height: 1.2;
  text-indent: 0;
}
@supports (background: color-mix(in srgb, red 10%, transparent)) {
  #chat .mes .mes_text .ag-opt-sigil {
    background: linear-gradient(180deg, color-mix(in srgb, var(--ag-slot, #eab308) 20%, transparent), rgba(0, 0, 0, 0.2));
  }
}
#chat .mes .mes_text .ag-opt-sigil-num {
  font-family: "STZhongsong", "Noto Serif SC", "KaiTi", serif;
  font-size: 15px;
  font-weight: 700;
  color: var(--ag-slot, var(--ag-panel-fg)) !important;
}
#chat .mes .mes_text .ag-opt-sigil-name {
  font-size: 11px;
  letter-spacing: 0.5px;
  white-space: nowrap;
  color: var(--ag-opt-fg) !important;
  opacity: 0.88;
}

@media (prefers-reduced-motion: reduce) {
  .ag-sp-pop,
  .ag-sp-pop.is-above { transition: none; transform: none; }
  #chat .mes:not([is_user="true"]) .mes_text .ag-speaker-badge,
  #chat .mes:not([is_user="true"]) .mes_text .custom-ag-speaker-badge,
  #chat .mes:not([is_user="true"]) .mes_text .ag-opt,
  #chat .mes:not([is_user="true"]) .mes_text .custom-ag-opt { transition: none !important; transform: none !important; }
}

@media (max-width: 560px) {
  #chat .mes:not([is_user="true"]) .mes_text .ag-scroll-frame {
    padding: 20px 15px 18px;
    font-size: 14.5px !important;
  }
}
`;

const hostDoc = window.parent && window.parent.document ? window.parent.document : document;
let observer = null;
let rafId = null;
let runtimeStyleOverride = null;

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

function hasAgClass(el, base) {
  return Boolean(el && el.classList && (el.classList.contains(base) || el.classList.contains('custom-' + base)));
}

function injectHostCss() {
  let styleEl = hostDoc.getElementById(STYLE_ID);
  if (!styleEl) {
    styleEl = hostDoc.createElement('style');
    styleEl.id = STYLE_ID;
    hostDoc.head.appendChild(styleEl);
  }
  styleEl.textContent = THEME_CSS;
}

function resolveCurrentStyle(passedStat) {
  if (runtimeStyleOverride && runtimeStyleOverride !== 'auto' && VALID_STYLES.includes(runtimeStyleOverride)) {
    return runtimeStyleOverride;
  }
  try {
    const manual = runtimeStyleOverride === 'auto' ? 'auto' : localStorage.getItem('ag_style_override');
    if (manual && manual !== 'auto' && VALID_STYLES.includes(manual)) {
      return manual;
    }
  } catch (e) {}

  try {
    if (typeof getLastMessageId === 'function' && getLastMessageId() === 0 && typeof getChatMessages === 'function') {
      const m0 = getChatMessages(0, { include_swipes: true })?.[0];
      if (m0) {
        if (typeof m0.swipe_id === 'number' && SWIPE_STYLE_MAP[m0.swipe_id]) {
          return SWIPE_STYLE_MAP[m0.swipe_id];
        }
        const styleMatch = String(m0.message || '').match(/"path"\s*:\s*"\/开局\/界面风格"\s*,\s*"value"\s*:\s*"([^"]+)"/);
        if (styleMatch && VALID_STYLES.includes(styleMatch[1])) {
          return styleMatch[1];
        }
      }
    }
  } catch (e) {}

  const allVars = typeof getAllVariables === 'function' ? getAllVariables() : {};
  const stat = passedStat || getVal(allVars, 'stat_data', {});
  const fromVar = getVal(stat, '开局.界面风格');
  if (fromVar && VALID_STYLES.includes(fromVar)) {
    return fromVar;
  }

  try {
    if (typeof getChatMessages === 'function') {
      const m0 = getChatMessages(0, { include_swipes: true })?.[0];
      if (m0 && typeof m0.swipe_id === 'number' && SWIPE_STYLE_MAP[m0.swipe_id]) {
        return SWIPE_STYLE_MAP[m0.swipe_id];
      }
    }
  } catch (e) {}

  return '皇廷金卷';
}

function applyChatStyleAttr(passedStat) {
  const targetStyle = resolveCurrentStyle(passedStat);
  const chatEl = hostDoc.getElementById('chat');
  if (chatEl) {
    if (chatEl.getAttribute('data-ag-style') !== targetStyle) {
      chatEl.setAttribute('data-ag-style', targetStyle);
    }
    const stampLabel = STAMP_TEXT_MAP[targetStyle] || '皇廷圣谕';
    chatEl.querySelectorAll('.ag-seal-stamp').forEach((st) => {
      if (st.textContent !== stampLabel) st.textContent = stampLabel;
    });
  }
  // 同步写入宿主根属性，方便所有楼尾状态栏 iframe 通过 MutationObserver 毫秒级无感同步主题
  if (hostDoc.documentElement && hostDoc.documentElement.getAttribute('data-ag-style') !== targetStyle) {
    hostDoc.documentElement.setAttribute('data-ag-style', targetStyle);
  }
  return targetStyle;
}

function highlightInlineSpeechAndThought(container) {
  const paragraphs = container.querySelectorAll('p');
  paragraphs.forEach((p) => {
    if (p.getAttribute('data-ag-typset') === '1') return;
    p.setAttribute('data-ag-typset', '1');

    const walker = hostDoc.createTreeWalker(p, NodeFilter.SHOW_TEXT, null);
    const textNodes = [];
    let n;
    while ((n = walker.nextNode())) {
      if (n.nodeValue && /[「」（）]/.test(n.nodeValue)) {
        const parentTag = n.parentElement?.tagName;
        if (parentTag !== 'SCRIPT' && parentTag !== 'STYLE' && !n.parentElement?.closest(SPEECH_SELECTOR)) {
          textNodes.push(n);
        }
      }
    }

    for (const tn of textNodes) {
      const raw = tn.nodeValue;
      const parts = raw.split(/(「[^」]+」|（[^）]+）)/g);
      if (parts.length <= 1) continue;
      const frag = hostDoc.createDocumentFragment();
      for (const seg of parts) {
        if (!seg) continue;
        if (seg.startsWith('「') && seg.endsWith('」')) {
          const sp = hostDoc.createElement('span');
          sp.className = 'ag-dlg';
          sp.textContent = seg;
          frag.appendChild(sp);
        } else if (seg.startsWith('（') && seg.endsWith('）')) {
          const sp = hostDoc.createElement('span');
          sp.className = 'ag-mind';
          sp.textContent = seg;
          frag.appendChild(sp);
        } else {
          frag.appendChild(hostDoc.createTextNode(seg));
        }
      }
      tn.parentNode?.replaceChild(frag, tn);
    }
  });
}

function cleanIframePreWrappers(mesText) {
  mesText.querySelectorAll('iframe').forEach((ifr) => {
    const pre = ifr.closest('pre');
    if (pre && !pre.classList.contains('ag-iframe-host')) {
      pre.classList.add('ag-iframe-host');
    }
    if (ifr.parentElement && !ifr.parentElement.classList.contains('ag-iframe-host')) {
      ifr.parentElement.classList.add('ag-iframe-host');
    }
  });
}

function unwrapScrollFrame(mesText) {
  const existingFrame = mesText.querySelector('.ag-scroll-frame');
  if (existingFrame && existingFrame.parentNode) {
    existingFrame.querySelectorAll('.ag-seal-stamp').forEach((s) => s.remove());
    while (existingFrame.firstChild) {
      existingFrame.parentNode.insertBefore(existingFrame.firstChild, existingFrame);
    }
    existingFrame.remove();
  }
  mesText.querySelectorAll('.ag-prose-start, .custom-ag-prose-start, .ag-prose-end, .custom-ag-prose-end').forEach((m) => m.remove());
}

function enhanceMessageNode(mesText, activeStyle) {
  if (!mesText) return;
  cleanIframePreWrappers(mesText);
  if (activeStyle === '纯净原生态') {
    unwrapScrollFrame(mesText);
    return;
  }
  const stampLabel = STAMP_TEXT_MAP[activeStyle] || '皇廷圣谕';

  // 路径 A：标准 <content> 锚点 —— 世界栏居上、刻印正文居中、圣谕选项台居下，形成鲜明三段式撞色
  const startMarker = mesText.querySelector('.ag-prose-start, .custom-ag-prose-start');
  if (startMarker) {
    const endMarker = mesText.querySelector('.ag-prose-end, .custom-ag-prose-end');
    const frame = hostDoc.createElement('div');
    frame.className = 'ag-scroll-frame';

    const stamp = hostDoc.createElement('span');
    stamp.className = 'ag-seal-stamp';
    stamp.textContent = stampLabel;
    frame.appendChild(stamp);

    startMarker.parentNode.insertBefore(frame, startMarker);

    let cur = startMarker.nextSibling;
    while (cur && cur !== endMarker) {
      const next = cur.nextSibling;
      const hasIfr = cur.nodeType === 1 && (cur.tagName === 'IFRAME' || cur.querySelector?.('iframe'));
      const isSceneOrChoices = cur.nodeType === 1 && (hasAgClass(cur, 'ag-scene-bar') || hasAgClass(cur, 'ag-choices'));
      if (!hasIfr && !isSceneOrChoices) {
        frame.appendChild(cur);
      }
      cur = next;
    }

    startMarker.remove();
    if (endMarker) endMarker.remove();

    highlightInlineSpeechAndThought(frame);
    return;
  }

  const existingFrame = mesText.querySelector('.ag-scroll-frame');
  if (existingFrame) {
    const st = existingFrame.querySelector('.ag-seal-stamp');
    if (st && st.textContent !== stampLabel) st.textContent = stampLabel;
    highlightInlineSpeechAndThought(existingFrame);
    return;
  }

  // 路径 B：防掉格式兜底（保留独立世界栏与选项栏在外层撞色，仅将纯正文段落收入刻印卷轴）
  if (mesText.querySelector('.ag-fold-live, .custom-ag-fold-live')) return;

  const children = Array.from(mesText.children);
  const proseNodes = children.filter(
    (el) =>
      (el.tagName === 'P' ||
        el.tagName === 'HR' ||
        el.tagName === 'BLOCKQUOTE' ||
        hasAgClass(el, 'ag-decree')) &&
      el.tagName !== 'IFRAME' &&
      !el.classList.contains('TH-render') &&
      !el.querySelector('iframe')
  );

  if (proseNodes.some((el) => el.tagName === 'P' && el.textContent.trim().length > 10)) {
    const frame = hostDoc.createElement('div');
    frame.className = 'ag-scroll-frame';
    const stamp = hostDoc.createElement('span');
    stamp.className = 'ag-seal-stamp';
    stamp.textContent = stampLabel;
    frame.appendChild(stamp);

    proseNodes[0].parentNode.insertBefore(frame, proseNodes[0]);
    for (const node of proseNodes) {
      frame.appendChild(node);
    }
    highlightInlineSpeechAndThought(frame);
  }
}

function scanAllAiMessages() {
  const activeStyle = applyChatStyleAttr();
  const nodes = hostDoc.querySelectorAll('#chat .mes:not([is_user="true"]) .mes_text');
  nodes.forEach((n) => {
    enhanceMessageNode(n, activeStyle);
    enhanceSpeechBadges(n);
    enhanceChoiceSlots(n);
  });
  // 楼层被重渲染（编辑/滑动/删除）后，旧锚点已脱离文档，浮签随之收起
  if (popAnchor && !popAnchor.isConnected) closePop();
}

function scheduleScan() {
  if (rafId) cancelAnimationFrame(rafId);
  rafId = requestAnimationFrame(() => {
    rafId = null;
    scanAllAiMessages();
  });
}

/* ======================================================================
   署名台词 · 阵营火漆铭牌
   输入契约（正则 ag20-md-04b，静态消息会被 DOMPurify 改写为 custom- 前缀）：
   <span class="ag-speech" data-speaker="名"><span class="ag-speaker-badge">名</span><span class="ag-speech-body">「…」</span></span>
   ====================================================================== */
let latestStat = null;
let popEl = null;
let popAnchor = null;
let popPinned = false;
let popShowTimer = null;
let popHideTimer = null;
let suppressFocusOpen = false;
const hostWin = hostDoc.defaultView || window;

function resolveSpeakerKey(rawName) {
  const name = String(rawName || '').trim();
  if (!name) return '';
  if (SPEAKER_PROFILES[name]) return name;
  // 全名/带姓氏的署名（如「塞西莉亚·金麦」「莉莉娅·梵·阿斯托利亚」）按最长前缀归档，避免莉莉娅/莉莉丝/莉莉安互相误认
  const prefixHit = PROFILE_KEYS_BY_LEN.find((k) => name.startsWith(k));
  if (prefixHit) return prefixHit;
  return PROFILE_KEYS_BY_LEN.find((k) => name.includes(k)) || '';
}

function getDivineEyeBridge() {
  try {
    if (hostWin && hostWin.AGDivineEye) return hostWin.AGDivineEye;
    if (window.AGDivineEye) return window.AGDivineEye;
  } catch (e) {}
  return null;
}

function renderInlineBadgeCrest(crestEl, key, rawName, profile, statObj) {
  const fallbackEmoji = (profile && profile.crest) || '✦';
  const eye = getDivineEyeBridge();
  const npc = statObj ? findNpcRecord(statObj, key, rawName) : null;
  const ava = eye && typeof eye.getAvatarInfo === 'function' ? eye.getAvatarInfo(key || rawName, npc) : null;
  crestEl.replaceChildren();
  if (ava && ava.inlineAvatar && ava.avatarUrl) {
    crestEl.classList.add('has-inline-ava');
    const img = hostDoc.createElement('img');
    img.src = ava.avatarUrl;
    img.alt = '';
    img.referrerPolicy = 'no-referrer';
    img.style.objectPosition = `${ava.focusX ?? 50}% ${ava.focusY ?? 18}%`;
    img.addEventListener('error', () => {
      crestEl.classList.remove('has-inline-ava');
      crestEl.textContent = fallbackEmoji;
    });
    crestEl.appendChild(img);
  } else {
    crestEl.classList.remove('has-inline-ava');
    crestEl.textContent = fallbackEmoji;
  }
}

function refreshAllBadgeCrests() {
  const chatEl = hostDoc.getElementById('chat');
  if (!chatEl) return;
  const stat = readStatData();
  chatEl.querySelectorAll(SPEECH_SELECTOR).forEach((sp) => {
    const crest = sp.querySelector('.ag-sp-crest');
    if (!crest) return;
    const rawName = (sp.getAttribute('data-speaker') || '').trim();
    const key = sp.getAttribute('data-ag-speaker-key') || resolveSpeakerKey(rawName);
    const profile = key ? SPEAKER_PROFILES[key] : null;
    renderInlineBadgeCrest(crest, key, rawName, profile, stat);
  });
}

function enhanceSpeechBadges(root) {
  const stat = readStatData();
  root.querySelectorAll(SPEECH_SELECTOR).forEach((sp) => {
    if (sp.getAttribute('data-ag-badged') === '1') return;
    const badge = Array.from(sp.children).find((c) => hasAgClass(c, 'ag-speaker-badge'));
    if (!badge) return;
    const rawName = (sp.getAttribute('data-speaker') || badge.textContent || '').trim();
    if (!rawName) return;
    sp.setAttribute('data-ag-badged', '1');

    const key = resolveSpeakerKey(rawName);
    const profile = key ? SPEAKER_PROFILES[key] : null;
    if (profile && profile.color) sp.style.setProperty('--ag-sp-color', profile.color);
    sp.setAttribute('data-ag-speaker-key', key);

    const crest = hostDoc.createElement('span');
    crest.className = 'ag-sp-crest';
    crest.setAttribute('aria-hidden', 'true');
    renderInlineBadgeCrest(crest, key, rawName, profile, stat);
    const nameEl = hostDoc.createElement('span');
    nameEl.className = 'ag-sp-name';
    nameEl.textContent = rawName;
    badge.replaceChildren(crest, nameEl);

    badge.setAttribute('role', 'button');
    badge.setAttribute('tabindex', '0');
    badge.setAttribute('aria-expanded', 'false');
    badge.setAttribute('aria-label', `${rawName}：查看当前状态与立绘头像`);
  });
}

/* ====== 角色实时状态浮签 ====== */
function readStatData() {
  try {
    const all = typeof getAllVariables === 'function' ? getAllVariables() : null;
    const s = getVal(all, 'stat_data', null);
    if (s && typeof s === 'object' && Object.keys(s).length) return s;
  } catch (e) {}
  return latestStat || {};
}

function findNpcRecord(stat, key, rawName) {
  const npcs = getVal(stat, 'NPC状态', null);
  if (!npcs || typeof npcs !== 'object') return null;
  for (const k of [key, rawName]) {
    if (k && npcs[k] && typeof npcs[k] === 'object') return npcs[k];
  }
  const hit = Object.keys(npcs)
    .filter((k) => k.length >= 2 && rawName.startsWith(k))
    .sort((a, b) => b.length - a.length)[0];
  return hit && typeof npcs[hit] === 'object' ? npcs[hit] : null;
}

function toPct(v) {
  if (v === null || v === undefined || v === '') return null;
  const n = Number(v);
  if (!Number.isFinite(n)) return null;
  return Math.max(0, Math.min(100, Math.round(n)));
}

function toText(v) {
  if (v === null || v === undefined || typeof v === 'object') return '';
  return String(v).trim();
}

function popNode(tag, cls, text) {
  const el = hostDoc.createElement(tag);
  if (cls) el.className = cls;
  if (text !== undefined) el.textContent = text;
  return el;
}

function buildMeter(label, stageName, pct, fillMod) {
  const box = popNode('div', 'ag-sp-pop__meter');
  const row = popNode('div', 'ag-sp-pop__row');
  const lab = popNode('span', 'ag-sp-pop__label', label);
  if (stageName) {
    lab.append(' · ');
    lab.append(popNode('b', '', stageName));
  }
  row.append(lab, popNode('span', 'ag-sp-pop__val', pct === null ? '—' : `${pct}%`));
  const track = popNode('div', 'ag-sp-pop__track');
  track.setAttribute('aria-hidden', 'true');
  const fill = popNode('div', `ag-sp-pop__fill${fillMod ? ` ag-sp-pop__fill--${fillMod}` : ''}`);
  fill.style.width = `${pct === null ? 0 : pct}%`;
  track.append(fill);
  box.append(row, track);
  return box;
}

function buildPopContent(pop, rawName, key) {
  const profile = key ? SPEAKER_PROFILES[key] : null;
  const stat = readStatData();
  const npc = findNpcRecord(stat, key, rawName);
  if (!profile && !npc) return false;

  pop.replaceChildren();
  pop.style.setProperty('--ag-sp-color', (profile && profile.color) || 'var(--ag-gold)');

  const targetChar = key || rawName;
  const fallbackEmoji = (profile && profile.crest) || '✦';
  const eye = getDivineEyeBridge();
  const avaInfo = eye && typeof eye.getAvatarInfo === 'function' ? eye.getAvatarInfo(targetChar, npc) : null;

  const head = popNode('div', 'ag-sp-pop__head');
  const crest = popNode('span', 'ag-sp-pop__crest');
  if (avaInfo && avaInfo.useAvatar && avaInfo.avatarUrl) {
    crest.classList.add('ag-sp-pop__crest--avatar');
    crest.title = `点击查看「${targetChar}」完整立绘大图`;
    const img = hostDoc.createElement('img');
    img.src = avaInfo.avatarUrl;
    img.alt = rawName;
    img.referrerPolicy = 'no-referrer';
    img.style.objectPosition = `${avaInfo.focusX ?? 50}% ${avaInfo.focusY ?? 18}%`;
    img.addEventListener('error', () => {
      crest.classList.remove('ag-sp-pop__crest--avatar');
      crest.replaceChildren();
      crest.textContent = fallbackEmoji;
    });
    crest.appendChild(img);
    crest.addEventListener('click', (ev) => {
      ev.stopPropagation();
      if (eye && typeof eye.openPortraitLightbox === 'function') {
        closePop();
        eye.openPortraitLightbox(targetChar, stat);
      }
    });
  } else {
    crest.setAttribute('aria-hidden', 'true');
    crest.textContent = fallbackEmoji;
  }

  const id = popNode('div', 'ag-sp-pop__id');
  id.append(popNode('div', 'ag-sp-pop__name', rawName));
  if (profile) id.append(popNode('div', 'ag-sp-pop__faction', `${profile.factionBadge} ${profile.faction}`));
  head.append(crest, id);

  if (eye && profile && profile.faction !== '至高神权本源') {
    const tools = popNode('div', 'ag-sp-pop__tools');
    if (avaInfo && avaInfo.hasAnyPortrait && typeof eye.togglePopAvatarMode === 'function') {
      const toggleBtn = popNode('button', 'ag-sp-pop__tbtn', avaInfo.useAvatar ? '😀 切Emoji' : '🖼️ 切头像');
      toggleBtn.type = 'button';
      toggleBtn.title = '在角色立绘头像与默认 Emoji 徽记之间一键切换';
      toggleBtn.addEventListener('click', async (ev) => {
        ev.stopPropagation();
        await eye.togglePopAvatarMode(targetChar);
        refreshOpenPop();
      });
      tools.append(toggleBtn);
    }
    if (typeof eye.openPortraitManager === 'function') {
      const pmBtn = popNode('button', 'ag-sp-pop__tbtn', avaInfo && avaInfo.hasAnyPortrait ? '⚙️ 立绘' : '🖼️ 设头像');
      pmBtn.type = 'button';
      pmBtn.title = `打开「${targetChar}」立绘导入、头像裁剪与生图提示词工坊`;
      pmBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        closePop();
        eye.openPortraitManager(targetChar);
      });
      tools.append(pmBtn);
    }
    head.append(tools);
  }
  pop.append(head);

  if (npc) {
    const rank = toText(npc.身份位阶);
    if (rank) pop.append(popNode('div', 'ag-sp-pop__rank', rank));
    pop.append(buildMeter('堕落', toText(npc.堕落阶段), toPct(npc.堕落值), ''));
    pop.append(buildMeter('情欲', '', toPct(npc.情欲值), 'lust'));
    const thought = toText(npc.心里话);
    if (thought && thought !== '...') {
      const box = popNode('div', 'ag-sp-pop__thought');
      box.append(popNode('span', 'ag-sp-pop__label', '心里话'), popNode('p', '', thought));
      pop.append(box);
    }
  } else if (profile && profile.faction !== '至高神权本源') {
    pop.append(popNode('div', 'ag-sp-pop__note', '尚未登记进神权名册'));
  }
  return true;
}

function ensurePop() {
  if (popEl && popEl.isConnected) return popEl;
  const stale = hostDoc.getElementById(POP_ID);
  if (stale) stale.remove();
  popEl = hostDoc.createElement('div');
  popEl.id = POP_ID;
  popEl.className = 'ag-sp-pop';
  popEl.setAttribute('role', 'tooltip');
  popEl.hidden = true;
  popEl.addEventListener('pointerenter', () => clearTimeout(popHideTimer));
  popEl.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse' && !popPinned) scheduleHidePop();
  });
  hostDoc.body.appendChild(popEl);
  return popEl;
}

function placePop(pop, anchor) {
  const vw = hostDoc.documentElement.clientWidth || hostWin.innerWidth;
  const vh = hostDoc.documentElement.clientHeight || hostWin.innerHeight;
  const r = anchor.getBoundingClientRect();
  const pw = pop.offsetWidth;
  const ph = pop.offsetHeight;
  const gap = 8;
  const left = Math.max(8, Math.min(r.left, vw - pw - 8));
  let top = r.bottom + gap;
  let above = false;
  if (top + ph > vh - 8 && r.top - gap - ph >= 8) {
    top = r.top - gap - ph;
    above = true;
  }
  top = Math.max(8, Math.min(top, vh - ph - 8));
  pop.style.left = `${Math.round(left)}px`;
  pop.style.top = `${Math.round(top)}px`;
  pop.classList.toggle('is-above', above);
}

function openPop(badge, pinned) {
  clearTimeout(popShowTimer);
  clearTimeout(popHideTimer);
  const sp = badge.closest(SPEECH_SELECTOR);
  if (!sp) return;
  const rawName = (badge.querySelector('.ag-sp-name')?.textContent || sp.getAttribute('data-speaker') || '').trim();
  const key = sp.getAttribute('data-ag-speaker-key') || resolveSpeakerKey(rawName);
  const pop = ensurePop();
  if (!buildPopContent(pop, rawName, key)) {
    closePop();
    return;
  }
  if (popAnchor && popAnchor !== badge) {
    popAnchor.setAttribute('aria-expanded', 'false');
    popAnchor.removeAttribute('aria-describedby');
  }
  popAnchor = badge;
  popPinned = Boolean(pinned);
  pop.setAttribute('data-ag-style', hostDoc.getElementById('chat')?.getAttribute('data-ag-style') || '皇廷金卷');
  pop.classList.remove('is-open');
  pop.hidden = false;
  placePop(pop, badge);
  requestAnimationFrame(() => pop.classList.add('is-open'));
  badge.setAttribute('aria-expanded', 'true');
  badge.setAttribute('aria-describedby', POP_ID);
}

function closePop() {
  clearTimeout(popShowTimer);
  clearTimeout(popHideTimer);
  if (popEl) {
    popEl.classList.remove('is-open');
    popEl.hidden = true;
  }
  if (popAnchor) {
    popAnchor.setAttribute('aria-expanded', 'false');
    popAnchor.removeAttribute('aria-describedby');
  }
  popAnchor = null;
  popPinned = false;
}

function scheduleHidePop() {
  clearTimeout(popHideTimer);
  popHideTimer = setTimeout(closePop, 160);
}

function togglePinnedPop(badge) {
  if (popAnchor === badge && popPinned) closePop();
  else openPop(badge, true);
}

function refreshOpenPop() {
  if (!popAnchor) return;
  if (popAnchor.isConnected) openPop(popAnchor, popPinned);
  else closePop();
}

function onChatPointerOver(e) {
  if (e.pointerType !== 'mouse') return;
  const badge = e.target.closest?.(BADGE_SELECTOR);
  if (!badge) return;
  clearTimeout(popHideTimer);
  if (popAnchor === badge) return;
  clearTimeout(popShowTimer);
  popShowTimer = setTimeout(() => openPop(badge, false), 120);
}

function onChatPointerOut(e) {
  if (e.pointerType !== 'mouse') return;
  const badge = e.target.closest?.(BADGE_SELECTOR);
  if (!badge || (e.relatedTarget && badge.contains(e.relatedTarget))) return;
  clearTimeout(popShowTimer);
  if (popAnchor === badge && !popPinned) scheduleHidePop();
}

function onChatFocusIn(e) {
  if (suppressFocusOpen) return;
  const badge = e.target.closest?.(BADGE_SELECTOR);
  if (badge && popAnchor !== badge) openPop(badge, false);
}

function onChatFocusOut(e) {
  const badge = e.target.closest?.(BADGE_SELECTOR);
  if (badge && popAnchor === badge && !popPinned) closePop();
}

function onDocPointerDown(e) {
  if (!popAnchor) return;
  const t = e.target;
  if (popEl && popEl.contains(t)) return;
  if (t && t.closest && t.closest(BADGE_SELECTOR)) return;
  closePop();
}

function onDocKeyDown(e) {
  if (e.key !== 'Escape' || !popAnchor) return;
  const anchor = popAnchor;
  const wasPinned = popPinned;
  closePop();
  if (wasPinned && anchor.isConnected) {
    // 归还焦点时不要触发「聚焦即打开」，否则 Esc 关闭后浮签会立刻重新弹出
    suppressFocusOpen = true;
    try {
      anchor.focus({ preventScroll: true });
    } finally {
      suppressFocusOpen = false;
    }
  }
}

function onViewportShift() {
  if (popAnchor) closePop();
}

/* ====== 6 维天机圣谕选项槽位徽标 ====== */
function enhanceChoiceSlots(root) {
  root.querySelectorAll('.ag-opts, .custom-ag-opts').forEach((box) => {
    Array.from(box.querySelectorAll(OPT_SELECTOR)).forEach((opt, i) => {
      if (opt.getAttribute('data-ag-slot')) return;
      opt.setAttribute('data-ag-slot', String(i + 1));
      opt.setAttribute('role', 'button');
      opt.setAttribute('tabindex', '0');
      const slot = CHOICE_SLOTS[i];
      if (!slot) return;
      const sigil = hostDoc.createElement('span');
      sigil.className = 'ag-opt-sigil';
      const num = hostDoc.createElement('span');
      num.className = 'ag-opt-sigil-num';
      num.setAttribute('aria-hidden', 'true');
      num.textContent = slot.num;
      const name = hostDoc.createElement('span');
      name.className = 'ag-opt-sigil-name';
      name.textContent = slot.name;
      sigil.append(num, name);
      opt.insertBefore(sigil, opt.firstChild);
    });
  });
}

function cleanChoiceText(raw) {
  return String(raw || '').replace(/^\s*\d+[\.\、\s]*/, '').replace(/\|/g, '｜').trim();
}

async function fillChoiceIntoInput(editBtn) {
  const optBox = editBtn.closest(OPT_SELECTOR);
  const clean = cleanChoiceText(optBox?.querySelector('.ag-opt-txt, .custom-ag-opt-txt')?.textContent);
  if (clean && typeof triggerSlash === 'function') {
    await triggerSlash(`/setinput ${clean}`);
    if (typeof toastr !== 'undefined') toastr.info('已填入输入框，可自由编辑后发送', '圣谕抉择');
  }
}

async function sendChoice(optRow) {
  if (optRow.classList.contains('ag-sending')) return;
  const clean = cleanChoiceText(optRow.querySelector('.ag-opt-txt, .custom-ag-opt-txt')?.textContent);
  if (!clean) return;
  optRow.classList.add('ag-sending');
  try {
    if (typeof triggerSlash === 'function') {
      await triggerSlash(`/send ${clean} | /trigger`);
    }
  } finally {
    setTimeout(() => optRow.classList.remove('ag-sending'), 2500);
  }
}

async function onChatClick(e) {
  const badge = e.target.closest?.(BADGE_SELECTOR);
  if (badge) {
    e.preventDefault();
    togglePinnedPop(badge);
    return;
  }

  const editBtn = e.target.closest?.(EDIT_SELECTOR);
  if (editBtn) {
    e.preventDefault();
    e.stopPropagation();
    await fillChoiceIntoInput(editBtn);
    return;
  }

  const optRow = e.target.closest?.(OPT_SELECTOR);
  if (optRow) {
    e.preventDefault();
    await sendChoice(optRow);
  }
}

function onChatKeyDown(e) {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const t = e.target;
  if (!t || !t.closest) return;
  if (t.closest(BADGE_SELECTOR) === t) {
    e.preventDefault();
    togglePinnedPop(t);
    return;
  }
  if (t.closest(EDIT_SELECTOR) === t) {
    e.preventDefault();
    e.stopPropagation();
    fillChoiceIntoInput(t);
    return;
  }
  if (t.closest(OPT_SELECTOR) === t) {
    e.preventDefault();
    sendChoice(t);
  }
}

const CHAT_LISTENERS = [
  ['click', onChatClick],
  ['keydown', onChatKeyDown],
  ['pointerover', onChatPointerOver],
  ['pointerout', onChatPointerOut],
  ['focusin', onChatFocusIn],
  ['focusout', onChatFocusOut],
  ['scroll', onViewportShift],
];

function onPortraitsUpdated() {
  refreshAllBadgeCrests();
  refreshOpenPop();
}

function bindChatListeners(chatEl) {
  for (const [type, fn] of CHAT_LISTENERS) {
    chatEl.removeEventListener(type, fn);
    chatEl.addEventListener(type, fn, type === 'scroll' ? { passive: true } : false);
  }
  hostDoc.removeEventListener('pointerdown', onDocPointerDown, true);
  hostDoc.addEventListener('pointerdown', onDocPointerDown, true);
  hostDoc.removeEventListener('keydown', onDocKeyDown);
  hostDoc.addEventListener('keydown', onDocKeyDown);
  hostWin.removeEventListener('resize', onViewportShift);
  hostWin.addEventListener('resize', onViewportShift);
  hostWin.removeEventListener('ag_portraits_updated', onPortraitsUpdated);
  hostWin.addEventListener('ag_portraits_updated', onPortraitsUpdated);
}

function onStatUpdated(stat) {
  if (stat && typeof stat === 'object') latestStat = stat;
  applyChatStyleAttr(stat);
  scheduleScan();
  refreshAllBadgeCrests();
  refreshOpenPop();
}

function cleanup() {
  if (observer) {
    observer.disconnect();
    observer = null;
  }
  closePop();
  const pop = hostDoc.getElementById(POP_ID);
  if (pop) pop.remove();
  popEl = null;
  const chatEl = hostDoc.getElementById('chat');
  if (chatEl) {
    for (const [type, fn] of CHAT_LISTENERS) chatEl.removeEventListener(type, fn);
    chatEl.removeAttribute('data-ag-style');
  }
  hostDoc.removeEventListener('pointerdown', onDocPointerDown, true);
  hostDoc.removeEventListener('keydown', onDocKeyDown);
  hostWin.removeEventListener('resize', onViewportShift);
  hostWin.removeEventListener('ag_portraits_updated', onPortraitsUpdated);
  if (hostDoc.documentElement) {
    hostDoc.documentElement.removeAttribute('data-ag-style');
  }
  const styleEl = hostDoc.getElementById(STYLE_ID);
  if (styleEl) styleEl.remove();
}

async function initBeautifier() {
  injectHostCss();
  scanAllAiMessages();

  const chatEl = hostDoc.getElementById('chat');
  if (chatEl) {
    bindChatListeners(chatEl);
    observer = new MutationObserver(scheduleScan);
    observer.observe(chatEl, { childList: true, subtree: true });
  }

  window.addEventListener('pagehide', cleanup);
  window.addEventListener('unload', cleanup);

  if (typeof waitGlobalInitialized === 'function') {
    await waitGlobalInitialized('Mvu');
    scheduleScan();

    if (typeof eventOn === 'function') {
      if (typeof Mvu !== 'undefined' && Mvu?.events?.VARIABLE_UPDATE_ENDED) {
        eventOn(Mvu.events.VARIABLE_UPDATE_ENDED, (vars) => onStatUpdated(getVal(vars, 'stat_data')));
      }
      eventOn('ag_stat_synced', (payload) => onStatUpdated(getVal(payload, 'stat_data')));
      eventOn('ag_portraits_updated', onPortraitsUpdated);
      eventOn('ag_style_manual_change', (payload) => {
        if (payload && payload.style) runtimeStyleOverride = payload.style;
        applyChatStyleAttr();
        scheduleScan();
      });
      if (typeof tavern_events !== 'undefined') {
        if (tavern_events.CHAT_CHANGED) eventOn(tavern_events.CHAT_CHANGED, () => { closePop(); setTimeout(scheduleScan, 80); });
        if (tavern_events.MESSAGE_SWIPED) eventOn(tavern_events.MESSAGE_SWIPED, () => setTimeout(scheduleScan, 60));
      }
    }
  }
}

if (typeof $ === 'function' && typeof errorCatched === 'function') {
  $(errorCatched(initBeautifier));
} else if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => { initBeautifier().catch(console.error); });
} else {
  initBeautifier().catch(console.error);
}
