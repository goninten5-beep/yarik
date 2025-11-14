// script.js — Галерея с фильтрацией, модалкой, SPA и формой

document.addEventListener("DOMContentLoaded", function () {
  // === Элементы ===
  const navLinks = document.querySelectorAll(".nav-links a");
  const pages = document.querySelectorAll(".page");
  const filterBtns = document.querySelectorAll(".item");
  const galleryItems = document.querySelectorAll(".imageBox .image");
  const previewContainer = document.getElementById("previewContainer");
  const previewImg = document.querySelector(".previewImg");
  const closeIcon = document.querySelector(".closeIcon");
  const contactForm = document.getElementById("contact-form");
  const formMessage = contactForm.querySelector(".form-message");

  // === 1. SPA НАВИГАЦИЯ ===
  function showPage(pageId) {
    pages.forEach(page => page.classList.remove("active"));
    document.getElementById(pageId).classList.add("active");

    navLinks.forEach(link => link.classList.remove("active"));
    const activeLink = Array.from(navLinks).find(link => link.dataset.page === pageId);
    if (activeLink) activeLink.classList.add("active");
  }

  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const page = link.dataset.page;
      showPage(page);
    });
  });

// === ФИЛЬТРАЦИЯ ===
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;

    // === ПОКАЗАТЬ ВСЕ ПРИ СТАРТЕ ===
galleryItems.forEach((item, index) => {
  setTimeout(() => {
    item.classList.add("show");
  }, index * 30);
});

    // Активная кнопка
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    // Фильтрация + плавная анимация
    galleryItems.forEach((item, index) => {
      const category = item.className
        .split(' ')
        .find(cls => cls !== 'image' && cls !== 'show' && cls !== 'hide');

      const shouldShow = (filter === "all" || category === filter);

      if (shouldShow) {
        item.classList.remove("hide");
        item.classList.add("show");
      } else {
        item.classList.remove("show");
        item.classList.add("hide");
      }

      // Плавное появление с задержкой
      setTimeout(() => {
        item.style.transitionDelay = `${index * 30}ms`;
      }, 10);
    });
  });
});

  // === 3. МОДАЛЬНОЕ ОКНО ===
  galleryItems.forEach(item => {
    item.addEventListener("click", () => {
      const imgSrc = item.querySelector("img").src;
      previewImg.src = imgSrc;
      previewContainer.classList.add("active");
    });
  });

  closeIcon.addEventListener("click", () => {
    previewContainer.classList.remove("active");
  });

  previewContainer.addEventListener("click", (e) => {
    if (e.target === previewContainer) {
      previewContainer.classList.remove("active");
    }
  });

  // === 4. ВАЛИДАЦИЯ ФОРМЫ ===
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const inputs = this.querySelectorAll("input, textarea");
    let valid = true;

    inputs.forEach(input => {
      if (!input.value.trim()) {
        input.style.borderColor = "#e74c3c";
        valid = false;
      } else {
        input.style.borderColor = "#444";
      }
    });

    if (valid) {
      formMessage.textContent = "Сообщение отправлено!";
      formMessage.style.color = "#27ae60";
      this.reset();
    } else {
      formMessage.textContent = "Заполните все поля!";
      formMessage.style.color = "#e74c3c";
    }

    setTimeout(() => formMessage.textContent = "", 3000);
  });

  // === Инициализация: показать все изображения при загрузке ===
  galleryItems.forEach(item => {
    item.classList.add("show");
    item.classList.remove("hide");
  });
});