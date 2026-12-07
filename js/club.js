import { showToast } from "./theme.js";

export function initClubPage() {
    const form = document.getElementById("stay-form");
    const captchaCodeEl = document.getElementById("captcha-code");
    const captchaInput = document.getElementById("captcha-input");
    const checkBtn = document.getElementById("captcha-check");
    const submitBtn = document.getElementById("form-submit");

    if (form && captchaCodeEl) {
        const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
        let code = "";
        for (let i = 0; i < 5; i++) {
            code += chars[Math.floor(Math.random() * chars.length)];
        }
        captchaCodeEl.textContent = code;

        checkBtn.addEventListener("click", () => {
            if (captchaInput.value.trim() === code) {
                submitBtn.disabled = false;
                showToast("✅ Проверка пройдена! Кнопка отправки активна.");
            } else {
                showToast("❌ Неверный код капчи, попробуйте снова.");
            }
        });

        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const userName = document.getElementById("stay-name").value;
            const bias = document.getElementById("stay-bias").value;
            showToast(`Добро пожаловать в фандом STAY, ${userName}! Биас: ${bias}`);
            form.reset();
            submitBtn.disabled = true;
        });
    }

    // Динамическое создание персонального треклиста (защита через textContent)
    const addTrackBtn = document.getElementById("add-track-btn");
    const trackInput = document.getElementById("track-input");
    const trackList = document.getElementById("custom-tracklist");

    if (addTrackBtn && trackInput && trackList) {
        addTrackBtn.addEventListener("click", () => {
            const title = trackInput.value.trim();
            if (!title) return;
            const li = document.createElement("li");
            li.textContent = title;
            trackList.appendChild(li);
            trackInput.value = "";
        });
    }
}
