# Zhang's Website

Zhang 的个人网站，使用 Astro 构建。项目结构与视觉风格参考 [ShellWen/shellwens-things](https://github.com/ShellWen/shellwens-things)，并保留其 GPL-3.0 许可证；原模板目录未作修改。

## 本地开发

```sh
bun install
bun run dev
```

构建静态网站：

```sh
bun run build
```

## 自动部署到服务器

合并到 `main` 后，独立的 `.github/workflows/deploy.yml` 会先运行测试与构建；仅当它们全部通过时，才会通过 SSH/rsync 上传 `dist/`。构建失败会跳过部署，部署失败会使整个 Actions 运行失败。原有 `.github/workflows/ci.yml` 保持独立，仅负责代码检查。

在仓库的 **Settings → Secrets and variables → Actions** 添加以下 Repository secrets：

- `SSH_HOST`：服务器 IP 或主机名
- `SSH_PORT`：SSH 端口（通常为 `22`）
- `SSH_USER`：有权写入网站目录的 SSH 用户
- `SSH_PRIVATE_KEY`：该用户对应的私钥；公钥需先加入服务器的 `authorized_keys`
- `SSH_KNOWN_HOSTS`：已核验指纹的服务器 SSH 主机公钥行
- `DEPLOY_PATH`：宝塔网站根目录，例如 `/www/wwwroot/wuqunan.cn`

服务器目录需已存在且允许该用户写入。要接收失败运行的 GitHub 站内通知，请在 GitHub **Settings → Notifications → Actions** 开启失败工作流通知，并确保已关注此仓库。

## AI 生成声明

本项目在开发过程中使用 AI 辅助生成代码与页面文案，并经过人工检查和调整。本人不懂开发，能力有限。因此如有冒犯或任何建议欢迎提交issues或通过公开联系方式直接与我联系。

个人介绍可编辑 `src/content/page/about.md`，首页内容位于 `src/components/home/HomeIntro.astro`。
