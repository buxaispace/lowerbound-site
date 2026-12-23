// Site config. Edit these values; every button and label on the page follows.
(function () {
  // PLACEHOLDER: the itch.io page does not exist yet. Replace with the real URL once it is published.
  var ITCH_URL = "https://buxaispace.itch.io/lowerbound";
  // Pro price is not confirmed yet. Set to e.g. "$9.99 one-time" when decided.
  var PRO_STATUS = "Coming soon";
  document.querySelectorAll("[data-itch]").forEach(function (a) { a.href = ITCH_URL; });
  document.querySelectorAll("[data-pro-status]").forEach(function (el) { el.textContent = PRO_STATUS; });
})();
