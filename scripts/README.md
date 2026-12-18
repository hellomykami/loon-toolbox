# scripts

Loon JavaScript 脚本放这里。

| 脚本 | 用途 | 触发方式 | 参数 |
| --- | --- | --- | --- |
| [huatu-adblock.js](huatu-adblock.js) | 华图 App 广告接口拦截：adType=7 开屏、adType=1 弹窗返回空广告，其余广告位放行 | http-request，匹配 `yyfapi.huatu.com/api/marketing/position/ad/list`，需 MitM | 无 |
