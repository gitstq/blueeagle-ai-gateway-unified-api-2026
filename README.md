<div align="center">

# 🦅 蓝鹰AI网关 | BlueEagle AI Gateway

**全球顶尖大模型统一API网关 · 一站式接入所有主流AI模型**

[![Price Ratio](https://img.shields.io/badge/充值比例-1:1-success?style=for-the-badge)](https://ahg.codes)
[![Cost Rate](https://img.shields.io/badge/消耗倍率-0.09x-ff6b6b?style=for-the-badge)](https://ahg.codes)
[![Official Pool](https://img.shields.io/badge/原生官方号池-100%25-blue?style=for-the-badge)](https://ahg.codes)
[![OpenAI Compatible](https://img.shields.io/badge/OpenAI-兼容-412991?style=for-the-badge&logo=openai)](https://ahg.codes)

[🌐 官方网站](https://ahg.codes) · [💰 立即充值](https://ahg.codes) · [🚀 免费测试](https://ahg.codes)

</div>

---

## 📝 简介 | Introduction

**蓝鹰AI网关（BlueEagle AI Gateway）** 是一款面向开发者和企业的高性能AI大模型统一接入平台。我们提供 **100%原生官方号池**，无掺假、无共享、无二次中转，让您以 **官方定价9%的成本** 享受同等质量的AI服务。

通过蓝鹰AI网关，您只需修改一行 `base_url`，即可零代码迁移，无缝接入全球顶尖大模型。

---

## ✨ 核心优势 | Core Advantages

| 优势 | 说明 |
|------|------|
| 💰 **极致性价比** | 消耗倍率仅 **0.09x**，为官方定价的 **9%** |
| 💵 **1:1充值比例** | 充1元人民币 = 1美元官方额度，无隐藏费用 |
| 🔒 **原生官方号池** | 100%官方API，无掺假、无共享账号、无二次中转 |
| ⚡ **智能负载均衡** | 多账号毫秒级自动故障切换，保障服务稳定性 |
| 🆓 **免费测试** | 注册即送测试额度，零成本体验 |
| 🔄 **额度永久有效** | 按量计费，用多少付多少，余额永不清零 |
| 🔌 **零代码迁移** | 完全兼容OpenAI接口规范，修改base_url即可使用 |

---

## 📋 支持模型 | Supported Models

| 厂商 | 模型系列 | 状态 |
|------|----------|------|
| **OpenAI** | GPT-4o, GPT-4o-mini, GPT-4-Turbo, GPT-3.5-Turbo 全系列 | ✅ 已支持 |
| **Anthropic** | Claude 3.5 Sonnet, Claude 3 Opus, Claude 3 Haiku 全系列 | ✅ 已支持 |
| **Google** | Gemini 1.5 Pro, Gemini 1.5 Flash, Gemini Ultra 全系列 | ✅ 已支持 |
| **Antigravity** | 全系列模型 | ✅ 已支持 |
| **DeepSeek** | DeepSeek-V2, DeepSeek-Coder | 🚧 即将支持 |
| **阿里巴巴** | 通义千问 Qwen 全系列 | 🚧 即将支持 |
| **Meta** | Llama 3 全系列 | 🚧 即将支持 |

---

## 🚀 快速开始 | Quick Start

### 1. 获取API Key

访问 [https://ahg.codes](https://ahg.codes) 注册账号，获取您的API Key。

### 2. 修改 Base URL

将您的请求 `base_url` 修改为：

```
https://ahg.codes/v1
```

### 3. 开始调用

#### cURL 示例

```bash
curl https://ahg.codes/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [{"role": "user", "content": "Hello, BlueEagle!"}]
  }'
```

#### Python 示例

```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://ahg.codes/v1"
)

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "user", "content": "Hello, BlueEagle!"}
    ]
)

print(response.choices[0].message.content)
```

#### Node.js 示例

```javascript
const OpenAI = require('openai');

const client = new OpenAI({
  apiKey: 'YOUR_API_KEY',
  baseUrl: 'https://ahg.codes/v1',
});

async function main() {
  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [{ role: 'user', content: 'Hello, BlueEagle!' }],
  });
  console.log(response.choices[0].message.content);
}

main();
```

---

## 💰 充值与计费 | Pricing

### 计费说明

| 项目 | 说明 |
|------|------|
| **充值比例** | **1:1** — 充值1元人民币 = 1美元官方额度 |
| **消耗倍率** | **0.09x** — 实际消耗仅为官方定价的9% |
| **计费方式** | 按量计费，用多少扣多少 |
| **额度有效期** | **永久有效**，永不清零 |

### 成本对比示例

假设您调用 GPT-4o，官方定价为 $0.005 / 1K tokens：

| 平台 | 实际成本（人民币） |
|------|------------------|
| OpenAI 官方 | ≈ ¥0.036 / 1K tokens |
| **蓝鹰AI网关** | **≈ ¥0.0032 / 1K tokens** |

**节省高达 91% 的成本！**

---

## ⚔️ 竞品对比 | Comparison

| 特性 | 蓝鹰AI网关 | 其他中转站A | 其他中转站B | OpenAI官方 |
|------|-----------|-----------|-----------|-----------|
| 消耗倍率 | **0.09x** | 0.15x | 0.2x | 1.0x |
| 充值比例 | **1:1** | 1:0.8 | 1:0.9 | - |
| 原生官方号池 | ✅ **100%** | ❌ 共享池 | ❌ 二次中转 | ✅ |
| 免费测试额度 | ✅ | ❌ | ✅ | ✅ |
| 额度有效期 | **永久** | 1年 | 6个月 | 永久 |
| 智能负载均衡 | ✅ | ❌ | ❌ | - |
| 自动故障切换 | ✅ | ❌ | ❌ | - |

---

## 📞 联系与支持 | Contact & Support

- 🌐 **官方网站**: [https://ahg.codes](https://ahg.codes)
- 💬 如有任何问题，请通过官网联系客服获取支持

---

## ⚠️ 免责声明 | Disclaimer

1. 蓝鹰AI网关仅提供API中转服务，不对AI模型生成内容负责。
2. 请遵守各AI厂商的使用条款和相关法律法规。
3. 禁止将本服务用于任何违法、违规或侵犯他人权益的用途。
4. 服务价格和可用模型可能会根据官方政策调整，请以官网最新信息为准。

---

<div align="center">

**🦅 蓝鹰AI网关 — 让AI触手可及，让成本不再是障碍**

[🌐 立即访问 https://ahg.codes](https://ahg.codes)

</div>
