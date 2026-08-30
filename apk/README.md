# 骨牌周历 Android 安装包

这里是「骨牌周历」的 Android 安装包（APK / AAB）。

## 文件说明

| 文件 | 说明 |
| --- | --- |
| `骨牌周历.apk` | **Android 手机直接安装的 APK**（约 1MB）。 |
| `骨牌周历.aab` | Android App Bundle，用于**上架 Google Play**（商店审核用）。 |
| `assetlinks.json` | 用于**App Links 认证**（网页 ↔ App 关联），部署到网站 `/.well-known/assetlinks.json` 时使用。 |

## 怎么安装到手机

1. 把 `骨牌周历.apk` 下载/传输到 Android 手机。
2. 用手机文件管理器打开，点击 APK 安装。
3. 首次安装需在系统设置里**允许"安装未知来源应用"**（不同品牌路径略有不同）。
4. 安装后桌面出现「骨牌周历」图标，打开即可使用（数据存手机本地）。

> 建议：安装前可先用手机浏览器打开 `https://Hale2077.github.io/domino-week/` 体验网页版，确认功能后再装 APK。

## 注意事项（重要）

- `signing.keystore` 与 `signing-key-info.txt`（签名密钥）**刻意不上传**。它们用于给 APK 签名，属私有信息，请自行加密备份，切勿公开。公开后他人可冒用你的包名签名假应用。
- 若以后需**重新发布/更新 APK**，必须用**同一个 `signing.keystore`** 签名，否则覆盖安装会失败。
- APK 为**侧载安装**，未上架应用商店，安装时需允许未知来源。

## 对应的网页版

- 网址：`https://Hale2077.github.io/domino-week/`
- 源码与说明见仓库根目录 `README.md`。
