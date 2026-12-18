"use strict";

const form = document.querySelector("#estimate-form");
const length = document.querySelector("#length");
const lengthValue = document.querySelector("#length-value");
const finish = document.querySelector("#finish");
const price = document.querySelector("#price");
const copyStatus = document.querySelector("#copy-status");
const estimateText = document.querySelector("#estimate-text");

const materials = { laminate: 56000, enamel: 72000, veneer: 91000 };
const layouts = {
    straight: { label: "Прямая", extra: 0 },
    corner: { label: "Угловая", extra: 26000 },
    island: { label: "С островом", extra: 61000 }
};
const rubles = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 });
const meters = new Intl.NumberFormat("ru-RU", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1
});

function updateEstimate() {
    const layout = layouts[form.elements.layout.value];
    const amount = length.valueAsNumber * materials[finish.value] + layout.extra;
    const upper = Math.ceil(amount * 1.2 / 1000) * 1000;
    lengthValue.value = `${meters.format(length.valueAsNumber)} м`;
    price.value = `${rubles.format(amount)}–${rubles.format(upper)} ₽`;
    copyStatus.textContent = "";
    estimateText.hidden = true;
}

form.addEventListener("input", updateEstimate);
form.addEventListener("submit", (event) => event.preventDefault());

for (const link of document.querySelectorAll("[data-finish]")) {
    link.addEventListener("click", () => {
        finish.value = link.dataset.finish;
        updateEstimate();
    });
}

document.querySelector("#copy").addEventListener("click", async () => {
    const selected = layouts[form.elements.layout.value];
    const summary = [
        "Тихая форма — демо-расчёт кухни",
        `Планировка — ${selected.label.toLowerCase()}`,
        `Длина вдоль стен — ${lengthValue.value}`,
        `Фасады — ${finish.selectedOptions[0].textContent}`,
        `Условная стоимость — ${price.value} без техники и монтажа`
    ].join("\n");

    try {
        await navigator.clipboard.writeText(summary);
        copyStatus.textContent = "Расчёт скопирован.";
    } catch {
        estimateText.value = summary;
        estimateText.hidden = false;
        estimateText.focus();
        estimateText.select();
        copyStatus.textContent = "Текст выделен и готов к копированию.";
    }
});

updateEstimate();
