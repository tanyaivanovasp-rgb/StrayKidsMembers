import { initThemeAndNav, showToast } from "./theme.js";
import { initMerchPage } from "./merch.js";
import { initClubPage } from "./club.js";

document.addEventListener("DOMContentLoaded", () => {
    // 1. Тема и навигация работают на всех 5 страницах
    initThemeAndNav();

    // 2. Инициализация логики магазина и фан-клуба (если открыты эти страницы)
    initMerchPage();
    initClubPage();

    // 3. Фильтрация участников по юнитам на странице members.html
    const filterButtons = document.querySelectorAll("[data-unit-filter]");
    const memberCards = document.querySelectorAll("[data-unit]");

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const selectedUnit = btn.dataset.unitFilter;
            memberCards.forEach((card) => {
                if (selectedUnit === "all" || card.dataset.unit === selectedUnit) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });

    // 4. Кнопка лайка на главной странице
    const likeBtn = document.getElementById("hero-like-btn");
    if (likeBtn) {
        let likes = 1480;
        likeBtn.addEventListener("click", () => {
            likes += 1;
            likeBtn.textContent = `❤️ Поддержать SKZ (${likes})`;
            showToast("Спасибо за поддержку Stray Kids!");
        });
    }
});
