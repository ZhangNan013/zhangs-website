# Zhang's Website

Zhang 的个人网站源代码，使用 Astro 构建。

项目结构与视觉风格参考 [ShellWen/shellwens-things](https://github.com/ShellWen/shellwens-things)，并保留其 GPL-3.0 许可证。

## 自动同步 Wiki

Wiki 页面源文件保存在 `docs/wiki/`。合并到 `main` 后，`.github/workflows/sync-wiki.yml` 会将该目录同步到 GitHub Wiki；该目录是 Wiki 页面的唯一来源，删除其中的 Markdown 页面也会从 Wiki 删除对应页面。

在仓库 **Settings → Secrets and variables → Actions** 添加名为 `WIKI_TOKEN` 的 Repository secret。其令牌必须有权限向本仓库的 Wiki 推送更改。不要将令牌写入仓库文件。也可以在 Actions 页面手动运行 **Sync Wiki** 工作流。

## AI 生成声明

本项目在开发过程中使用 AI 辅助生成代码与页面文案，并经过人工检查和调整。

本人不懂开发，能力有限。因此如有冒犯或任何建议欢迎提交issues或通过公开联系方式直接与我联系。

个人介绍可编辑 `src/content/page/about.md`，首页内容位于 `src/components/home/HomeIntro.astro`。
