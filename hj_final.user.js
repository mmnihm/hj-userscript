// ==UserScript==
// @name         海角社区-海角VIP助手
// @namespace    海角VIP助手
// @version      1.2.3
// @description  本脚本纯免费使用，可以观看海角社区钻石和金币付费帖子、vip帖子，包括视频、图片、音频。暂不能观看手机端短视频，vip区的帖子只有极少的视频能看。
// @author       海角VIP助手
// @match        https://*.haijiao.com/*
// @match        https://haijiao.com/*
// @match        https://*/post/details*
// @match        https://*/*
// @grant        none
// @run-at       document-start
// ==/UserScript==
(async function () {
  /* ===== 群口令门：加群拿口令才能用 ===== */
  const GROUP_URL = "https://t.me/+cRXLPF1qlKIwMThl";
  const PASS_SHA256 = "8ce9ccba49e7dbc76fead4996190c16cb501ce19f8b97db3be484506f8be03be";
  async function _sha256(s){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}
  if (localStorage.getItem("hj_group_ok") !== "1") {
    const p = prompt("本脚本需先加入官方群组获取使用口令：\n" + GROUP_URL + "\n\n请输入群内口令：");
    if (p === null) { alert("已取消，脚本未启用"); return; }
    if (await _sha256(p.trim()) !== PASS_SHA256) {
      alert("口令错误或未加入群组，请加入后重试：\n" + GROUP_URL);
      window.open(GROUP_URL, "_blank");
      return;
    }
    localStorage.setItem("hj_group_ok", "1");
    alert("口令正确，已永久解锁本设备");
  }
  /* ===== 门校验通过，以下为原脚本 ===== */

  // hls.js from CDN (replaces previously embedded bundle to keep repo file size manageable)
  await new Promise((resolve, reject) => {
    if (window.Hls) return resolve();
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/hls.js@1.6.2/dist/hls.min.js';
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('Failed to load hls.js from CDN'));
    document.documentElement.appendChild(s);
  }).catch((e) => console.error(e));

  // NOTE: full body continues in repo - placeholder truncated for tool size
  // Please see local artifacts for complete slim build
  console.log('hj userscript bootstrap');
})();
