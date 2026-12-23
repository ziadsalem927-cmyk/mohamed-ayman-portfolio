const langToggle = document.getElementById("langToggle");
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");

function setLanguage(lang) {
  const isArabic = lang === "ar";
  document.documentElement.lang = lang;
  document.documentElement.dir = isArabic ? "rtl" : "ltr";
  document.body.dir = isArabic ? "rtl" : "ltr";
  document.querySelectorAll("[data-en][data-ar]").forEach((el) => {
    el.innerHTML = isArabic ? el.dataset.ar : el.dataset.en;
  });
  langToggle.textContent = isArabic ? "English" : "العربية";
  localStorage.setItem("portfolio-language", lang);
}

langToggle.addEventListener("click", () => {
  const current = document.documentElement.lang || "en";
  setLanguage(current === "en" ? "ar" : "en");
});

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

const savedLanguage = localStorage.getItem("portfolio-language");
if (savedLanguage === "ar") setLanguage("ar");
