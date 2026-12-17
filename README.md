# loon-toolbox

个人 Loon 脚本、插件与规则仓库。

## 目录

- `scripts/`：JavaScript 脚本（定时任务、请求/响应处理等）
- `plugins/`：Loon 插件（`.plugin` / `.lpx`）
- `configs/`：脱敏后的配置模板（`.conf` / `.lcf`），见下方内容规则
- `rules/`：分流规则集（`.list`）

## 订阅链接格式

```
https://raw.githubusercontent.com/hellomykami/loon-toolbox/main/plugins/<插件文件名>
https://raw.githubusercontent.com/hellomykami/loon-toolbox/main/scripts/<脚本文件名>
https://raw.githubusercontent.com/hellomykami/loon-toolbox/main/rules/<规则文件名>
```

## 内容规则

本仓库为公开仓库，只放可以公开的内容：

- 不上传带节点订阅链接、密钥、Token、Cookie 的配置；配置只放脱敏模板，敏感项用占位符代替，真实值在 Loon / BoxJS 本地填写。
- 脚本需要的账号、Cookie、Token 一律走 BoxJS 参数或本地存储，不写死在代码里。
- 添加脚本时请在对应目录的 README 中登记用途、触发方式和所需参数。
