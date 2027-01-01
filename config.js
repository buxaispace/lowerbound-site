// Site config. Edit these values; every button and label on the page follows.
(function () {
  var FREE_INSTALLER_URL = "https://github.com/buxaispace/lowerbound-site/releases/download/v11.0.0-ea/Lowerbound-Setup-Free.exe";
  var FREE_ZIP_URL = "https://github.com/buxaispace/lowerbound-site/releases/download/v11.0.0-ea/Lowerbound-V11-Free-windows.zip";
  var ITCH_URL = "https://buxaispace.itch.io/lowerbound";
  // One-time Pro price.
  var PRO_STATUS = "$9.99";
  document.querySelectorAll("[data-free]").forEach(function (a) { a.href = FREE_INSTALLER_URL; });
  document.querySelectorAll("[data-free-zip]").forEach(function (a) { a.href = FREE_ZIP_URL; });
  document.querySelectorAll("[data-itch]").forEach(function (a) { a.href = ITCH_URL; });
  document.querySelectorAll("[data-pro-status]").forEach(function (el) { el.textContent = PRO_STATUS; });
})();
