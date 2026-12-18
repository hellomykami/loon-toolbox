/**
 * 华图 App 去开屏 / 弹窗广告
 *
 * 广告接口：POST https://yyfapi.huatu.com/api/marketing/position/ad/list
 * 请求体为表单，adType 表示广告位（2026-12-18 抓包确认）：
 *   adType=7  开屏广告（750x1334 全屏图，启动早期请求并立即下载素材）
 *   adType=1  弹窗广告（750x1334 全屏图，进入首页后请求）
 *   adType=2/3/5 首页横幅、瓷片区、科目页等运营位（保留，不拦截）
 *
 * 双重处理：
 *   1. request 阶段读请求体，命中 adType 1/7 直接返回空广告响应；
 *   2. response 阶段兜底，过滤掉全屏尺寸（宽>=700 且高>=1200）的
 *      广告素材，防止请求体拿不到时漏拦；横幅等小尺寸运营位保留。
 */

const BLOCKED_AD_TYPES = new Set(["1", "7"]);

function parseForm(body) {
  const params = {};
  if (typeof body !== "string") return params;
  for (const pair of body.split("&")) {
    const idx = pair.indexOf("=");
    if (idx > 0) {
      try {
        params[decodeURIComponent(pair.slice(0, idx))] =
          decodeURIComponent(pair.slice(idx + 1).replace(/\+/g, " "));
      } catch (e) {
        // 忽略无法解码的字段
      }
    }
  }
  return params;
}

function isFullScreenAd(ad) {
  return ad && Number(ad.width) >= 700 && Number(ad.height) >= 1200;
}

if (typeof $response !== "undefined" && $response && $response.body) {
  // response 阶段兜底
  try {
    const obj = JSON.parse($response.body);
    const data = obj && obj.data;
    if (data && Array.isArray(data.adList)) {
      const before = data.adList.length;
      data.adList = data.adList.filter((ad) => !isFullScreenAd(ad));
      console.log("[huatu-adblock] response ads=" + before + " removed=" + (before - data.adList.length));
      if (data.adList.length !== before) {
        if (Array.isArray(data.meetingGiftList)) {
          data.meetingGiftList = data.meetingGiftList.filter(
            (ad) => !isFullScreenAd(ad)
          );
        }
        $done({ body: JSON.stringify(obj) });
      } else {
        $done({});
      }
    } else {
      $done({});
    }
  } catch (e) {
    $done({});
  }
} else {
  // request 阶段按广告位拦截
  const params = parseForm($request.body);
  console.log("[huatu-adblock] request adType=" + (params.adType || "none"));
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
}
