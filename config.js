// Site config. Edit these values; every button and label on the page follows.
(function () {
  var ITCH_URL = "https://buxaispace.itch.io/lowerbound";
  // One-time Pro price.
  var PRO_STATUS = "$9.99";
  document.querySelectorAll("[data-itch]").forEach(function (a) { a.href = ITCH_URL; });
  document.querySelectorAll("[data-pro-status]").forEach(function (el) { el.textContent = PRO_STATUS; });
})();
