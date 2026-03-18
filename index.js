const langToggle = document.getElementById("lang-toggle");
let currentLanguage = "en";

langToggle.addEventListener("click", function () {
  const elementsToTranslate = document.querySelectorAll("[data-en][data-it]");

  if (currentLanguage === "en") {
    elementsToTranslate.forEach(function (element) {
      element.textContent = element.dataset.it;
    });

    document.documentElement.lang = "it";
    langToggle.textContent = "English";
    currentLanguage = "it";
  } else {
    elementsToTranslate.forEach(function (element) {
      element.textContent = element.dataset.en;
    });

    document.documentElement.lang = "en";
    langToggle.textContent = "Italiano";
    currentLanguage = "en";
  }
});
