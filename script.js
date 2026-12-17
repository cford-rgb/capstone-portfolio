
// ========================================
// 1. MOBILE NAVIGATION
// ========================================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    // Close the menu after selecting a navigation link.
    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );
        });

    });

    // Close the menu when Escape is pressed.
    document.addEventListener("keydown", event => {

        if (event.key === "Escape" &&
            navLinks.classList.contains("open")) {

            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

            menuToggle.focus();
        }

    });
}


// ========================================
// 2. PROJECT FILTER - DOM MANIPULATION
// ========================================

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".projects-grid .project-card");
const filterStatus = document.querySelector("#filter-status");

if (filterButtons.length > 0 && projectCards.length > 0) {

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedCategory = button.dataset.filter;
            let visibleCount = 0;

            // Update selected filter button.
            filterButtons.forEach(filterButton => {

                const isSelected = filterButton === button;

                filterButton.classList.toggle("active", isSelected);

                filterButton.setAttribute(
                    "aria-pressed",
                    String(isSelected)
                );

            });

            // Show or hide project cards.
            projectCards.forEach(card => {

                const category = card.dataset.category;

                const shouldShow =
                    selectedCategory === "all" ||
                    category === selectedCategory;

                card.hidden = !shouldShow;

                if (shouldShow) {
                    visibleCount++;
                }

            });

            // Announce the updated results to screen readers.
            if (filterStatus) {

                filterStatus.textContent =
                    `Showing ${visibleCount} ${
                        visibleCount === 1 ? "project" : "projects"
                    }.`;

            }

        });

    });

}


// ========================================
// 3. CONTACT FORM VALIDATION
// ========================================

const contactForm = document.querySelector("#contact-form");

if (contactForm) {

    const fields = [
        {
            id: "name",
            errorId: "name-error",
            label: "Name"
        },
        {
            id: "email",
            errorId: "email-error",
            label: "Email address"
        },
        {
            id: "subject",
            errorId: "subject-error",
            label: "Subject"
        },
        {
            id: "message",
            errorId: "message-error",
            label: "Message"
        }
    ];

    const status = document.querySelector("#form-status");

    function showError(field, message) {

        const input = document.getElementById(field.id);
        const error = document.getElementById(field.errorId);

        input.setAttribute("aria-invalid", "true");

        error.textContent = message;
    }

    function clearError(field) {

        const input = document.getElementById(field.id);
        const error = document.getElementById(field.errorId);

        input.removeAttribute("aria-invalid");

        error.textContent = "";
    }

    function validateField(field) {

        const input = document.getElementById(field.id);
        const value = input.value.trim();

        clearError(field);

        if (!value) {

            showError(field, `${field.label} is required.`);
            return false;

        }

        if (field.id === "name" && value.length < 2) {

            showError(field, "Please enter at least 2 characters.");
            return false;

        }

        if (field.id === "email") {

            if (!input.validity.valid) {

                showError(field, "Please enter a valid email address.");
                return false;

            }

        }

        if (field.id === "subject" && value.length < 3) {

            showError(field, "Subject must contain at least 3 characters.");
            return false;

        }

        if (field.id === "message" && value.length < 10) {

            showError(field, "Message must contain at least 10 characters.");
            return false;

        }

        return true;
    }

    // Clear an error when the user edits a field.
    fields.forEach(field => {

        const input = document.getElementById(field.id);

        input.addEventListener("input", () => {

            if (input.getAttribute("aria-invalid") === "true") {
                validateField(field);
            }

            status.textContent = "";
            status.className = "";

        });

    });

    // Validate the complete form.
    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        status.textContent = "";
        status.className = "";

        let formIsValid = true;
        let firstInvalidField = null;

        fields.forEach(field => {

            const isValid = validateField(field);

            if (!isValid) {

                formIsValid = false;

                if (!firstInvalidField) {
                    firstInvalidField =
                        document.getElementById(field.id);
                }

            }

        });

        // Stop submission if any field is invalid.
        if (!formIsValid) {

            status.textContent =
                "Please correct the highlighted fields.";

            status.classList.add("error");

            firstInvalidField.focus();

            return;
        }

        // Prepare an email using the visitor's email application.
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const recipient = "alex.morgan@example.com";

        const emailSubject = encodeURIComponent(subject);

        const emailBody = encodeURIComponent(
            `Name: ${name}\n` +
            `Email: ${email}\n\n` +
            `Message:\n${message}`
        );

        const mailtoLink =
            `mailto:${recipient}?subject=${emailSubject}&body=${emailBody}`;

        status.textContent =
            "Your details are valid. Opening your email application to send the message.";

        status.classList.add("success");

        window.location.href = mailtoLink;

    });

}
