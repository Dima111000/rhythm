// Підключення функціоналу "Чертоги Фрілансера"
import { isMobile } from "./functions.js";
// Підключення списку активних модулів
import { flsModules } from "./modules.js";

window.addEventListener("DOMContentLoaded", documentLoad);

function documentLoad() {
    setCurrentYear();
}

function setCurrentYear() {
    const yearSpan = document.getElementById("currentYear");
    const year = new Date().getFullYear();

    yearSpan.insertAdjacentText("beforebegin", String(year));

    yearSpan.remove();
}
