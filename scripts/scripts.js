'use strict';

document.addEventListener("DOMContentLoaded", function () {
  console.log('Скрипт отработал корректно');

  // Модалка "Начать подбор"
  const welcomeButtonModal = document.querySelector(".Sign-up-button");
  const modalApplication = document.querySelector(".applications");

  if (welcomeButtonModal && modalApplication) {
    welcomeButtonModal.addEventListener("click", function (event) {
      event.preventDefault();
      modalApplication.removeAttribute("hidden");
    });
  }

  if (modalApplication) {
    window.addEventListener("click", function (event) {
      if (event.target === modalApplication) {
        modalApplication.setAttribute("hidden", true);
      }
    });

    const closeModalButton = document.querySelector(".application__close");
    if (closeModalButton) {
      closeModalButton.addEventListener("click", function (event) {
        event.preventDefault();
        modalApplication.setAttribute("hidden", true);
      });
    }
  }
});