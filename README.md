# Haoyu Bian — Academic Homepage

中英文个人学术主页，使用原生 HTML、CSS 和 JavaScript，无需安装依赖。

## 本地预览
解压 ZIP 后，双击 `index.html`。点击“中文”进入中文版。
如果浏览器限制本地脚本，可在目录内运行 `python -m http.server 8000`，再访问 http://localhost:8000。

## GitHub Pages 部署
1. 登录 GitHub，访问 https://github.com/new 。
2. 新建公开仓库，命名为 `242666.github.io`（必须是实际用户名）。
3. 在仓库中选择 uploading an existing file，或 Add file → Upload files。
4. 上传解压后目录**内部的全部文件与 assets 文件夹**，不要上传 ZIP 或外层目录。确保 index.html 在仓库根目录。
5. Commit changes。
6. Settings → Pages → Build and deployment → Source: Deploy from a branch → main → /(root) → Save。
7. 在 Pages 页面查看网站地址及部署状态。个人站地址为 https://242666.github.io/。
   .nojekyll 是可选文件；如果网页上传时没有显示它，可在 GitHub 根目录创建空的 .nojekyll 文件。

官方说明：https://docs.github.com/en/pages/quickstart

## 修改内容
编辑根目录 `site-data.js`，其中英文与中文内容集中管理。
- affiliationEN/CN：学校或机构
- positionEN/CN：当前身份
- email：公开邮箱
- github：完整 GitHub URL
- orcid：完整 ORCID URL（可选）
- cv：简历 URL 或 files/CV.pdf（提供实际 PDF 后再填写）
- education / experience / awards / services：数组，留空的栏目会自动隐藏。
  条目示例：`{"en":"Your degree","cn":"你的学位","date":"2022–2026","detailEN":"University","detailCN":"学校"}`。
- publications：论文标题、作者、年份、会议期刊、论文链接、代码链接、项目链接。featured 控制同年份内的排序。
- news：date / en / cn / url。
- portrait：头像相对路径。默认头像是本次对话生成的版本（若不可用则采用 HB 占位图）。

保存后重新上传文件并提交，网站将随仓库更新。

## 发布前核对
- 当前未确认的学校、身份、邮箱、教育经历、奖项未填入。
- Google Scholar 页面无法直接读取，论文来自 arXiv 上 Haoyu Bian 署名的公开记录，需确认本人归属、完整性、作者贡献和正式发表状态。
- SD-PSFNet 的 AAAI 2026 状态来自 arXiv 的作者备注，尚未独立核对会议出版记录。
- 研究方向和个人介绍是根据公开论文拟写的初稿。
- 请确认是否愿意将 AI 生成头像用于公开主页；也可替换为真实照片。
- 参考布局：https://variablemental.github.io/richzhou/about-cn/ 。本项目独立实现，并非原站模板的复制。
