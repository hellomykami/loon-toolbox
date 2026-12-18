/**
 * 华图 App 去开屏 / 弹窗广告
 *
 * 广告接口：POST https://yyfapi.huatu.com/api/marketing/position/ad/list
 * 请求体为表单，adType 表示广告位（2026-12-18 抓包确认）：
 *   adType=7  开屏广告（750x1334 全屏图，启动早期请求并立即下载素材）
 *   adType=1  弹窗广告（750x1334 全屏图，进入首页后请求）
 *   adType=2/3/5 首页横幅、瓷片区、科目页等运营位（保留，不拦截）
 *
 * 处理方式：http-request 阶段读请求体，命中 adType 1/7 时直接返回
 * 与服务端一致结构的空广告响应，不发往服务器；其余广告位原样放行。
 */

const BLOCKED_AD_TYPES = new Set(["1", "7"]);

function parseForm(body) {
  const params = {};
  if (typeof body !== "string") return params;
  for (const pair of body.split("&")) {
    const idx = pair.indexOf("=");
    if (idx > 0) {
      params[decodeURIComponent(pair.slice(0, idx))] =
        decodeURIComponent(pair.slice(idx + 1).replace(/\+/g, " "));
    }
  }
  return params;
}

const params = parseForm($request.body);

if (BLOCKED_AD_TYPES.has(params.adType)) {
  $done({
    response: {
      status: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        extra: {},
        owner: "",
        data: { adList: [], meetingGiftList: [] },
        code: 10000,
        msg: "success",
      }),
    },
  });
} else {
  $done({});
}
