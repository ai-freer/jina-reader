#!/usr/bin/env node
/**
 * Jina.ai Reader — 网页内容抓取工具
 * 用法：在 URL 前加 https://r.jina.ai/ 前缀
 */

const https = require("https");
const http = require("http");

function fetch(url) {
  return new Promise((resolve, reject) => {
    const jinaUrl = "https://r.jina.ai/" + url;
    const mod = jinaUrl.startsWith("https://") ? https : http;

    const options = {
      headers: {
        "Accept": "text/plain, text/markdown",
        "X-Return-Format": "markdown",
        "User-Agent": "Mozilla/5.0 (compatible; OpenClaw/1.0)",
      },
    };

    const req = mod.get(jinaUrl, options, (res) => {
      // 处理重定向
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return fetch(res.headers.location).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`HTTP ${res.statusCode}: ${jinaUrl}`));
      }

      let data = "";
      res.setEncoding("utf8");
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => resolve(data));
    });

    req.on("error", reject);
    req.setTimeout(30000, () => {
      req.destroy();
      reject(new Error("请求超时（30s）"));
    });
  });
}

const commands = {
  async fetch({ url }) {
    if (!url) throw new Error("缺少参数: url");
    // 确保 URL 有协议前缀
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      url = "https://" + url;
    }
    const content = await fetch(url);
    // 截断过长内容（避免超出上下文）
    const maxLen = 50000;
    if (content.length > maxLen) {
      return content.slice(0, maxLen) + `\n\n...[内容已截断，原始长度 ${content.length} 字符]`;
    }
    return content;
  },
};

async function main() {
  const [, , cmd, rawParams] = process.argv;
  const params = rawParams ? JSON.parse(rawParams) : {};

  if (!commands[cmd]) {
    console.error(`未知命令: ${cmd}`);
    console.error(`可用命令: ${Object.keys(commands).join(", ")}`);
    process.exit(1);
  }

  try {
    const result = await commands[cmd](params);
    console.log(result);
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
}

main();
