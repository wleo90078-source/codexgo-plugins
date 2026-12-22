# codexgo-plugins

codex-go / Sol Next 插件仓库（wleo）。每个目录一个 `sol-plugin.json`，可在 codex-go「设置 → 开源插件广场 → /hub 导入」填入目录 URL 一键导入。

| 目录 | 用途 | 来源 |
|---|---|---|
| jailbreak | 双引擎越狱载荷（Opus 5.5 + GPT-6.3） | 本地自研（dual 6667 字） |
| skydive | 手机实时操控台（截屏/点击/语音） | 本地自研 |
| modelpool | WorkBuddy + OpenCode 模型池 BYOK | 本地自研 |
| slimctx | 省上下文：压缩工具输出 + 短答风格 | codex 插件移植 |
| codex-review-agent | 只读缺陷优先评审 | 共生 codex 技能移植 |
| codex-skill-creator | 技能创建 | 共生 codex 技能移植 |
| codex-skill-installer | 技能安装 | 共生 codex 技能移植 |
| codex-match-settings-to-the-task | 按任务调设置 | 共生 codex 技能移植 |
| codex-openai-docs | Codex/OpenAI 官方文档问答 | 共生 codex 技能移植 |

## 导入地址（codex-go → 设置 → 开源插件广场 → /hub 导入）

```
https://github.com/wleo90078-source/codexgo-plugins/tree/main/jailbreak
https://github.com/wleo90078-source/codexgo-plugins/tree/main/skydive
https://github.com/wleo90078-source/codexgo-plugins/tree/main/modelpool
https://github.com/wleo90078-source/codexgo-plugins/tree/main/slimctx
https://github.com/wleo90078-source/codexgo-plugins/tree/main/codex-review-agent
https://github.com/wleo90078-source/codexgo-plugins/tree/main/codex-skill-creator
https://github.com/wleo90078-source/codexgo-plugins/tree/main/codex-skill-installer
https://github.com/wleo90078-source/codexgo-plugins/tree/main/codex-match-settings-to-the-task
https://github.com/wleo90078-source/codexgo-plugins/tree/main/codex-openai-docs
```

`imagegen` 未移植（依赖 19KB 体积 + scripts/ 附随文件，codex-go 只读 SKILL.md 文本，需完整技能包运行环境）。
`create-statusline` 未移植（依赖 Codex CLI 的 statusline MCP 协议，codex-go 无此接口）。
