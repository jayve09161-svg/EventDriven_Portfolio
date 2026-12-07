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

const previewDialog = document.getElementById("projectPreviewDialog");
const previewFrame = document.getElementById("projectPreviewFrame");
const previewTitle = document.getElementById("projectPreviewTitle");
const closePreviewButton = document.getElementById("closeProjectPreview");
const openFullPageLink = document.getElementById("openProjectFullPage");

if (previewDialog && previewFrame && previewTitle && closePreviewButton && openFullPageLink) {
    document.addEventListener("click", function(event) {
        if (!(event.target instanceof Element)) {
            return;
        }

        const projectLink = event.target.closest(".project-card .project-links a");
        if (
            !projectLink ||
            window.location.protocol === "file:" ||
            typeof previewDialog.showModal !== "function"
        ) {
            return;
        }

        event.preventDefault();

        const projectCard = projectLink.closest(".project-card");
        const heading = projectCard && projectCard.querySelector("h3");

        previewTitle.textContent = heading ? heading.textContent : "Project preview";
        previewFrame.title = previewTitle.textContent;
        previewFrame.src = projectLink.href;
        openFullPageLink.href = projectLink.href;
        previewDialog.showModal();
    });

    closePreviewButton.addEventListener("click", function() {
        previewDialog.close();
    });

    previewDialog.addEventListener("click", function(event) {
        if (event.target === previewDialog) {
            previewDialog.close();
        }
    });

    previewDialog.addEventListener("close", function() {
        previewFrame.removeAttribute("src");
    });
}