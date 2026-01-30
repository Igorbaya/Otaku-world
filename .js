// Smooth scroll (bouton hero)
const scrollBtn = document.getElementById("btn-hero");
if (scrollBtn) {
    scrollBtn.addEventListener("click", () => {
        document.querySelector("#about").scrollIntoView({ behavior: "smooth" });
    });
}

// Formulaire → confirmation
const form = document.getElementById("contact-form");
if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        document.getElementById("msg-confirm").textContent = "Message envoyé avec succès !";
    });
}
