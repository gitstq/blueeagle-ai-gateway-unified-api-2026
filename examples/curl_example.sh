#!/bin/bash
# 蓝鹰AI网关 - cURL调用示例
# BlueEagle AI Gateway - cURL Usage Example
#
# 官方网站: https://ahg.codes

API_KEY="YOUR_API_KEY"  # 替换为您的API Key
BASE_URL="https://ahg.codes/v1"

echo "=== 蓝鹰AI网关 cURL示例 ==="

# 示例1: 简单对话
echo -e "\n1. 简单对话示例:"
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o",
    "messages": [{"role": "user", "content": "你好，请介绍一下自己"}]
  }' | jq -r '.choices[0].message.content'

# 示例2: 流式输出
echo -e "\n2. 流式输出示例:"
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o",
    "messages": [{"role": "user", "content": "请写一首关于蓝鹰的诗"}],
    "stream": true
  }'

# 示例3: 获取模型列表
echo -e "\n3. 获取支持的模型列表:"
curl -s "${BASE_URL}/models" \
  -H "Authorization: Bearer ${API_KEY}" | jq '.data[].id'

echo -e "\n示例执行完成!"
