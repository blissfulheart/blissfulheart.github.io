# Shumin Chen 个人主页维护指南

[访问主页](https://blissfulheart.github.io/) · [返回项目介绍](../README.md)

## 直接在 GitHub 更新

打开下表中的文件，点击铅笔图标，修改后用 Preview 检查差异。选择 Commit changes 并提交到 main。随后在 [Actions](https://github.com/blissfulheart/blissfulheart.github.io/actions) 查看构建检查和 Pages 发布结果。

| 想修改的内容 | 文件和操作 |
| --- | --- |
| 简介、研究方向、运动经历 | [about.html](../_pages/about.html) 中对应的段落，保留开头的页面配置 |
| 学院、邮箱、GitHub | [配置文件](../_config.yml) 中的 author 字段 |
| 教育经历、奖学金 | 在 [milestones.yml](../_data/milestones.yml) 顶部添加记录 |
| 比赛日期和成绩 | 在 [results.yml](../_data/results.yml) 顶部添加记录 |
| 导航栏 | 修改 [navigation.yml](../_data/navigation.yml)，链接应与页面中相应的 id 一致 |
| 头像 | 在 images 目录上传同名 portrait.jpg，替换[现有照片](../images/portrait.jpg) |
| 公开论文 | 参照 [README](../README.md) 中的示例，在 _publications 下新建 Markdown 文件 |
| 仓库截图 | 更新 .github/preview 中的 desktop.png 和 mobile.png |

## 添加一条比赛记录

以下是现有记录的格式。复制一条到文件顶部，再替换为新信息。日期的两种写法应指向同一个月。

```yaml
- sport: Badminton
  date_label: May 2026
  month: "2026-05"
  result: Reached the round of 16 in women’s singles at the Tsinghua University Badminton Individual Championships.
```

请用空格缩进。文字中如有冒号或井号，可以用英文双引号包住整段。列表按文件顺序展示，最新记录放在最前面。

## 发布后检查

- 打开线上主页，确认修改的内容、头像和邮件链接。
- 用手机检查导航和日期换行。
- 若页面仍是旧版本，先检查 Pages 部署是否对应最近的提交，再刷新浏览器。
- 仓库和网站均为公开状态。未公开的论文信息、私人资料请留在本地。
