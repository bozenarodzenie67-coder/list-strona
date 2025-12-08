document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("modal");
    const closeBtn = document.getElementById("closeModal");

    // Modal pokazuje się od razu przy wejściu
    modal.style.display = "flex";

    // Zamknięcie modala
    closeBtn.addEventListener("click", () => {
        modal.style.display = "none";
    });
});