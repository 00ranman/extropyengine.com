/* Extropy Engine privacy-preserving analytics beacon.
   Sends exactly one anonymous page-view ping per page load:
   page path, external referrer hostname (or empty), coarse device class.
   No cookies, no storage, no fingerprinting, no cross-page identity. */
(function () {
  try {
    var ref = "";
    try {
      if (document.referrer) {
        var h = new URL(document.referrer).hostname;
        if (h && h !== location.hostname) ref = h;
      }
    } catch (e) {}
    var ua = navigator.userAgent || "";
    var dev = /iPad|Tablet|PlayBook|Silk/i.test(ua)
      ? "tablet"
      : /Mobi|Android|iPhone|iPod|Windows Phone/i.test(ua)
        ? "mobile"
        : "desktop";
    var body = JSON.stringify({ p: location.pathname, r: ref, d: dev });
    var url = "/a-collect.php";
    if (navigator.sendBeacon) {
      navigator.sendBeacon(url, new Blob([body], { type: "text/plain" }));
    } else if (window.fetch) {
      fetch(url, {
        method: "POST",
        body: body,
        keepalive: true,
        headers: { "Content-Type": "text/plain" },
      }).catch(function () {});
    }
  } catch (e) {}
})();
