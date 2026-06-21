"""
蓝鹰AI网关 - Python调用示例
BlueEagle AI Gateway - Python Usage Example

官方网站: https://ahg.codes
"""

from openai import OpenAI

# 配置API客户端
client = OpenAI(
    api_key="YOUR_API_KEY",      # 替换为您的API Key
    base_url="https://ahg.codes/v1"  # 蓝鹰AI网关地址
)

# 示例1: 简单对话
def simple_chat():
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "user", "content": "你好，请介绍一下自己"}
        ]
    )
    print("助手回复:", response.choices[0].message.content)

# 示例2: 流式输出
def stream_chat():
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "user", "content": "请写一首关于蓝鹰的诗"}
        ],
        stream=True
    )
    print("流式输出: ", end="")
    for chunk in response:
        if chunk.choices[0].delta.content:
            print(chunk.choices[0].delta.content, end="")
    print()

# 示例3: 多轮对话
def multi_turn_chat():
    messages = [
        {"role": "system", "content": "你是一位专业的编程助手。"},
        {"role": "user", "content": "Python中如何实现异步编程？"}
    ]
    
    response = client.chat.completions.create(
        model="claude-3-5-sonnet-20241022",
        messages=messages
    )
    
    assistant_reply = response.choices[0].message.content
    print("助手回复:", assistant_reply)
    
    # 继续对话
    messages.append({"role": "assistant", "content": assistant_reply})
    messages.append({"role": "user", "content": "能给我一个具体的例子吗？"})
    
    response2 = client.chat.completions.create(
        model="claude-3-5-sonnet-20241022",
        messages=messages
    )
    print("助手回复:", response2.choices[0].message.content)

if __name__ == "__main__":
    print("=== 蓝鹰AI网关 Python示例 ===")
    print("\n1. 简单对话示例:")
    simple_chat()
    
    print("\n2. 流式输出示例:")
    stream_chat()
    
    print("\n3. 多轮对话示例:")
    multi_turn_chat()
