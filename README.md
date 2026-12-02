# cpal 学习

这是公开课文源，不是 [RustAudio/cpal](https://github.com/RustAudio/cpal) 库本身。课文是仓库根目录的静态 HTML。浏览器只展示课文，不运行 cpal，也不提供音频。

教学钉在上游提交 [`99ec27f29a5c8498d21902970a66dd5233bb1653`](https://github.com/RustAudio/cpal/commit/99ec27f29a5c8498d21902970a66dd5233bb1653)（2026-11-28 22:44，Asia/Tokyo）。那棵树的 `Cargo.toml` 版本是尚未发布的 `0.19.0`。crates.io 与 GitHub Releases 上的最新稳定版仍是 [`0.18.2`](https://github.com/RustAudio/cpal/releases/tag/v0.18.2)。

本地打开首页：`index.html`。若之后从 `main` 的仓库根目录开通 GitHub Pages，预计地址是 <https://penanegrarenea-ship-it.github.io/cpal-learning/>。本仓库不代为开通 Pages。

## 课程

- `0001-enumerate` — [第 1 课：列出主机、设备和配置](lessons/0001-enumerate.html)
- `0002-default-output-config` — [第 2 课：默认输出配置](lessons/0002-default-output-config.html)
- `0003-output-stream-beep` — [第 3 课：用回调向默认输出写入音调](lessons/0003-output-stream-beep.html)
- `0004-wasapi-shared-and-errors` — [第 4 课：Windows WASAPI 共享模式与常见错误](lessons/0004-wasapi-shared-and-errors.html)
- `0005-input-stream-record-wav` — [第 5 课：输入流与录音（record_wav）](lessons/0005-input-stream-record-wav.html)
- `0006-feedback-and-duplex` — [第 6 课：对比 feedback 两路流与 duplex](lessons/0006-feedback-and-duplex.html)
- `0007-capstone-audio-cli` — [第 7 课：综合实战——写出完整的 cpal CLI 小程序](lessons/0007-capstone-audio-cli.html)
- `0008-realtime-buffer-and-timestamps` — [第 8 课：实时回调、BufferSize 与时间戳](lessons/0008-realtime-buffer-and-timestamps.html)

## 不要放进这个仓库

个人进度、录音、密钥、本机路径都不属于这里。不要提交 `learning-records/`、私人笔记、`.wav`、`.mp3` 或其他录音。上游库的修改请到 RustAudio/cpal，不要把补丁放进本仓。
