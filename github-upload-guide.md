# GitHub 上传与外网访问 — 操作指南

> 你的项目已经配置完毕，只需要在 GitHub 网站上做 **2 步操作**，
> 然后在终端执行 **1 条命令** 即可。

---

## 你的信息
- GitHub 用户名：qwertyuiopoiuytre
- 仓库名：digital-design-lab
- 外网地址：https://qwertyuiopoiuytre.github.io/digital-design-lab

---

## 第 1 步：在 GitHub 创建仓库

1. 打开浏览器，访问 **https://github.com/new**
2. 填写：
   - **Repository name**：`digital-design-lab`
   - **Description**：`Ctrl键也有烦恼 · 数字化设计实验室`
   - 选择 **Public**（必须选公开，Pages 只对公开仓库免费）
   - ⚠️ **不要勾选** "Add a README file"、"Add .gitignore"、"Choose a license"
3. 点击 **Create repository**

---

## 第 2 步：在终端推送代码

创建仓库后，在终端执行：

```bash
cd /Volumes/LL/Workbuddy/digital-design-lab

git remote add origin https://github.com/qwertyuiopoiuytre/digital-design-lab.git
git push -u origin main
```

> 第一次推送会弹出 macOS 的钥匙串窗口或终端提示，要求输入 GitHub 的用户名和密码。
>
> **⚠️ GitHub 已不支持密码登录**，你需要使用 Personal Access Token（PAT）：
>
> ### 如何创建 PAT：
> 1. 访问 **https://github.com/settings/tokens/new**
> 2. Note：填写 `digital-design-lab`
> 3. Expiration：选 90 days 或自定义
> 4. 权限勾选：**repo**（整个 repo 组勾上即可）
> 5. 点击 **Generate token**
> 6. 复制生成的 token（格式类似 `ghp_xxxxxxxxxxxx`）
> 7. 在终端密码提示处 **粘贴这个 token**（不是你的 GitHub 密码）
>
> token 输入一次后会被 macOS 钥匙串记住，以后不用再输入。

---

## 第 3 步：启用 GitHub Pages

推送完成后：

1. 访问 **https://github.com/qwertyuiopoiuytre/digital-design-lab/settings/pages**
2. **Source** 下拉框选择 **GitHub Actions**（不是 "Deploy from a branch"）
3. 保存

---

## 第 4 步：等待部署 & 访问网站

1. 访问 **https://github.com/qwertyuiopoiuytre/digital-design-lab/actions**
2. 看到 "Deploy to GitHub Pages" 正在运行（黄色圆圈 ○）
3. 等约 2-3 分钟，变成绿色 ✓ 即部署成功
4. 打开 **https://qwertyuiopoiuytre.github.io/digital-design-lab**

> 首次部署后可能需要 1-2 分钟缓存刷新才能访问。

---

## 后续更新流程

以后每次修改代码后只需 3 条命令：

```bash
cd /Volumes/LL/Workbuddy/digital-design-lab
git add -A
git commit -m "你的提交说明"
git push
```

推送后 GitHub Actions 自动部署，约 2 分钟网站更新。

---

## 常见问题

### Q: 掓送时报错 "Authentication failed"
→ 你用了密码而不是 Token。按上方步骤创建 PAT，粘贴到密码框。

### Q: 网站打开是空白页
→ 等几分钟再试。首次部署有缓存延迟。

### Q: 想改仓库名
→ 改名后需要同步修改：
- vite.config.ts 的 base 路径
- main.tsx 的 BrowserRouter basename
- 然后重新推送
