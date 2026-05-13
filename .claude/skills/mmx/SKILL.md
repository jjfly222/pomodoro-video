---
name: mmx
description: MiniMax 多功能 CLI 工具集，支持文本对话、图片生成、视频生成、音乐生成、语音合成、网页搜索、图像理解等功能。
---

# MMX MiniMax CLI 工具

`mmx` 是 MiniMax 的命令行工具，安装路径：`/e/1.soft/nodejs/node_global/mmx`

## 资源 (Resources)

| 资源 | 功能 |
|------|------|
| `auth` | 认证 (login, status, refresh, logout) |
| `text` | 文本对话 (chat) |
| `speech` | 语音合成 (synthesize, voices) |
| `image` | 图片生成 (generate) |
| `video` | 视频生成 (generate, task get, download) |
| `music` | 音乐生成 (generate, cover) |
| `search` | 网页搜索 (query) |
| `vision` | 图像理解 (describe) |
| `quota` | 用量查询 (show) |
| `config` | CLI 配置 (show, set, export-schema) |
| `update` | 更新 mmx |

## 全局参数

```
--api-key <key>        API 密钥（覆盖其他认证方式）
--region <region>      API 区域: global (默认), cn
--base-url <url>       API 基础 URL（覆盖 region）
--output <format>      输出格式: text, json
--quiet                抑制非必要输出
--verbose              显示 HTTP 请求/响应详情
--timeout <seconds>    请求超时（默认: 300）
--no-color             禁用 ANSI 颜色
--dry-run              显示将要执行的操作但不实际执行
--non-interactive      禁用交互提示（CI/agent 模式）
--version              打印版本
--help                 显示帮助
```

---

## 1. 文本对话 (text chat)

```bash
mmx text chat --message <text> [flags]
```

**参数:**
- `--model <model>` - 模型 ID（默认: MiniMax-M2.7）
- `--message <text>` - 消息文本（可重复，前缀 role: 设置角色）
- `--messages-file <path>` - JSON 文件包含 messages 数组
- `--system <text>` - 系统提示词
- `--max-tokens <n>` - 最大生成 token 数（默认: 4096）
- `--temperature <n>` - 采样温度 (0.0, 1.0]
- `--top-p <n>` - 核采样阈值
- `--stream` - 流式输出响应 token（TTY 默认开启）

**示例:**
```bash
# 基本对话
mmx text chat --message "你好"

# 带系统提示
mmx text chat --system "你是一个编程助手" --message "用 Python 写斐波那契"

# 多轮对话
mmx text chat --message "Hello" --message "assistant:Hi!" --message "How are you?"
```

---

## 2. 语音合成 (speech synthesize)

```bash
mmx speech synthesize --text <text> [--out <path>] [flags]
```

**参数:**
- `--model <model>` - 模型 ID（默认: speech-2.8-hd）
- `--text <text>` - 要合成的文本
- `--text-file <path>` - 从文件读取文本（用 - 表示 stdin）
- `--voice <id>` - 语音 ID（默认: English_expressive_narrator）
- `--speed <n>` - 语速倍数
- `--volume <n>` - 音量
- `--pitch <n>` - 音调调整
- `--format <fmt>` - 音频格式: mp3, pcm, flac, wav, pcmu_raw, pcmu_wav, opus（默认: mp3）
- `--sample-rate <hz>` - 采样率（默认: 32000）
- `--bitrate <bps>` - 比特率（默认: 128000）
- `--channels <n>` - 音频通道（默认: 1）
- `--language <code>` - 语言增强
- `--subtitles` - 包含字幕时间数据
- `--pronunciation <from/to>` - 自定义发音（可重复）
- `--out <path>` - 保存音频到文件
- `--stream` - 流式输出原始音频到 stdout

**示例:**
```bash
# 基本合成
mmx speech synthesize --text "Hello, world!"

# 保存到文件
mmx speech synthesize --text "Hello, world!" --out hello.mp3

# 带字幕
mmx speech synthesize --text "Breaking news." --subtitles --out news.mp3

# 从文件读取
cat script.txt | mmx speech synthesize --text-file - --out audio.mp3

# 流式播放
mmx speech synthesize --text "Stream" --stream | mpv --no-terminal -
```

---

## 3. 图片生成 (image generate)

```bash
mmx image generate --prompt <text> [flags]
```

**参数:**
- `--prompt <text>` - 图片描述
- `--aspect-ratio <ratio>` - 宽高比（如 16:9, 1:1）
- `--n <count>` - 生成图片数量（默认: 1）
- `--seed <n>` - 随机种子（相同 seed + prompt = 相同输出）
- `--width <px>` - 自定义宽度（512-2048，必须是 8 的倍数）
- `--height <px>` - 自定义高度（512-2048，必须是 8 的倍数）
- `--prompt-optimizer` - 自动优化 prompt
- `--aigc-watermark` - 在图片中嵌入 AI 生成水印
- `--subject-ref <params>` - 角色参考，格式: `type=character,image=path-or-url`
- `--out <path>` - 保存到确切文件路径（单张图片）
- `--response-format <format>` - 响应格式: url（下载）, base64（嵌入）
- `--out-dir <dir>` - 下载图片到目录
- `--out-prefix <prefix>` - 文件名前缀（默认: image）

