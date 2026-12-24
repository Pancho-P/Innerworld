# Innerworld · V3.3 Official Hot-Update & Asset Repository

> **Copyright & Anti-Ripping Notice**
> **Copyright (c) 2026 777 (QiQiQi). All Rights Reserved.**
> **Author / Rights Holder:** **777 (QiQiQi)**（柒柒柒）
>
> Unauthorized card ripping, unpacking, decompilation, reverse engineering, scraping, asset/prompt extraction, repackaging, redistribution, resale, or AI model training using Innerworld is strictly prohibited without prior written permission from the author, 777 (QiQiQi).
> See [LICENSE](./LICENSE) and [COPYRIGHT.md](./COPYRIGHT.md) for full terms.

本仓库用于为 SillyTavern 角色卡 **Innerworld** 托管体积较大的音频资产与可热更新前端脚本/配置清单，避免将 11.38 MB 音频直接 Base64 塞进 PNG 角色卡导致卡包膨胀。

- **当前正式版本**：`v3.4.1`
- **作者 / 版权归属**：`777 (QiQiQi)`（柒柒柒）
- **授权协议**：Proprietary — **All Rights Reserved**（严禁拆卡、盗用、提取、二改外传与商用）
- **jsDelivr CDN 根地址**：`https://testingcf.jsdelivr.net/gh/Pancho-P/Innerworld@v3.4.1`
- **GitHub Pages 固定热更新入口（开启 Pages 后生效）**：`https://pancho-p.github.io/Innerworld/loader.js`

---

## 目录结构

| 目录 / 文件 | 用途 | 大小 / 数量 |
| :--- | :--- | :--- |
| `LICENSE` / `COPYRIGHT.md` | 英文版权归属与严格防拆卡声明（All Rights Reserved） | 2 份声明 |
| `assets/v3_audio/*.mp3` | 四大文明动态 BGM（7 首）+ 环境音（4 首）+ 星骰/破甲音效（6 首） | 17 首，共 11.38 MB（单曲 ≤ 1.47 MB） |
| `assets/portraits_v33/*.webp` | 27 角色 × 4 态（常态/动情/衣损/臣服）高清立绘 | 108 张，共 73.13 MB（单图 ≤ 850 KB） |
| `data/v3_audio_manifest.json` | 17 首音轨的 jsDelivr CDN 清单（支持卡内「☁️ 云端热更新音轨」零重打包刷新） | 17 条 |
| `data/v3_image_host_urls.json` | 34 张大图（6 舞台 + 28 秘境横幅）图床直链清单（支持卡内「☁️ 云端热更新图床」） | 34 条 |
| `data/character_portraits.json` | 27 角色 V3.3 RUBY 气质姿势定制立绘提示词与预设底档 | 27 角色 |
| `data/v3_embedded_relics.json` | 8 张 160×160 轻量化 WebP 圣物图标备份 | 8 枚 |
| `scripts/02..06_*.js` | MVU Zod 结构、神权双轨引擎、卷轴美化、星晷鉴录仪、编年史/玉简/音律引擎 | 5 套核心脚本 |
| `ui/*.html` | 开场页、桌面/手机双端状态栏、2.5D 神威破阵战棋界面源码 | 4 套界面 |
| `release.js` / `loader.js` / `loaders/` | 版本指针、版权水印与 Poaries β3-8 固定热更新入口 | 1 指针 + 6 入口 |
| `docs/*.md` | 《27角色气质姿势专属立绘生图提示词全案_V3.3》与《玩法D动态音轨提示词档案》 | 2 份全案 |

---

## 开启 GitHub Pages（推荐一次配置，后续 1 分钟内全员热更）

1. 打开本仓库 GitHub 页面 → **Settings** → 左侧 **Pages**；
2. **Source** 选 `Deploy from a branch`，**Branch** 选 `main`，目录选 `/ (root)`，点 **Save**；
3. 等待 1~2 分钟后，固定入口即永久生效：
   - 单入口全模块：`https://pancho-p.github.io/Innerworld/loader.js`
   - 分模块壳入口（配合 `build_card_v3.py --hot-loader --loader-base=https://pancho-p.github.io/Innerworld`）：`https://pancho-p.github.io/Innerworld/loaders/05_divine_eye_codex.js`

---

## 未来发新版（如 `v3.3.2`）的 3 步热更新流

```powershell
# 1. 在本地工作区改好代码或替换音频/图床链接后，同步并刷新版本指针：
python -X utf8 <WORKSPACE>/src_v2/sync_to_innerworld_repo.py --tag v3.3.2
python -X utf8 <WORKSPACE>/src_v2/build_card_v3.py --dry-run --sync-sources
python -X utf8 <WORKSPACE>/src_v2/sync_to_innerworld_repo.py --tag v3.3.2

# 2. 进入仓库目录提交并打不可变新 Tag：
cd <WORKSPACE>/Innerworld
git add .
git commit -m "release(v3.3.2): update Innerworld scripts and media manifest"
git tag -a v3.3.2 -m "Innerworld release v3.3.2"
git push origin main --tags
```

- **秒级回退**：若新版发现异常，把 `release.js` 里的 `INNERWORLD_TAG` 改回旧 Tag（如 `'v3.4.1'`）并推到 `main` 即可立刻回滚。

---

## Anti-Ripping & Copyright Statement (English)

```text
Innerworld — Proprietary All Rights Reserved License & Anti-Extraction Notice
Copyright (c) 2026 777 (QiQiQi). All Rights Reserved.

Author / Rights Holder: 777 (QiQiQi)
Project: Innerworld
Official Repository: https://github.com/Pancho-P/Innerworld

1. OWNERSHIP & RESERVATION OF RIGHTS
All source code, scripts, HTML/CSS templates, worldbuilding data, character
designs, portrait and audio generation prompts, manifests, audio tracks, and
associated assets contained in this repository ("the Work") are the exclusive
intellectual property of the author, 777 (QiQiQi). No license, ownership, or
distribution right is granted except the limited, revocable, non-exclusive
permission to load and play the Work directly inside SillyTavern as intended
by the author.

2. STRICT ANTI-RIPPING & ANTI-EXTRACTION NOTICE
Unauthorized card ripping, unpacking, decompilation, reverse engineering,
scraping, mirroring, asset extraction, prompt/code harvesting, re-packaging,
or re-uploading of this Work — in whole or in part — is strictly prohibited
without prior written permission from the author, 777 (QiQiQi).

3. NO REDISTRIBUTION, COMMERCIAL USE, OR DERIVATIVE RELEASE
You may NOT:
  - Redistribute, re-host, sell, monetize, paywall, or bundle any portion of
    the Work into other character cards, plugins, applications, or public packs;
  - Remove, obscure, alter, or falsify any copyright header, author credit
    ("777" / "QiQiQi"), or attribution metadata in this Work;
  - Use the Work's code, text, prompts, images, or audio assets to train,
    fine-tune, or distill AI models without explicit written authorization.

4. AUTHORIZED PERSONAL USE ONLY
End users may import and enjoy the Work personally via the official release
channels and may store personal local portraits/settings solely for private
offline play. Personal play does not grant permission to redistribute any
extracted, modified, or derived card files.

5. ENFORCEMENT
Any unauthorized extraction, repackaging, or redistribution constitutes a
violation of copyright. The author reserves all rights to pursue takedown
notices (including DMCA and platform abuse reports) and legal remedies.

Official Author / Rights Holder: 777 (QiQiQi)
```
