// Mobile / tablet slide-in menu
(function () {
  var drawer = document.getElementById("drawer");
  var toggle = document.querySelector(".menu-toggle");
  if (!drawer || !toggle) return;

  var closers = drawer.querySelectorAll("[data-drawer-close]");
  var links = drawer.querySelectorAll("a");
  var closeBtn = drawer.querySelector(".drawer__close");
  var desktop = window.matchMedia("(min-width: 1100px)");

  function open() {
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    toggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("is-locked");
    closeBtn.focus();
  }

  function close(returnFocus) {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    toggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("is-locked");
    if (returnFocus) toggle.focus();
  }

  toggle.addEventListener("click", open);

  closers.forEach(function (el) {
    el.addEventListener("click", function () { close(true); });
  });

  links.forEach(function (a) {
    a.addEventListener("click", function () { close(false); });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) close(true);
  });

  // close automatically if the viewport grows to the desktop layout
  desktop.addEventListener("change", function (e) {
    if (e.matches) close(false);
  });
})();
