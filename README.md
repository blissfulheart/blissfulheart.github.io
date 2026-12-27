# Shumin Chen · Academic Pages

This homepage adapts [Academic Pages](https://github.com/academicpages/academicpages.github.io/tree/c433dbd4f9f8295b9c010e33d764699220abf83b). The original MIT license is included. The single-page layout, sidebar, author profile, masthead and related includes come from the theme. The stylesheet, section content and navigation behavior are customized. The portrait and personal information are not offered for reuse.

## 维护

- 个人资料、邮箱和 GitHub 地址在 _config.yml 中。
- 修改 _pages/about.html 的段落可更新简介、研究兴趣和体育经历。保留开头的三条横线及其包围的配置。
- 修改 _data/milestones.yml 更新教育和获奖经历，修改 _data/results.yml 更新比赛成绩。新增记录时复制一条完整记录，保留空格缩进。
- 修改 _data/navigation.yml 更新导航，替换 images/portrait.jpg 更新头像。
- 论文公开后，在 _publications 新增一个 .md 文件，按下方格式写入。没有论文时整栏自动隐藏。

    ---
    title: "Paper title"
    paperurl: "https://example.org/paper"
    venue: "Venue and year"
    ---

## 预览与发布

安装 Ruby 和 Bundler 后在项目根目录运行 bundle install，然后运行 bundle exec jekyll serve 并打开 http://localhost:4000/ 。本模板的资源路径按根目录单页站点设计。

本项目使用 GitHub Pages 的 Jekyll 构建。发布时移除旧版根目录的 index.html，避免与 _pages/about.html 的永久链接冲突。仓库设置中选择 main 分支根目录。工作流检查布局、头像及邮箱。
