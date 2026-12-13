
(function () {
  "use strict";

  /* Бургер-меню */
  function initBurger() {
    var burger = document.querySelector(".burger");
    var nav = document.getElementById("nav");
    var desktop = window.matchMedia("(min-width: 761px)");

    function setOpen(isOpen) {
      burger.setAttribute("aria-expanded", String(isOpen));
      burger.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
      nav.classList.toggle("is-open", isOpen);
    }

    burger.addEventListener("click", function () {
      setOpen(burger.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setOpen(false);
        burger.focus();
      }
    });

    desktop.addEventListener("change", function (event) {
      if (event.matches) {
        setOpen(false);
      }
    });
  }

  /* Фильтр котов по возрасту.*/
  function initCatFilter() {
    var buttons = document.querySelectorAll(".filter-btn");
    var cats = document.querySelectorAll(".cat");

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        var filter = button.dataset.filter;

        buttons.forEach(function (other) {
          other.setAttribute("aria-pressed", String(other === button));
        });

        cats.forEach(function (cat) {
          cat.hidden = !(filter === "all" || cat.dataset.age === filter);
        });
      });
    });
  }

  /*  Выбор суммы помощи и подпись под кнопками. */
  function initAmounts() {
    var buttons = document.querySelectorAll(".sum-btn");
    var text = document.getElementById("sum-text");

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        buttons.forEach(function (other) {
          other.setAttribute("aria-pressed", String(other === button));
        });
        text.textContent = button.dataset.text;
      });
    });
  }

  initBurger();
  initCatFilter();
  initAmounts();
})();

  /* При обновлении всегда начинаем с верха страницы */
  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }
  if (location.hash) {
    history.replaceState(null, "", location.pathname);
  }
  window.scrollTo({ top: 0, behavior: "instant" });
