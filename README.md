# tvbox-subscribe-adult

成人站单仓订阅，由 [pettryi/yingshicang](https://github.com/pettryi/yingshicang) 的构建链自动生成。

仓库里有两份东西，互不干扰：

| 文件 | 来源 | 用途 |
| --- | --- | --- |
| `subscribe.json` | 手工维护（已有 98 站） | 你自己整理的版本，自动化流程**不会动它** |
| `adult.json` | Actions 每天自动生成 | 从主仓全量源去重 + 三态测活后筛出的成人站 |

## 怎么填进影视仓

电视端不容易连 `raw.githubusercontent.com`，优先用工 Pages 地址（需先在 Settings → Pages 把 Source 选成 **GitHub Actions**）：

- `https://pettryi.github.io/tvbox-subscribe-adult/adult.json`

Pages 还没开时，用下面两个任选其一：

- `https://raw.githubusercontent.com/pettryi/tvbox-subscribe-adult/gh-pages/adult.json`
- `https://cdn.jsdelivr.net/gh/pettryi/tvbox-subscribe-adult@gh-pages/adult.json`
- `https://ghproxy.net/https://raw.githubusercontent.com/pettryi/tvbox-subscribe-adult/gh-pages/adult.json`

## 怎么维护

- **什么都不用做**：每天北京时间 06:20 自动跑一轮，重新生成 `adult.json` 并发布。
- **想立刻刷新**：Actions → 「生成成人单仓订阅」→ Run workflow。
- **想加/减源**：不用改这个仓库，去改主仓的 `sources.yaml`，这边会跟着继承。
- **想调成人站识别范围**：改主仓 `src/classify.ts` 的 `DEFAULT_ADULT_KEYWORDS`，或在主仓 `sources.yaml` 里加 `adultKeywords`。
- **想手工维护 `subscribe.json`**：直接改文件提交，自动化不会覆盖。

## 说明

本项目只做配置的结构合并与可用性检查，不存储、不分发任何影视内容；接口均来自互联网公开分享，版权归原作者所有，仅供学习与技术交流，请勿商用。
