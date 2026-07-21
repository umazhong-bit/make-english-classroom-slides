# Make English Classroom Slides

一个面向初中、高中英语课堂的 Codex Skill，用于把旧 PPT/PPTX 或课程内容翻新为结构清楚、投影可读、可交互的 16:9 HTML 课件。

它不只是给旧课件“换皮”，而是先保留教学目标、知识结构、例句、练习和答案关系，再完成课堂化重构与视觉设计。

## 主要能力

- 翻新旧版 PPT/PPTX 英语课件
- 制作语法、词汇、阅读、听说、写作和复习课件
- 保留规则、例句、对比关系、题目、答案与教师讲解逻辑
- 支持答案逐步揭示、选择题、分类、匹配、排序等教学互动
- 输出固定 1920×1080、自动缩放的单文件 HTML
- 提供键盘、触屏和可搜索缩略图目录导航
- 使用自动验证器检查缩放、溢出、键盘冲突、题目交互和浏览器错误

## 视觉风格

### Campus Class Notes

适合语法复习、词汇体系、考试复习和信息密度较高的教师讲授课。

- 校园课堂笔记与编辑板风格
- 暖白教学板、深蓝描边、黄色投影
- 规则、例句和理由保持清晰层级
- 使用固定且经过验证的 HTML 运行时模板

### Campus Magazine

适合校园主题阅读、口语、写作、项目活动和语言探索课。

- 校园杂志与编辑设计风格
- 更适合情境、人物、采访和项目展示
- 强调视觉叙事与低密度语言发现

## 安装

将仓库克隆到 Codex Skills 目录：

```bash
git clone https://github.com/umazhong-bit/make-english-classroom-slides.git \
  ~/.codex/skills/make-english-classroom-slides
```

重新打开 Codex 后即可使用。

## 使用示例

在 Codex 中调用：

```text
使用 $make-english-classroom-slides 翻新这份初中英语语法 PPT。
```

也可以直接描述任务：

```text
把这份一般现在时课件翻新成适合初二课堂使用的互动 HTML 幻灯片。
```

对于未指定风格的任务，Skill 会先制作三张代表性预览，再构建完整课件。

## 工作流程

1. 抽取源课件的文字、图片、表格、备注、题目和答案。
2. 建立章节、规则、例句、练习和语义关系清单。
3. 选择 Campus Class Notes 或 Campus Magazine。
4. 确定每张输出页面的教学作用。
5. 从固定模板生成 1920×1080 HTML 课件。
6. 检查每张页面和每种交互状态。
7. 运行自动验证器；存在任何失败时不得交付。

## Campus Class Notes 固定模板

模板位于：

```text
assets/campus-class-notes/template.html
```

使用时只替换 `DECK_DATA_START` 与 `DECK_DATA_END` 之间的课程 JSON。缩放、导航、目录、键盘隔离和练习交互运行时不应被重新实现。

固定模板避免了以下常见问题：

- `scale(calc(...))` 无效导致课件被裁切
- 只根据窗口宽度缩放，忽略窗口高度
- 搜索框输入空格时触发翻页
- 每次翻页重新生成全部页面
- 依赖元素 ID 自动成为 JavaScript 全局变量

## 自动验证

验证器位于：

```text
scripts/validate_deck.mjs
```

运行方式：

```bash
CODEX_NODE_MODULES="/path/to/node_modules" \
  node scripts/validate_deck.mjs /absolute/path/to/deck.html
```

验证内容包括：

- 1280×720、非 16:9、1920×1080 和大屏视口下的缩放与居中
- 是否始终只有一张活动页面
- 页面、卡片和文字是否溢出
- 是否存在外部网络资源
- 搜索框的空格和方向键是否与翻页隔离
- 每道题的答案是否存在于选项中
- 答案和解析的两步揭示是否正常
- 浏览器控制台是否出现错误

成功结果示例：

```text
PASS: stage fits and centers at four viewport sizes
PASS: all slides pass overflow checks
PASS: overview search isolates Space and Arrow keys
PASS: no console or page errors
SUMMARY: 10 passed, 0 failed
```

## 仓库结构

```text
make-english-classroom-slides/
├── SKILL.md
├── agents/
│   └── openai.yaml
├── assets/
│   ├── campus-class-notes/
│   │   └── template.html
│   └── campus-magazine/
├── references/
│   ├── classroom-production-rules.md
│   ├── campus-class-notes.md
│   ├── campus-class-notes-runtime.md
│   └── campus-magazine.md
└── scripts/
    └── validate_deck.mjs
```

## 质量原则

- 课堂后排必须能够读清主要内容。
- 一张页面只承担一个主要教学动作。
- 规则、例句和理由不能互相替代。
- 内容过密时拆页，不通过缩小字号解决。
- 动画与互动必须服务于学生正在观察的语言关系。
- 源课件中的知识点、例句、答案和顺序关系必须可追溯。
- 自动验证出现任何 `FAIL` 时不得宣布完成。

## 许可证

本仓库目前未附加开源许可证。在许可证明确之前，默认保留所有权利。
