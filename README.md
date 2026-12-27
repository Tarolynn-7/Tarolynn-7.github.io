# 王雨彤 · 作品集 Portfolio

一个纯静态的个人作品集网站（中英双语切换 · 暗色科技风），作为 vibe coding 作品用于求职。

- **内容**：教育、实习、研究项目、校园经历、技能、联系方式
- **技术**：原生 HTML + CSS + JavaScript，零依赖、零构建步骤
- **特性**：中/EN 一键切换、打字轮换标语、滚动进入动画、响应式布局、可下载中英文简历 PDF

## 本地预览

直接双击 `index.html` 即可在浏览器打开；或启动一个本地服务器：

```bash
cd portfolio
python -m http.server 8000
# 浏览器访问 http://localhost:8000
```

## 目录结构

```
portfolio/
├── index.html        # 页面结构 + 默认中文内容
├── css/style.css     # 样式（暗色科技主题）
├── js/main.js        # 双语词典、语言切换、动画
└── assets/           # 简历 PDF 附件
```

## 部署到 GitHub Pages（免费）

1. 注册 / 登录 [GitHub](https://github.com)。
2. 新建仓库，命名为 `<你的用户名>.github.io`（例如 `wangyutong.github.io`）。
3. 把本目录推送到该仓库：

   ```bash
   cd portfolio
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<你的用户名>/<你的用户名>.github.io.git
   git push -u origin main
   ```

4. 打开仓库 **Settings → Pages**，确认 Source 为 `main` 分支根目录，稍等片刻即可访问 `https://<你的用户名>.github.io`。

> 提示：首次 `git push` 需要 GitHub 的登录凭证（Personal Access Token 或 SSH Key）。

## 修改内容

- **改文案 / 双语内容**：编辑 `js/main.js` 中的 `I18N` 词典（`zh` / `en` 两个对象）。
- **改样式 / 配色**：编辑 `css/style.css` 顶部的 CSS 变量。
- **换简历附件**：替换 `assets/` 下的 PDF 文件。
