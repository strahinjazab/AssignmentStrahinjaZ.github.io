// Gallery scripting //

const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach(button => {
    button.addEventListener("click", () =>{
        const category = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        galleryItems.forEach(item => {
            if(category == "all" ||
                item.dataset.category == category) {
                    item.classList.remove("is-hidden");
                } else {
                    item.classList.add("is-hidden");
                }
        });
    });
});