# hj-userscript

海角社区 - 海角VIP助手 userscript (v1.2.3)

## 文件

- `hj_final.user.js` — 主脚本

## 安装

1. 安装 [Tampermonkey](https://www.tampermonkey.net/) 或 [Violentmonkey](https://violentmonkey.github.io/)
2. 打开仓库中的 `hj_final.user.js` → 点 Raw → 按提示安装

## 推送完整脚本（本地）

完整版约 591KB（内嵌 hls.js），建议在本机直接 push：

```bash
git clone https://github.com/mmnihm/hj-userscript.git
cd hj-userscript
# 用你的 hj_final.user.js 覆盖同名文件
git add hj_final.user.js
git commit -m "Deploy full hj_final.user.js v1.2.3"
git push origin main
```

## 说明

本仓库仅托管脚本源文件。使用前请自行判断合规性与风险。
