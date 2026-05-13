const filterButtons = document.querySelectorAll("[data-filter]");
const menuItems = document.querySelectorAll("[data-category]");

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const category = button.dataset.filter;

        filterButtons.forEach((filterButton) => {
            filterButton.classList.toggle("is-active", filterButton === button);
        });

        menuItems.forEach((item) => {
            const shouldShow = category === "all" || item.dataset.category === category;
            item.classList.toggle("is-hidden", !shouldShow);
        });
    });
});