**示例:**
```bash
# 基本生成
mmx image generate --prompt "A cat in spacesuit on Mars" --aspect-ratio 16:9

# 生成多张
mmx image generate --prompt "Mountain landscape" --n 3 --out-dir ./generated/

# 角色一致性（图生图）
mmx image generate --prompt "Girl at library" --subject-ref "type=character,image=base-image/111.jpg"

# 保存到指定路径
mmx image generate --prompt "Cyberpunk city" --out cyberpunk.jpeg

# 自定义尺寸
mmx image generate --prompt "Wide landscape" --width 1920 --height 1080

# 优化 prompt + 水印
mmx image generate --prompt "sunset" --prompt-optimizer --aigc-watermark

# Base64 响应格式
mmx image generate --prompt "A cat" --response-format base64
```

---

## 4. 视频生成 (video generate)

```bash
mmx video generate --prompt <text> [flags]
```

**模式说明:**
- **T2V**: Hailuo-2.3（文生视频）
- **I2V**: Hailuo-2.3（默认）/ Hailuo-2.3-Fast（快速模式，需 --first-frame）
- **SEF**: Hailuo-02（需 --first-frame 和 --last-frame）
- **S2V**: S2V-01（需 --subject-image）

**参数:**
- `--model <model>` - 模型 ID
- `--prompt <text>` - 视频描述
- `--first-frame <path-or-url>` - 第一帧图片（本地路径或 URL）
- `--last-frame <path-or-url>` - 最后一帧图片（启用 SEF 模式）
- `--subject-image <path-or-url>` - 角色参考图片（启用 S2V-01 模式）
- `--callback-url <url>` - 完成通知的 Webhook URL
- `--download <path>` - 完成后保存视频到文件
- `--no-wait` - 立即返回任务 ID，不等待
- `--async` - 立即返回任务 ID（与 --no-wait 相同）
- `--poll-interval <seconds>` - 轮询间隔（默认: 5）

**示例:**
```bash
# 文生视频
mmx video generate --prompt "A man reads a book. Static shot." --download book.mp4

# 图生视频（第一帧）
mmx video generate --prompt "Ocean waves" --first-frame start.jpg --download ocean.mp4

# 快速模式
mmx video generate --prompt "Robot painting" --first-frame start.jpg --async

# SEF: 首尾帧插值
mmx video generate --prompt "Walk forward" --first-frame start.jpg --last-frame end.jpg

# 角色一致性
mmx video generate --prompt "A detective walking" --subject-image character.jpg
```

**视频任务查询:**
```bash
mmx video task get <task-id>
mmx video download <file-id>
```

---

## 5. 音乐生成 (music generate)

```bash
mmx music generate --prompt <text> (--lyrics <text> | --instrumental | --lyrics-optimizer) [--out <path>] [flags]
```

**参数:**
- `--prompt <text>` - 音乐风格描述（最多 2000 字符）
- `--lyrics <text>` - 带结构标签的歌词
- `--lyrics-file <path>` - 从文件读取歌词
- `--lyrics-optimizer` - 从 prompt 自动生成歌词
- `--instrumental` - 生成纯器乐（无人声）
- `--vocals <text>` - 人声风格，如 "warm male baritone"
- `--genre <text>` - 音乐流派
- `--mood <text>` - 情绪/情感
- `--instruments <text>` - 主要乐器
- `--tempo <text>` - 节奏描述，如 fast, slow
- `--bpm <number>` - 精确 BPM
- `--key <text>` - 调号，如 C major
- `--avoid <text>` - 避免的元素
- `--use-case <text>` - 使用场景
- `--structure <text>` - 歌曲结构
- `--references <text>` - 参考曲目/艺术家
- `--extra <text>` - 其他细粒度要求
- `--model <model>` - 模型: music-2.6（推荐）, music-2.6-free（默认，无限）, music-2.5+, music-2.5
- `--output-format <fmt>` - 返回格式: hex（默认，保存文件）, url（24h 过期）
- `--aigc-watermark` - 嵌入 AI 生成水印
- `--format <fmt>` - 音频格式: mp3, wav, pcm（默认: mp3）
- `--sample-rate <hz>` - 采样率（默认: 44100）
- `--bitrate <bps>` - 比特率（默认: 256000）
- `--stream` - 流式输出原始音频
- `--out <path>` - 保存到文件

