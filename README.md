# 囚徒健身 · 六艺十式

一个只做一件事的静态前端：把《囚徒健身》的六艺十式拆成可查的动作卡。选六艺、选第几式，跟着文字说明练。

没有账号、数据库、localStorage，也没有打卡、统计或训练记录。

## 运行

需要 Node.js 20.19+ 或 22.12+，以及 pnpm。

```bash
pnpm install
pnpm dev
```

想在手机上跟练，可以用 `pnpm dev --host`，再让同一 Wi-Fi 下的手机打开终端显示的 Network URL。

构建与检查：

```bash
pnpm check        # oxlint + 内容结构校验
pnpm check:content
pnpm build
pnpm preview
```

## 怎么用

- 顶部六个标签：俯卧撑、深蹲、引体向上、举腿、桥、倒立撑。
- 桌面左侧 / 手机顶部十条阶梯：选第几式。手机上的阶梯由矮到高，对应由易到难。
- 每张动作卡：第几式、中文名、英文名、主练部位、一句话概要、准备、动作步骤、要点、三级训练目标；标“每侧”的动作会在训练目标前注明。
- 卡片底部“上一式 / 下一式”切换；键盘 ← / → 也可以切换。
- 当前选择写进地址栏 hash（例如 `#/squat/6`），刷新或收藏能回到原处；没有其他存储。
- 每艺十式、共 60 条，全部可以直接选，不做解锁。

## 内容来源

- 动作名称、等级与训练目标参考保罗·威德《囚徒健身》的“六艺十式”；动作说明由整理者改写压缩，不是原书原文。非官方。
- 训练目标按书中的初级 / 中级 / 升级（最终式为精英）标准整理；不同印次或表格中个别数字可能略有出入，以你手头的书为准。
- 练习有风险，量力而行。

## 改内容

- 六艺数据在 `src/data/`：`pushup.js`、`squat.js`、`pullup.js`、`legRaise.js`、`bridge.js`、`handstandPushup.js`。每个文件 10 个 level；`index.js` 负责汇总。
- 界面在 `src/App.jsx`、`src/components/`；样式在 `src/index.css` 和 `src/App.css`。
- 改完内容后跑 `pnpm check:content`，会检查六艺各十式、字段、`perSide` 标记和训练目标格式。
- 字体：Big Shoulders Stencil Display（SIL Open Font License，通过 Fontsource 引入）。

## 目录

```text
src/
  App.jsx
  components/
    LevelRail.jsx     # 桌面左侧十式
    LevelStairs.jsx   # 手机顶部阶梯
    LevelPlate.jsx    # 动作说明卡
  data/               # 六艺十式内容
  index.css
  App.css
scripts/
  check-content.mjs
```
