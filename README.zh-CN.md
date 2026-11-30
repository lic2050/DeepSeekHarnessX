# DeepSeekHarnessX

[English](README.md) | [简体中文](README.zh-CN.md)

一个 DeepSeek Harness（DSH）插件：在侧边栏底部的设置按钮上方显示已登录 DeepSeek 账户的余额，提供原生 **HarnessX** 设置页，并在 AI 工作时绘制输入框流光。

## 功能

- **左下角余额**：显示已登录账户的剩余余额，每分钟、窗口重新获得焦点和账户变化时刷新。
- **HarnessX 设置页**：显示/隐藏余额卡片、开关流光、调整速度、选择四套配色。
- **输入框流光**：AI 运行时沿输入框外框以统一线速度旋转渐变光环，空闲时淡出；启用减少动效时保持静止。
- **更新检查**：读取 GitHub Release，可配置自动检查；开启自动更新时通过 DSH 插件管理器安装新版本。

## 环境要求

- 支持插件的 DeepSeek Harness 桌面端或 Web 端。
- 余额需要先登录 DeepSeek 账户。

## 安装

1. 打开 DSH 的 **设置 → 插件**。
2. 把本仓库目录作为本地插件添加（或通过插件源添加 `lic2050/DeepSeekHarnessX`）。
3. 启用 **DeepSeekHarnessX**。
4. 打开 **设置 → HarnessX** 进行配置。

设置保存在 `$DSH_HOME/deepseek-harness-x/settings.json`。

## 使用

- 侧边栏底部显示「余额」和账户金额；未登录时隐藏。
- 在 **HarnessX** 中可以开关余额卡片、开关流光、调整旋转速度（0.3×–2.5×），并选择「星途 / 冰川 / 暮霞 / 赛博」。
- 发起一次对话，流光会沿输入框边框匀速绕行；对话结束后淡出。

## 更新

**设置 → HarnessX → 更新** 会显示当前版本和最新版本，可分别配置「自动检查更新」和「自动更新」。

自动更新通过 DSH 插件管理器安装 Release 中的 `.tgz` 包，可能会替换当前安装来源（例如本地开发目录）；开发插件时建议关闭。无法通过插件管理器更新时，设置页会给出 Release 页面链接。

## 更新日志

见 [CHANGELOG.md](CHANGELOG.md)。

## 开发

仓库根目录就是插件包：

```sh
git clone https://github.com/lic2050/DeepSeekHarnessX.git
```

在 **设置 → 插件 → 添加插件** 中选择该目录，然后修改 `client.js` 或 `index.js`；Web 客户端会热更新客户端改动。
