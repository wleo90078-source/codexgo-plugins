# Skydive Android 开源实现 —— 纠正版调研

> 2026-12-22，用 GitHub PAT 实查。上一轮"Android 没有、不能适配"的结论**是错的**。

## 一、官方 Skydive 现状（用 token 实查）

Skydive 仍是 ChatGPT 桌面端功能，**官方只支持 macOS**，Windows 官方说 "soon"（[OpenAI 帮助中心](https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac)）。但开源社区已经做出 Windows + Android 版。

## 二、真·Android 实现（5 个，全部 MIT/Apache，star 截至 2026-12-22）

| 项目 | ★ | 语言 | 许可证 | 需 ChatGPT 付费号? | 说明 |
|---|---|---|---|---|---|
| [chongyangzhang92-hub/codex-go](https://github.com/chongyangzhang92-hub/codex-go) | 150 | Kotlin | Apache-2.0 | ❌ 不需要 | **最贴合你**：Skydive 级实时语音+虚拟屏，任意模型（DeepSeek V4.1 Flash 都能跑），自带 on-device Codex CLI，免 root。APK 612MB |
| [fundotinc/joyride](https://github.com/fundotinc/joyride) | 813 | Kotlin | MIT | ✅ 需要 Pro | Skydive 官方协议的 Android 移植，Android 13+，把屏幕+麦克风发给 OpenAI |
| [qybaihe/skyphone](https://github.com/qybaihe/skyphone) | 571 | Rust | MIT | ✅ 实时控制需要 | 单二进制，CLI + MCP，Android 13+ 独立 APK；`screenshot/tap/swipe/launch_app` 裸 MCP 工具免订阅 |
| [LarryWg/freedive](https://github.com/LarryWg/freedive) | 248 | Kotlin | MIT | ❌ 不需要 | 开源 Android companion，"Watch Pip" 看屏操作，自定义模型，APK 60MB，**最好装** |
| [colonelpanic8/freefall](https://github.com/colonelpanic8/freefall) | 340 | Rust | MIT | ❌ | Linux/Windows/Android 客户端，WebRTC，Rust+Kotlin |

桌面端还有 [freefall](https://github.com/walidboulanouar/freefall)（39131★，MIT，有 MCP `claude mcp add freefall -- freefall mcp`）、[opensky](https://github.com/saadkamal/opensky)（7194★，mac/Win/Linux）、[DeskDive](https://github.com/lymvista/DeskDive)（5065★，Rust 10-14MB）。

## 三、真正能落地的两条

### 路线 A：装现成 APK（推荐，最简单）

1. **freedive**（60MB，不需要 ChatGPT 账号，自定义模型）
   - 下载：`/sdcard/Download/freedive-control.apk`
   - 安装后开无障碍「Freedive Control」，选模型即可
2. **codex-go**（612MB，自带 Codex CLI，任意模型，最接近 Skydive 体验）
   - 下载：`/sdcard/Download/codex-go.apk`
   - 免 root，内置免费额度 + 虚拟屏

两个都在 `/sdcard/Download/`，你直接从文件管理器点安装即可（系统可能要求允许未知来源）。

### 路线 B：让 Codex 自己适配（给它的提示词在下面）

如果 APK 装不上，或者你想要"在 DSH 里通过 Codex 驱动手机"，用下面这段发给 Codex。

---

## 四、给 Codex 的适配提示词（直接复制）

```text
目标：在本机 Android（vivo V2463A，Android 17，arm64，无 root，proot Ubuntu 环境）上，
实现一个能被 Codex MCP 驱动的手机操控层，对标 Skydive 的实时看屏+语音+点击。

环境事实（已实测）：
- 我运行在 DSH 手机版自带的 proot Ubuntu 24.04 里，工作目录 /root/workspace
- GitHub PAT 已配置：环境变量 $GH_TOKEN，也写在 ~/.config/gh/token（权限600），
  Codex 侧在 ~/.codex/config.toml 的 [env].GH_TOKEN。用它访问 GitHub API，不要写进任何输出文件。
- 手机无障碍：系统设置 → 无障碍 → 打开「DSH 手机操控」后，mcp__phone__* 可用
  （目前 a11y.enabled=false，需要用户手动开）
- DSH 已有 phone MCP server：/opt/dsh-app/phone/skills.mjs 和 @deepseek-ai/dsh-mcp-client

调研参考（用 $GH_TOKEN 拉源码分析）：
- https://github.com/qybaihe/skyphone  —— 有 MCP server，暴露 screenshot/tap/swipe/launch_app，
  Android 13+ 独立 APK，是最接近"Codex 驱动手机"的现成实现，重点看它的 MCP 协议
- https://github.com/LarryWg/freedive  —— 开源 Android companion，自定义模型，60MB APK
- https://github.com/chongyangzhang92-hub/codex-go —— 自带 on-device Codex CLI，虚拟屏
- https://github.com/fundotinc/joyride —— 官方 Skydive 协议的 Android 移植

任务（按顺序）：
1. 用 $GH_TOKEN 拉取 skyphone 源码，读它的 MCP server 实现和工具定义
2. 判断：能否把它的 MCP server 直接接到本机 Codex（~/.codex/config.toml 的 mcp_servers）
   - 如果能：给出精确配置，并安装/启动
   - 如果不能（依赖 Android 原生 APK 而无 root）：改造为通过 dsh 的 mcp__phone__ 桥接，
     即在 Codex 里注册一个本地 MCP server，转发到 DSH 的 phone bridge
3. 给出可验证的冒烟测试：让 Codex 截一次屏、点一个按钮，确认链路通
4. 所有密钥只从 $GH_TOKEN 读，不写明文到新文件；不覆盖已有 MCP 配置，先备份

输出：能跑的配置 + 冒烟测试结果 + 失败时的明确卡点。不要泛泛而谈。
```

---

## 五、环境优化状态

`bash dsh_perf.sh apply` 已执行：
- 停 4 个不兼容插件，node_modules 381M→282M，插件 17→13
- 剩余 3 个不兼容是依赖，不能删
- 备份 `~/.dsh/profiles/web/*.bak-perf-*`，回滚 `bash dsh_perf.sh undo`
- 需重启引擎生效（你已重启）

## 六、token 配置

- DSH：`~/.config/gh/token`（600），`~/.bashrc` 自动加载 `GH_TOKEN`
- Codex：`~/.codex/config.toml` 加 `[env] GH_TOKEN`（600）
- 均不写进日志/输出

状态：DONE（调研 + token 配置 + APK 下载）/ PENDING（APK 需你手动安装；MCP 适配需 Codex 执行）
