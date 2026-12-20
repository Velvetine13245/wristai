# WRISTAI 官网（GitHub Pages 托管）

## 已上线地址

| 线路 | 地址 | 说明 |
|---|---|---|
| GitHub Pages 主站 | https://velvetine13245.github.io/wristai/ | 开源社区托管（海外/全局） |
| 国内镜像站 | https://workbuddy.link/p/3MKMwRoi9LElg1cJAZSIjB | WorkBuddy 托管，国内 CDN 加速 |
| 国内镜像 APK 直链 | https://workbuddy-space-static.codebuddy.work/page/3MKMwRoi9LElg1cJAZSIjB/8t4nSQrQgPjA/wristai.apk | 直接下载安装包 |
| GitHub 仓库 | https://github.com/Velvetine13245/wristai | 源码与站点文件 |

> 国内访问 GitHub 不稳定时，用镜像站或镜像直链下载即可，安装包与主站完全一致（MD5 `5c4ead9054063c674fdf6c5b5488d378`）。

---

本目录就是可直接部署到 **GitHub Pages** 的静态站点。包含：
- `index.html`：下载站首页（下载 APK、功能介绍、安装步骤、QQ群等）
- `wristai.apk`：WRISTAI v3.3 安装包
- `app.html` / `agreement.html`：App 网页版与用户协议页
- `icon-192.png` / `icon-512.png` / `manifest.webmanifest` / `sw.js`：PWA 资源
- `.nojekyll`：告诉 GitHub Pages 不要用 Jekyll 处理，原样发布

> 全部链接都是相对路径（`./wristai.apk`、`./app.html` 等），放到任意子目录也能正常访问。

---

## 方法 A：网页上传（最简单，不需要命令行）

1. 登录 GitHub，右上角 **+ → New repository**，仓库名建议填 `wristai-site`（或你的用户名 + `.github.io`），选择 **Public（公开）**，点 **Create repository**。
2. 在新建的仓库页点 **uploading an existing file**（上传已有文件），把本目录里 **所有文件（含 `.nojekyll`）** 一起拖进去（包括 `wristai.apk`）。
3. 底部填提交说明（如 `deploy WRISTAI site`），点 **Commit changes**。
4. 进入仓库 **Settings → Pages**：
   - **Source** 选 **Deploy from a branch**
   - **Branch** 选 `main`（若默认分支叫 `master` 就选 `master`），目录选 **/ (root)**
   - 点 **Save**
5. 等 1~3 分钟，刷新 Settings → Pages，页面顶部会出现绿色地址。访问：
   - 仓库名叫 `wristai-site`：`https://<你的GitHub用户名>.github.io/wristai-site/`
   - 仓库名叫 `<用户名>.github.io`：`https://<用户名>.github.io/`
   
   打开后点「下载 WRISTAI APK」即可下载安装。

---

## 方法 B：命令行 + gh CLI（一步创建仓库并推送）

前提：本机已安装 git 与 GitHub CLI（`gh`），并已登录（`gh auth login`）。

```bash
cd github-pages

# 1) 初始化仓库并提交
git init -b main
git add .
git commit -m "Deploy WRISTAI site"

# 2) 创建公开仓库并推送（把 wristai-site 换成你想要的名字）
gh repo create wristai-site --public --source=. --remote=origin --push

# 3) 开启 GitHub Pages（main 分支根目录）
gh api -X POST "repos/$(gh api user -q .login)/wristai-site/pages" \
  -f "source[branch]=main" -f "source[path]=/"

# 4) 查看部署结果
gh api "repos/$(gh api user -q .login)/wristai-site/pages" -q .html_url
```

不想用 `gh api` 开启 Pages，也可以在步骤 2 后到网页 Settings → Pages 手动选择 `main` + `/ (root)`。

也可以直接使用 Apache-2.0 开源协议公开项目，方便别人 Star / 提 Issue。

---

## 方法 C：git 推送已有 GitHub 仓库

如果你已经有仓库（例如 `Velvetine13245/WristAI`）：

```bash
cd github-pages
git init -b main
git add .
git commit -m "Deploy WRISTAI site"
git remote add origin https://github.com/<用户名>/<仓库名>.git
git push -u origin main
```

然后到仓库 **Settings → Pages** 选择 `main` 分支的 `/ (root)` 保存即可。

---

## 常见问题

- **`wristai.apk` 下载不了？** 免费 GitHub 仓库必须 Public；文件大小上限 100MB（APK 约 3MB，没问题）。文件名小型必须完全一致（大小写一致）。
- **链接里出现 `wristai-site` 前缀？** 仓库名不是 `<用户名>.github.io` 时，网址就是 `https://<用户名>.github.io/<仓库名>/`；想直接用 `https://<用户名>.github.io/`，仓库名必须正好是 `<用户名>.github.io`。
- **国内访问 `github.io` 较慢或不稳定？** 这是 GitHub Pages 的网络问题。可以把 GitHub 作为开源与备用下载地址，同时在主下载站（workbuddy.link）保留一份，或绑定自己的域名 + CDN。
- **更新版本时怎么做？** 把新的 `wristai.apk`、`index.html` 等覆盖上传后提交即可，GitHub Pages 会自动重新部署（通常 1~3 分钟生效）。
- **想换自定义域名？** 在仓库 Settings → Pages → Custom domain 填域名，并在域名 DNS 添加 CNAME 记录指向 `<用户名>.github.io`。

---

## 开源建议

建议在仓库中添加 `LICENSE`（如 MIT / Apache-2.0），并在 README 说明项目为 WRISTAI 开源官网与客户端，由 **@Velvetine** 开发。
