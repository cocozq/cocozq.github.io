# cocozq（GitHub Pages 个人软件发布站）

这是一套可直接部署到 **GitHub Pages** 的静态个人网站，用于发布你的个人软件、展示各平台商店链接与更新日志。

✅ 已支持 **中英文双语**：默认英文界面，可在右上角切换语言（记忆上次选择）。

## 目录结构

```
cocozq-site/
  index.html
  data/apps.json          # 你只需要维护这个数据文件（推荐）
  assets/
    css/style.css
    js/main.js
```

## 部署到 GitHub Pages（推荐最省事）

### 方式 A：仓库根目录直接部署
1. 新建仓库：`cocozq`（或任意名字）
2. 把本项目文件放到仓库根目录（确保有 `index.html`）
3. GitHub → Settings → Pages
4. Build and deployment → Source 选 **Deploy from a branch**
5. Branch 选 `main`，Folder 选 `/ (root)`，保存
6. 等待 1-3 分钟即可访问

### 方式 B：使用 `docs/` 目录部署
1. 把这些文件放到仓库的 `docs/` 目录
2. Settings → Pages → Folder 选 `/docs`

## 如何新增/更新一个软件（核心：编辑 data/apps.json）

`data/apps.json` 的结构：
- `site`: 网站信息（站名/标语/简介）
- `apps[]`: 软件数组
  - `name/short/category/platforms`
  - `latest`: 首页显示用（版本号、日期、要点）
  - `links[]`: 按钮链接（官网、商店、GitHub 等）
  - `changelog[]`: 历史版本（展开查看）

### 双语字段写法
站点与软件文案字段支持两种写法：

1) 单语言（字符串）：
```json
"short": "A simple tool"
```

2) 双语（对象，推荐）：
```json
"short": { "en": "A simple tool", "zh": "一个简单工具" }
```

适用字段（建议做成双语）：
- `site.tagline`, `site.bio`
- `apps[].short`, `apps[].category`
- `apps[].latest.highlights[]`（数组元素也可写 `{en, zh}`）
- `apps[].changelog[].items[]`（数组元素也可写 `{en, zh}`）
- `apps[].links[].label`（按钮文案也可写 `{en, zh}`）

### 新增软件示例
复制一个 `apps[]` 里的对象，改 `id/name/...` 即可。

### 更新版本示例
1. 更新 `latest.version/latest.date/latest.highlights`
2. 在 `changelog` 数组最前面插入一条新版本记录

## 本地预览（可选）
在项目根目录运行一个静态服务器即可，例如：
- VSCode 安装 Live Server 插件
- 或使用任意静态服务器工具
