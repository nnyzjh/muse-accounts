# Muse 多账号（Scripting 版 · 备忘版）

管多个 Muse 账号的备忘小工具：记账号、记周用量、记重置时间、记哪个 WhatsApp 绑了哪个号。

## 能做什么

- 添加多个 Muse 账号（名字、周用量 %、重置时间、WhatsApp、备注），存在本机 Keychain
- 标记其中一个为“当前绑定”（就是现在绑着你 WhatsApp 的那个号）
- 每个账号显示周用量进度条
- 一键打开 muse.ai、复制账号汇总

## 不能做什么（先说清楚）

叠号的核心功能 Scripting 做不了，这个版本也没有：

- 不能在 Scripting 里直接和 Muse 对话（叠号靠 Noise 加密 WebSocket + Protobuf 直连 Muse，Scripting 没有 WebSocket，也做不了这套握手）
- 不能自动切号、不能自动同步额度（额度数字要自己填，比如我报给你的周用量）
- 不能自动审批群聊里的权限请求
- Muse 登录只能在官方 App 里用自己的手机号做

想用完整多账号（直连对话、自动切号、自动审批），装叠号 App 本体：iOS 是 `account-manager-ios-unsigned.ipa`，需自签（Sideloadly / SideStore / AltStore，iOS 17+）。

## 安装

Scripting → Remote Resources → 拉取本仓库（公开仓库才能拉）：

- 仓库：https://github.com/nnyzjh/muse-accounts
- 入口：`index.tsx`，配置：`script.json`

## 数据

只存在本机 Keychain（键 `muse_accounts_json`），不上传、不联网。