**歌词结构标签:**
`[Intro], [Verse], [Pre Chorus], [Chorus], [Interlude], [Bridge], [Outro], [Post Chorus], [Transition], [Break], [Hook], [Build Up], [Inst], [Solo]`

**示例:**
```bash
# 带歌词
mmx music generate --prompt "Upbeat pop" --lyrics "La la la..." --out summer.mp3

# 从文件读取歌词
mmx music generate --prompt "Indie folk, melancholic" --lyrics-file song.txt --out my_song.mp3

# 自动生成歌词
mmx music generate --prompt "Upbeat pop about summer" --lyrics-optimizer --out summer.mp3

# 纯器乐
mmx music generate --prompt "Cinematic orchestral, building tension" --instrumental --out bgm.mp3

# 详细配置
mmx music generate --prompt "Warm morning folk" --vocals "male and female duet" --instruments "acoustic guitar, piano" --bpm 95 --lyrics-file song.txt --out duet.mp3

# URL 输出（24h 过期，需及时下载）
mmx music generate --prompt "Upbeat pop" --lyrics "La la la..." --output-format url
```

---

## 6. 音乐封面生成 (music cover)

```bash
mmx music cover --prompt <text> (--audio <url> | --audio-file <path>) [--lyrics <text>] [--out <path>] [flags]
```

**参数:**
- `--model <model>` - 模型: music-cover（Token Plan）, music-cover-free（按量付费，默认）
- `--prompt <text>` - 目标风格，如 "Indie folk, acoustic guitar"
- `--audio <url>` - 参考音频 URL（mp3, wav, flac，6s-6min，最大 50MB）
- `--audio-file <path>` - 本地参考音频文件
- `--lyrics <text>` - 封面歌词（省略则从参考音频提取）
- `--lyrics-file <path>` - 从文件读取歌词
- `--seed <number>` - 随机种子 0-1000000
- `--format <fmt>` - 音频格式: mp3, wav, pcm（默认: mp3）
- `--sample-rate <hz>` - 采样率: 16000, 24000, 32000, 44100（默认: 44100）
- `--bitrate <bps>` - 比特率: 32000, 64000, 128000, 256000（默认: 256000）
- `--channel <n>` - 通道: 1（单声道）, 2（立体声，默认）
- `--stream` - 流式输出
- `--out <path>` - 保存到文件

**示例:**
```bash
# URL 参考
mmx music cover --prompt "Indie folk, acoustic guitar" --audio https://example.com/song.mp3 --out cover.mp3

# 本地文件
mmx music cover --prompt "Jazz, piano, slow" --audio-file original.mp3 --lyrics-file lyrics.txt --out jazz_cover.mp3

# 可复现结果
mmx music cover --prompt "Pop, upbeat" --audio https://example.com/ref.mp3 --seed 42 --out reproducible.mp3
```

---

## 7. 网页搜索 (search)

```bash
mmx search query --q <query>
```

**参数:**
- `--q <query>` - 搜索查询字符串

**示例:**
```bash
mmx search query --q "MiniMax AI"
mmx search query --q "latest news" --output json
```

---

## 8. 图像理解 (vision describe)

```bash
mmx vision describe (--image <path-or-url> | --file-id <id>) [--prompt <text>]
```

**参数:**
- `--image <path-or-url>` - 本地图片路径或 URL（自动 base64 编码）
- `--file-id <id>` - 预上传的文件 ID
- `--prompt <text>` - 关于图片的问题（默认: "Describe the image."）

**示例:**
```bash
# 基本描述
mmx vision describe --image photo.jpg

# 提问
mmx vision describe --image https://example.com/photo.jpg --prompt "What breed is this dog?"

# 从文件 ID
mmx vision describe --file-id file-123456789 --prompt "Extract the text"
```

---

## 9. 用量查询 (quota)

```bash
mmx quota show
```

---

## 10. CLI 配置 (config)

```bash
mmx config show       # 显示当前配置
mmx config set        # 设置配置
mmx config export-schema  # 导出配置 schema
```

---

## 快速参考

| 功能 | 命令 |
|------|------|
| 对话 | `mmx text chat --message "..."` |
| 语音 | `mmx speech synthesize --text "..." --out audio.mp3` |
| 图片 | `mmx image generate --prompt "..." --out image.jpeg` |
| 图生图 | `mmx image generate --prompt "..." --subject-ref "type=character,image=ref.jpg"` |
| 视频 | `mmx video generate --prompt "..." --download video.mp4` |
| 图生视频 | `mmx video generate --prompt "..." --first-frame img.jpg` |
| 音乐 | `mmx music generate --prompt "..." --out music.mp3` |
| 歌曲封面 | `mmx music cover --prompt "..." --audio-file song.mp3` |
| 搜索 | `mmx search query --q "..."` |
| 图像理解 | `mmx vision describe --image img.jpg` |