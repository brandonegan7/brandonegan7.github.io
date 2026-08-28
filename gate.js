(function () {
  var KEY = window.POKEVAULT_UNLOCK_KEY || "pokevault_lifetime";
  var params = new URLSearchParams(location.search);
  if (params.get("unlocked") === "1" || params.get("session_id") || params.get("owner") === "1") {
    try { localStorage.setItem(KEY, "1"); } catch (e) {}
    if (location.pathname.indexOf("app.html") === -1) {
      location.replace("app.html");
    }
    return;
  }
  var paid = false;
  try { paid = localStorage.getItem(KEY) === "1"; } catch (e) {}
  var onApp = location.pathname.indexOf("app.html") !== -1;
  if (onApp && !paid) {
    location.replace("index.html");
  }
})();
