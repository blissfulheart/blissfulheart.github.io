<div align="center">

# Shumin Chen

**Wuqiong College · Tsinghua University**

[Academic homepage](https://blissfulheart.github.io/) · [Research](https://blissfulheart.github.io/#research) · [Education & honors](https://blissfulheart.github.io/#milestones) · [Sports](https://blissfulheart.github.io/#sports)

Maintained by [Shumin Chen (@blissfulheart)](https://github.com/blissfulheart)

[![Check academic site](https://github.com/blissfulheart/blissfulheart.github.io/actions/workflows/check.yml/badge.svg?branch=main)](https://github.com/blissfulheart/blissfulheart.github.io/actions/workflows/check.yml)

</div>

I study diffusion models for visual and multimodal generation. My interests range from image inpainting and joint audio-visual generation to guidance during sampling and efficient model distillation. This site also records my time at Tsinghua, including a few highlights from the badminton court and the orienteering course.

[![Desktop preview of Shumin Chen’s academic homepage](.github/preview/desktop.png)](https://blissfulheart.github.io/)

[Mobile preview](.github/preview/mobile.png) · [中文维护指南](.github/MAINTENANCE.md) · [Build history](https://github.com/blissfulheart/blissfulheart.github.io/actions)

## Editing the site

The homepage is a single Jekyll page. The profile, navigation and dated entries live in YAML files so they can be edited independently of the layout.

| Content | Source |
| --- | --- |
| Name, affiliation, email and GitHub account | [Site configuration](_config.yml) |
| Biography, research and sports introduction | [Homepage](_pages/about.html) |
| Education and scholarships | [Milestones](_data/milestones.yml) |
| Competition results | [Sports results](_data/results.yml) |
| Section links | [Navigation](_data/navigation.yml) |
| Profile photograph | [Portrait](images/portrait.jpg) |
| Typography, layout and motion | [Styles](assets/css/main.css) and [interactions](assets/js/nav.js) |

<details>
<summary><strong>Adding a publication</strong></summary>

Create a Markdown file such as <code>_publications/2027-01-01-paper.md</code> with the following front matter. Replace the example values with public bibliographic information. The section stays hidden until its first entry.

```yaml
---
title: "Paper title"
venue: "Conference or journal, year"
paperurl: "https://example.org/paper"
---
```

</details>

## Local development

With Ruby 3.2 and Bundler installed, run the following commands from the repository root.

```sh
bundle install
bundle exec jekyll serve
```

Open [localhost:4000](http://localhost:4000/). Restart Jekyll after editing the site configuration. To run the same build check as CI, use `bundle exec jekyll build --strict_front_matter`.

GitHub Pages publishes from the root of `main`. The [validation workflow](.github/workflows/check.yml) checks the build, portrait, email link and research section.

## Credits and reuse

[Shumin Chen](https://github.com/blissfulheart) maintains this personal site. Its layout and author sidebar are adapted from [Academic Pages](https://github.com/academicpages/academicpages.github.io/tree/c433dbd4f9f8295b9c010e33d764699220abf83b), which builds on [Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes).

This repository preserves the upstream Git history, so its contributor list also includes [the theme’s contributors](https://github.com/academicpages/academicpages.github.io/graphs/contributors). Thank you to everyone who developed and maintained these themes.

The template code is distributed under the [MIT license](LICENSE). Please replace the portrait, screenshots and personal information before reusing the site.
