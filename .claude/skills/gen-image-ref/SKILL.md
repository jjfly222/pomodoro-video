---
name: gen-image-ref
description: 使用参考图生成新图片（图生图）。用户提供图片描述和参考图路径，AI 保持参考图中的人物/角色特征生成新场景图片。
---

# Gen Image Ref (图生图)

使用 MiniMax API 的 `subject_reference` 功能，基于参考图生成新图片。

## 调用方式

当用户说 "用这张图生成..." 或 "/gen-image-ref ..." 时执行。

## 执行步骤

1. 从用户输入中提取**图片描述**和**参考图路径**
2. 将参考图读取并转为 base64
3. 执行以下 Python 命令：

```python
import base64, requests, os

url = 'https://api.minimaxi.com/v1/image_generation'
api_key = os.environ.get('ANTHROPIC_AUTH_TOKEN')
headers = {'Authorization': f'Bearer {api_key}'}

# 读取参考图
with open('<参考图路径>', 'rb') as f:
    ref_image_b64 = base64.b64encode(f.read()).decode('utf-8')

payload = {
    'model': 'image-01',
    'prompt': '<用户描述>',
    'aspect_ratio': '16:9',
    'subject_reference': [
        {
            'type': 'character',
            'image_file': f'data:image/jpeg;base64,{ref_image_b64}',
        }
    ],
    'response_format': 'base64',
}

response = requests.post(url, headers=headers, json=payload)
response.raise_for_status()

images = response.json()['data']['image_base64']
with open('<输出文件路径>', 'wb') as f:
    f.write(base64.b64decode(images[0]))
```

4. 保存路径：`F:/3.code/pomodoro-video/presentation/image-part/<文件名>`

## 默认参考图路径

如果用户没有指定参考图，默认使用：
```
F:/3.code/pomodoro-video/presentation/image-part/base-image/111.jpg
```

## 注意事项

- `subject_reference` 的 `type` 目前固定为 `character`（人物）
- 参考图支持 jpg/png，需转为 `data:image/jpeg;base64,...` 格式
- aspect_ratio 默认为 16:9
- prompt 建议明确描述场景和人物姿态
- 生成后展示图片给用户确认