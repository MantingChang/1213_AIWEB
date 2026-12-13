const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "開啟導覽選單" : "關閉導覽選單");
  primaryNav.classList.toggle("is-open", !isExpanded);
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "開啟導覽選單");
    primaryNav.classList.remove("is-open");
  });
});

document.querySelectorAll(".menu-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const filter = tab.dataset.filter;

    document.querySelectorAll(".menu-tab").forEach((item) => {
      const active = item === tab;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    document.querySelectorAll(".menu-card").forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

const bookingDate = document.querySelector("#booking-date");
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString()
  .slice(0, 10);
bookingDate.min = localToday;

document.querySelector("#reservation-form").addEventListener("submit", (event) => {
  event.preventDefault();

  if (!event.currentTarget.reportValidity()) return;

  const name = document.querySelector("#guest-name").value.trim();
  const message = document.querySelector("#form-message");
  message.textContent = `${name}，已收到你的訂位需求！我們會盡快致電確認。`;
  message.classList.add("is-visible");
  event.currentTarget.reset();
  bookingDate.min = localToday;
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
