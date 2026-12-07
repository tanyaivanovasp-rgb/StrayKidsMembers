export function initThemeAndNav() {
    const themeBtn = document.getElementById("theme-toggle-btn");
    const savedTheme = localStorage.getItem("skz-theme") || "light";

    // Применяем сохранённую тему на всех 5 страницах
    document.documentElement.setAttribute("data-theme", savedTheme);
    if (themeBtn) {
        themeBtn.textContent = savedTheme === "dark" ? "☀️ Светлая тема" : "🌙 Тёмная тема";

        themeBtn.addEventListener("click", () => {
            const current = document.documentElement.getAttribute("data-theme");
            const nextTheme = current === "dark" ? "light" : "dark";
            document.documentElement.setAttribute("data-theme", nextTheme);
            localStorage.setItem("skz-theme", nextTheme);
            themeBtn.textContent = nextTheme === "dark" ? "☀️ Светлая тема" : "🌙 Тёмная тема";
        });
    }

    // Мобильное меню-бургер
    const burgerBtn = document.getElementById("burger-btn");
    const navMenu = document.getElementById("main-nav");
    if (burgerBtn && navMenu) {
        burgerBtn.addEventListener("click", () => {
            navMenu.classList.toggle("nav--open");
        });
    }
}

export function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "notification-toast";
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
}
