---
name: jina-reader
description: |
  使用 Jina.ai Reader 抓取任意网页内容，返回干净的 Markdown 格式。
  当用户要求读取、打开、查看某个网址/链接的内容时使用。
  支持：需要 JavaScript 渲染的页面、推特/X 推文、付费墙文章、多页内容。
  优先使用此工具而非内置 web 工具，尤其是对于 Twitter/X、需要登录或需要 JS 的页面。
---

# Jina.ai Reader

无需 API key，在任意 URL 前加 `https://r.jina.ai/` 前缀即可获取干净的 Markdown 内容。

## 工具调用

```bash
node skills/jina-reader/jina-reader.js fetch '{"url":"https://example.com/article"}'
```

## 特性

- 支持 JavaScript 渲染的页面
- 可抓取 Twitter/X 推文
- 可绕过部分付费墙
- 返回结构化 Markdown（含标题、作者、发布时间等 meta 信息）
- 免费，无需 API key
