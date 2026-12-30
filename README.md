# 多产品在线关卡图鉴

多产品静态浏览平台：Goods Sort 与 GoodsOrder 各200关，合计400关。关卡编号为001–200，支持图片放大、机制筛选、教学/移动对照和2–4关并排比较。不需要后端、数据库或API密钥。

GoodsOrder 是 Item Escape 在本平台的名称，001–200关均为后台实采。Goods Sort 原有200关保持不变。切换产品会清空当前筛选和比较选择，防止混用数据。

可使用 `?product=goodssort` 或 `?product=goodsorder` 分享指定产品。页脚 JSON 下载随当前产品切换；同事原始 CSV 只属于 Goods Sort。

在线地址：https://akikong.github.io/goods-sort-level-atlas/

## 发布到 GitHub Pages

1. 确认有权向目标访问范围发布关卡截图及同事记录。普通 GitHub Pages 网站是公开可访问的；私有仓库不等于网站有访问限制。
2. 将本目录内容提交到目标仓库的 `main` 分支，保留 `.github/workflows/pages.yml` 和 `site/` 目录结构。不要把上级工作区、调试资料或旧版归档一起上传。
3. 打开仓库 **Settings → Pages → Build and deployment → Source**，选择 **GitHub Actions**。
4. 在 **Actions** 运行 `Deploy level atlas to GitHub Pages`；也可向 `main` 推送更新自动部署。工作流结束后会输出实际网站地址。

通常地址为 `https://<owner>.github.io/<repository>/`，以GitHub部署结果为准。GitHub账号套餐、组织策略及仓库可见性可能影响Pages可用性。

## 更新与文件

- `site/`：唯一部署目录，包括网页、脚本、图片和可下载的关卡数据。
- `.github/workflows/pages.yml`：使用GitHub内置部署凭据，不需要额外保存个人访问令牌。
- `deployment-readiness.json`：本地发布准备检查；不是线上部署成功证明。

更新关卡时同时更新 `site/levels.js`、`site/collection.json`、对应图片，以及页面的范围/数量标签。推送之后需等待新的Pages工作流成功。

## 素材和访问说明

Goods Sort 第1–50关来自用户提供的分享版，并保留原平台前10关历史采样；第51–200关通过MuMu后台实采，逐关核对截图编号。实采主图使用高质量WebP，去除底部广告，完整游戏画面仍可查看。该产品共200张主图、71张移动对照图和5张教学图。部分图为教学后或开局自动消除后的状态，具体以各关说明为准；第76、77、92、122、124、153、156、172、177关采样时已自动消除3件。截图及游戏内容的权利归各自权利人所有；本项目不另行授予这些素材的使用许可。

页面不包含账户系统、第三方统计或广告脚本，所需静态资源均随站点托管。GitHub会接收网站访问请求。如果需要仅公司同事访问，应在部署前选择带身份认证的托管方案。

GoodsOrder 来自 Item Escape 2.7.0（26122978）：关闭遮挡弹窗、等待过场后逐关截图，并核对关卡编号。第001关为强制教学后3/9状态，另附操作前教学图；其余关卡未点击商品或使用道具。主图裁去底部工具区和调试浮窗，右上角小型调试入口可能仍保留。锁柜数量未统计；动态货架仅保留采样时刻可见画面及稍后对照，不推测隐藏内容。采集原始PNG和调试资料不发布。

GoodsOrder 新增200张主图、78张动态对照、1张教学图；全站合计400张主图、149张动态对照、6张教学图。
