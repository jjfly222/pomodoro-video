---
name: gen-image
description: 使用 MiniMax API 生成图片。用户提供图片描述,根据文本生成图片，自动调用 API 生成并保存到项目 image-part 目录。
---

# Gen Image

使用 MiniMax image-01 模型生成图片。

## 调用方式

当用户说 "生成一张图片..." 或 "/gen-image ..." 时执行。

## 执行步骤

1. 从用户输入中提取**图片描述**和**输出文件名**（默认 `output.jpeg`）
2. 执行以下 Python 命令：

```python
import base64, requests, os

url = 'https://api.minimaxi.com/v1/image_generation'
api_key = os.environ.get('ANTHROPIC_AUTH_TOKEN')
headers = {'Authorization': f'Bearer {api_key}'}

payload = {
    'model': 'image-01',
    'prompt': '<用户描述>',
    'aspect_ratio': '16:9',
    'response_format': 'base64',
}

response = requests.post(url, headers=headers, json=payload)
response.raise_for_status()

images = response.json()['data']['image_base64']
with open('<输出文件路径>', 'wb') as f:
    f.write(base64.b64decode(images[0]))
```

3. 保存路径：`F:/3.code/pomodoro-video/presentation/image-part/<文件名>`

## 注意事项

- API 返回的是 base64 编码的图片数据
- 使用 `ANTHROPIC_AUTH_TOKEN` 环境变量作为 API Key
- aspect_ratio 默认为 16:9，可根据用户需求调整（支持 1:1, 9:16, 4:3）
- 生成后展示图片给用户确认