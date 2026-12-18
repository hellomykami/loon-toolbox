/**
 * 华图 App 去开屏 / 弹窗广告（response 阶段）
 *
 * 广告接口：POST https://yyfapi.huatu.com/api/marketing/position/ad/list
 * 抓包确认（2026-12-18）：开屏（adType=7）与弹窗（adType=1）素材均为
 * 750x1334 全屏图；首页横幅、瓷片区、科目页等运营位为小尺寸
 * （670x260、724x144），且承载功能入口，必须保留。
 *
 * 只在 response 阶段过滤全屏素材。不要加 request 阶段脚本：
 * 实测 request 脚本放行时会丢请求体，服务端报「广告类型不能为空」，
 * 首页功能 tab 随之消失。
 */

function isFullScreenAd(ad) {
  return ad && Number(ad.width) >= 700 && Number(ad.height) >= 1200;
}

try {
  const obj = JSON.parse($response.body);
  const data = obj && obj.data;
  if (data && Array.isArray(data.adList)) {
    const before = data.adList.length;
    data.adList = data.adList.filter((ad) => !isFullScreenAd(ad));
    console.log(
      "[huatu-adblock] response ads=" +
        before +
        " removed=" +
        (before - data.adList.length)
    );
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
