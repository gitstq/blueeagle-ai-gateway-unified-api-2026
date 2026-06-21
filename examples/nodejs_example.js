/**
 * 蓝鹰AI网关 - Node.js调用示例
 * BlueEagle AI Gateway - Node.js Usage Example
 *
 * 官方网站: https://ahg.codes
 */

const OpenAI = require('openai');

// 配置API客户端
const client = new OpenAI({
  apiKey: 'YOUR_API_KEY',       // 替换为您的API Key
  baseURL: 'https://ahg.codes/v1', // 蓝鹰AI网关地址
});

// 示例1: 简单对话
async function simpleChat() {
  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [{ role: 'user', content: '你好，请介绍一下自己' }],
  });
  console.log('助手回复:', response.choices[0].message.content);
}

// 示例2: 流式输出
async function streamChat() {
  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [{ role: 'user', content: '请写一首关于蓝鹰的诗' }],
    stream: true,
  });

  process.stdout.write('流式输出: ');
  for await (const chunk of response) {
    if (chunk.choices[0]?.delta?.content) {
      process.stdout.write(chunk.choices[0].delta.content);
    }
  }
  console.log();
}

// 示例3: 多轮对话
async function multiTurnChat() {
  const messages = [
    { role: 'system', content: '你是一位专业的编程助手。' },
    { role: 'user', content: 'JavaScript中如何实现异步编程？' },
  ];

  const response = await client.chat.completions.create({
    model: 'claude-3-5-sonnet-20241022',
    messages: messages,
  });

  const assistantReply = response.choices[0].message.content;
  console.log('助手回复:', assistantReply);

  // 继续对话
  messages.push({ role: 'assistant', content: assistantReply });
  messages.push({ role: 'user', content: '能给我一个具体的例子吗？' });

  const response2 = await client.chat.completions.create({
    model: 'claude-3-5-sonnet-20241022',
    messages: messages,
  });
  console.log('助手回复:', response2.choices[0].message.content);
}

// 运行示例
async function main() {
  console.log('=== 蓝鹰AI网关 Node.js示例 ===');

  console.log('\n1. 简单对话示例:');
  await simpleChat();

  console.log('\n2. 流式输出示例:');
  await streamChat();

  console.log('\n3. 多轮对话示例:');
  await multiTurnChat();
}

main().catch(console.error);
