import { showToast } from "./theme.js";

const products = [
    { id: 1, name: "Лайтстик Начимбон v2", price: 4500 },
    { id: 2, name: "Альбом ATE (Limited)", price: 2400 },
    { id: 3, name: "Набор фотокарт SKZOO", price: 850 },
    { id: 4, name: "Худи World Tour dominATE", price: 4900 },
    { id: 5, name: "Брелок-плюш Вольф Чан", price: 1300 }
];

let currentList = [...products];
let cart = JSON.parse(localStorage.getItem("skz-cart")) || [
    { id: 2, name: "Альбом ATE (Limited)", price: 2400, qty: 1 }
];

export function initMerchPage() {
    const catalogEl = document.getElementById("merch-catalog");
    const cartEl = document.getElementById("cart-list");
    const totalEl = document.getElementById("cart-total");
    if (!catalogEl || !cartEl) return;

    function saveAndRenderCart() {
        localStorage.setItem("skz-cart", JSON.stringify(cart));
        cartEl.innerHTML = "";
        let total = 0;

        if (cart.length === 0) {
            cartEl.innerHTML = "<li class='cart-list__item'>Корзина пока пуста</li>";
        }

        cart.forEach((item, index) => {
            total += item.price * item.qty;
            const li = document.createElement("li");
            li.className = "cart-list__item";
            li.innerHTML = `
                <span><strong>${item.name}</strong> — ${item.price} руб. × ${item.qty} шт.</span>
                <div>
                    <button type="button" class="btn" data-action="dec" data-idx="${index}">-</button>
                    <button type="button" class="btn" data-action="inc" data-idx="${index}">+</button>
                    <button type="button" class="btn btn--outline" data-action="del" data-idx="${index}">Удалить</button>
                </div>
            `;
            cartEl.appendChild(li);
        });
        totalEl.textContent = total;
    }

    function renderCatalog(list) {
        catalogEl.innerHTML = "";
        list.forEach((prod) => {
            const card = document.createElement("div");
            card.className = "product-card";
            card.innerHTML = `
                <h4>${prod.name}</h4>
                <p class="product-card__price">${prod.price} руб.</p>
                <button type="button" class="btn" data-add="${prod.id}">В корзину</button>
            `;
            catalogEl.appendChild(card);
        });
    }

    catalogEl.addEventListener("click", (e) => {
        const id = Number(e.target.dataset.add);
        if (!id) return;
        const prod = products.find((p) => p.id === id);
        const existing = cart.find((c) => c.id === id);
        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ ...prod, qty: 1 });
        }
        saveAndRenderCart();
        showToast(`Добавлено в корзину: ${prod.name}`);
    });

    cartEl.addEventListener("click", (e) => {
        const idx = Number(e.target.dataset.idx);
        const action = e.target.dataset.action;
        if (!action) return;

        if (action === "inc") cart[idx].qty += 1;
        if (action === "dec") {
            cart[idx].qty -= 1;
            if (cart[idx].qty <= 0) cart.splice(idx, 1);
        }
        if (action === "del") cart.splice(idx, 1);
        saveAndRenderCart();
    });

    document.getElementById("filter-btn")?.addEventListener("click", () => {
        const min = Number(document.getElementById("min-price").value) || 0;
        const max = Number(document.getElementById("max-price").value) || 999999;
        currentList = products.filter((p) => p.price >= min && p.price <= max);
        renderCatalog(currentList);
    });

    document.getElementById("reset-btn")?.addEventListener("click", () => {
        currentList = [...products];
        renderCatalog(currentList);
    });

    document.getElementById("sort-asc")?.addEventListener("click", () => {
        currentList.sort((a, b) => a.price - b.price);
        renderCatalog(currentList);
    });

    document.getElementById("sort-desc")?.addEventListener("click", () => {
        currentList.sort((a, b) => b.price - a.price);
        renderCatalog(currentList);
    });

    document.getElementById("clear-cart")?.addEventListener("click", () => {
        cart = [];
        saveAndRenderCart();
        showToast("Корзина очищена");
    });

    renderCatalog(currentList);
    saveAndRenderCart();
}
