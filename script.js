const phoneNumber = "27693552206";

const makeWhatsAppUrl = (message) => {
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
};

const openWhatsAppOrder = (item = "Noodlisious order") => {
    const message = `Hello, I would like to place an order from Noodlisious: ${item}.`;
    window.open(makeWhatsAppUrl(message), "_blank", "noopener");
};

const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");

const setHeaderState = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
        const isOpen = document.body.classList.toggle("nav-open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
        navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            document.body.classList.remove("nav-open");
            navToggle.setAttribute("aria-expanded", "false");
            navToggle.setAttribute("aria-label", "Open menu");
        });
    });
}

document.querySelectorAll("[data-order]").forEach((button) => {
    button.addEventListener("click", () => {
        openWhatsAppOrder(button.dataset.order);
    });
});

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach((element) => revealObserver.observe(element));
} else {
    revealElements.forEach((element) => element.classList.add("is-visible"));
}

const orderForm = document.querySelector("[data-order-form]");

if (orderForm) {
    orderForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const data = new FormData(orderForm);
        const dish = data.get("dish");
        const quantity = data.get("quantity") || "1";
        const collection = data.get("collection");
        const name = data.get("name");
        const notes = data.get("notes");

        const message = [
            "Hello, I would like to place an order from Noodlisious.",
            `Dish: ${dish}`,
            `Quantity: ${quantity}`,
            `Collection: ${collection}`,
            name ? `Name: ${name}` : "",
            notes ? `Notes: ${notes}` : ""
        ].filter(Boolean).join("\n");

        window.open(makeWhatsAppUrl(message), "_blank", "noopener");
    });
}
