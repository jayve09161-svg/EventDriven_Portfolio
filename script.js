const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const category = button.dataset.category;

        // Move the "active" look to the clicked button
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });
        button.classList.add("active");

        // Show or hide each card
        projectCards.forEach(function(card) {
            if (category === "all" || card.dataset.category === category) {
                card.classList.remove("hidden-card");
            } else {
                card.classList.add("hidden-card");
            }
        });

    });

});