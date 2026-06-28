# 鱼类品种展示网站

纯静态鱼类品种展示站点，蓝色学术风，卡片网格展示品种，点击弹窗放大详情。

## Project

- **Stack:** 纯静态 HTML5 + CSS3 + Vanilla JS，无框架、无构建工具
- **Entry:** `index.html` — 浏览器直接打开（需本地 HTTP 服务器以支持 fetch JSON，如 VS Code Live Server）
- **Data:** `data/species.json` — 修改此文件增删品种

## Commands

| 用途 | 命令 |
|------|------|
| 本地预览 | VS Code Live Server 右击 `index.html` → Open with Live Server（因 fetch 加载 JSON，需 HTTP 服务） |
| 构建/测试 | 无（纯静态项目，无需 npm install / build） |

## Architecture

```
index.html            ← 页面骨架（导航、Hero、品种网格、筛选栏、关于、页脚、Modal）
css/style.css         ← 全局样式（CSS 变量驱动的蓝色学术配色 + 筛选按钮样式）
js/script.js          ← fetch加载JSON + 卡片渲染 + 分类筛选 + Modal交互 + 导航高亮
data/species.json     ← 品种数据（JSON 格式，含 category 分类字段）
```

- **数据加载**：`loadSpecies()` fetch `data/species.json` → 初始化筛选器和卡片
- **分类筛选**：`getCategories()` 提取唯一分类 → `renderFilters()` 渲染按钮 → `switchCategory()` 切换
- **Modal 弹窗**：`openModal(fish)` 填充大图+详情，ESC/遮罩点击关闭
- **导航高亮**：`getBoundingClientRect()` 检测视口位置，阈值 150px

## Conventions

- **CSS 变量**：所有颜色/阴影/圆角通过 `:root` 变量引用，不写死值
- **配色值**：深蓝 `#003366`、品牌蓝 `#0066CC`、浅蓝 `#E8F4FD`、点缀金 `#C49B2A`
- **容器**：内容最大宽 1200px，`.container` 类居中
- **命名**：BEM 风格 `.block-element`（如 `.card-img-wrap`、`.detail-row`）
- **品种数据**：`data/species.json`，每项含 `id, name, category, origin, desc, image`
- **分类字段**：`category` 值为分类名（如 `"鲫鱼"`、`"鲤鱼"`），新增品种时填写已有分类或新建
- **图片**：替换 `image` 字段即可换图，建议统一 400×300 比例
- **无第三方依赖**：全部原生 DOM API

## Notes

<!-- 后续快速记录可追加至此 -->
