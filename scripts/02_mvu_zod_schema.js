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

import { registerMvuSchema } from 'https://testingcf.jsdelivr.net/gh/StageDog/tavern_resource/dist/util/mvu_zod.js';

const clampInt = (min, max) => (val) => {
  const num = Number(val);
  if (Number.isNaN(num)) return min;
  return Math.max(min, Math.min(max, Math.round(num)));
};

const nonNegInt = (val) => {
  const num = Number(val);
  if (Number.isNaN(num) || num < 0) return 0;
  return Math.round(num);
};

// 闭集字段采用 z.string().prefault(...) 避免因模型偶发微调词句导致整条 Zod 更新被静默丢弃；由 03_divine_engine.js 负责枚举归一与不可逆守卫
// 衣着支持四段式「外装：…｜内衬：…｜配饰：…｜状态：…」，同时完全兼容 V1.0 单句旧存档
export const NpcStateSchema = z.object({
  在场状态: z.string().prefault('在场'),
  当前位置: z.string().prefault('帝都·神陨大皇宫'),
  身份位阶: z.string().prefault('帝国臣民'),
  衣着: z.string().prefault('外装：常规服饰｜内衬：贴身衬衣｜配饰：无｜状态：衣冠整齐'),
  信仰值: z.coerce.number().transform(clampInt(0, 500)).prefault(50),
  堕落值: z.coerce.number().transform(clampInt(0, 100)).prefault(0),
  堕落阶段: z.string().prefault('迷茫之种'),
  情欲值: z.coerce.number().transform(clampInt(0, 100)).prefault(0),
  顺从度: z.coerce.number().transform(clampInt(0, 100)).prefault(20),
  是否彻底臣服: z.string().prefault('否'),
  感化手段: z.string().prefault('神威感召'),
  神恩烙印: z.string().prefault('无印记'),
  当前状态: z.string().prefault('正常戒备'),
  心里话: z.string().prefault('...'),
  后台动态: z.string().prefault('暂无后台行动'),
}).prefault({});

export const RelicItemSchema = z.object({
  数量: z.coerce.number().prefault(1),
  描述: z.string().prefault('蕴含神权之力的器物'),
}).prefault({});

export const FrontTrackSchema = (defaultStageName) =>
  z.object({
    当前阶段: z.coerce.number().transform(clampInt(1, 3)).prefault(1),
    阶段名称: z.string().prefault(defaultStageName),
  }).prefault({});

export const Schema = z.object({
  开局: z.object({
    路线名称: z.string().prefault('皇廷朝议线'),
    界面风格: z.string().prefault('皇廷金卷'),
  }).prefault({}),

  世界: z.object({
    当前纪元日期: z.string().prefault('帝国纪元427年·盛夏·初七'),
    当前时段: z.string().prefault('正午'),
    当前区域: z.string().prefault('帝都·神陨大皇宫'),
    具体位置: z.string().prefault('第七重内核阁'),
    环境氛围: z.string().prefault('黄铜齿轮轰鸣·神威笼罩'),
    核心神谕目标: z.string().prefault('执掌帝国神权，开拓泛大陆信仰版图'),
    势力局势: z.object({
      神授妄星帝国: z.string().prefault('绝对主导 · 蒸汽魔导与神权鼎盛'),
      大瑶圣朝: z.string().prefault('敌对 · 万云关严密军事对峙'),
      魔物娘联邦: z.string().prefault('友好半臣服 · 亲善使团驻留'),
      海洋商贸联盟: z.string().prefault('中立逐利 · 双向情报与物资贸易'),
      最新情报: z.string().prefault('泛大陆四方暗流涌动，静待最高神明降下神谕。'),
    }).prefault({}),
  }).prefault({}),

  四方战线: z.object({
    当前焦点战线: z.string().prefault('帝国内政暗雷'),
    帝国内政: FrontTrackSchema('第一幕·教工争端与灰烬暗影'),
    东州破阵: FrontTrackSchema('第一幕·万云剑封与感化暗棋'),
    南境噬神: FrontTrackSchema('第一幕·绯月请柬与逆汲杀阵'),
    西海断航: FrontTrackSchema('第一幕·黑潮暗拍与金融对赌'),
    已达成里程碑: z
      .array(z.string())
      .prefault([])
      .transform((arr) => Array.from(new Set((Array.isArray(arr) ? arr : []).map((s) => String(s || '').trim()).filter(Boolean)))),
  }).prefault({}),

  问心幻梦: z.object({
    激活中: z.string().prefault('否'),
    入梦女主: z.string().prefault('无'),
    当前幕次: z.coerce.number().transform(clampInt(0, 4)).prefault(0),
    幻梦设定简述: z.string().prefault('未开启凡尘问心试炼'),
  }).prefault({}),

  主角: z.object({
    基本信息: z.object({
      尊号: z.string().prefault('帝国最高神'),
      化身形态: z.string().prefault('至高神躯真身'),
      衣着: z.string().prefault('至高神冠、神陨圣袍、手执神权法杖'),
      权柄技能: z.string().prefault('常识篡改, 神威降临, 圣眷烙印, 信仰汲取, 分身投射'),
    }).prefault({}),
    状态: z.object({
      神力值: z.coerce.number().transform(clampInt(0, 100)).prefault(100),
      神权负荷: z.coerce.number().transform(clampInt(0, 100)).prefault(0),
      身体状态: z.string().prefault('神躯完满·精力充沛'),
      帝国金币: z.coerce.number().transform(nonNegInt).prefault(500000),
      神力结晶: z.coerce.number().transform(nonNegInt).prefault(1000),
    }).prefault({}),
    圣物栏: z
      .record(z.string().describe('圣物或道具名'), RelicItemSchema)
      .prefault({})
      .transform((data) => _.pickBy(data, (v) => v && Number(v.数量) > 0)),
  }).prefault({}),

  NPC状态: z.record(z.string().describe('角色名'), NpcStateSchema).prefault({}),
});

$(() => {
  registerMvuSchema(Schema);
});
