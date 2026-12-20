// ======================================
// NOVA BANK - INTERAÇÕES
// ======================================
document.addEventListener("DOMContentLoaded", () => {
    const card = document.querySelector(".bank-card");
    const cardLabel = document.getElementById("cardLabel");
    const backCardName = document.getElementById("backCardName");
    const themeButtons = document.querySelectorAll("[data-card-theme]");
    const themes = ["black", "gold", "classic"];
    const themeNames = {
        black: "NOVA BLACK — CARTÃO CONCEITUAL",
        gold: "NOVA GOLD — CARTÃO CONCEITUAL",
        classic: "NOVA CLÁSSICO — CARTÃO CONCEITUAL"
    };
    const shortThemeNames = {
        black: "NOVA BLACK",
        gold: "NOVA GOLD",
        classic: "NOVA CLÁSSICO"
    };

    function setTheme(theme) {
        if (!themes.includes(theme) || !card) return;
        card.dataset.theme = theme;
        if (cardLabel) cardLabel.textContent = themeNames[theme];
        if (backCardName) backCardName.textContent = shortThemeNames[theme];
        themeButtons.forEach(button => {
            const active = button.dataset.cardTheme === theme;
            button.classList.toggle("active", active);
            button.setAttribute("aria-pressed", String(active));
        });
    }

    function flipCard() {
        if (!card) return;
        card.classList.toggle("is-back");
        card.setAttribute(
            "aria-label",
            card.classList.contains("is-back")
                ? "Verso do cartão. Clique para voltar à frente."
                : "Frente do cartão. Clique para mostrar o verso."
        );
    }

    if (card) {
        setTheme("black");
        card.addEventListener("click", flipCard);
        card.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                flipCard();
            }
        });
    }

    themeButtons.forEach(button => {
        button.addEventListener("click", event => {
            event.stopPropagation();
            setTheme(button.dataset.cardTheme);
        });
    });

    // Login demonstrativo: abre e fecha a janela, sem autenticação real.
    const overlay = document.getElementById("loginOverlay");
    const openLogin = document.getElementById("openLogin");
    const closeLogin = document.getElementById("closeLogin");
    const loginForm = document.getElementById("loginForm");
    const feedback = document.getElementById("loginFeedback");

    function showLogin() {
        if (!overlay) return;
        overlay.classList.add("open");
        overlay.setAttribute("aria-hidden", "false");
        document.body.classList.add("login-open");
        document.getElementById("loginEmail")?.focus();
    }

    function hideLogin() {
        if (!overlay) return;
        overlay.classList.remove("open");
        overlay.setAttribute("aria-hidden", "true");
        document.body.classList.remove("login-open");
    }

    openLogin?.addEventListener("click", showLogin);
    closeLogin?.addEventListener("click", hideLogin);
    overlay?.addEventListener("click", event => {
        if (event.target === overlay) hideLogin();
    });
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") hideLogin();
    });

    loginForm?.addEventListener("submit", event => {
        event.preventDefault();
        if (feedback) {
            feedback.textContent = "Login demonstrativo: a autenticação ainda não está conectada.";
        }
    });

    // Animações de entrada das seções.
    const sections = document.querySelectorAll(
        ".detail-card, .benefit, .limit-panel, .security-section, .faq-section"
    );

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        sections.forEach(section => {
            section.classList.add("reveal");
            observer.observe(section);
        });
    }

    console.log("NOVA BANK iniciado com sucesso!");
});
