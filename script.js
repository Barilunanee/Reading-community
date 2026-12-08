

        // MOBILE NAVIGATION MENU

        const menuToggle = document.getElementById("menu-toggle");
        const navLinks = document.getElementById("nav-links");

        menuToggle.addEventListener("click", function () {

            navLinks.classList.toggle("active");

            const isOpen = navLinks.classList.contains("active");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.textContent = isOpen ? "✕" : "☰";

        });


        // CLOSE MOBILE MENU WHEN A LINK IS CLICKED

        const navigationLinks = navLinks.querySelectorAll("a");

        navigationLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");

                menuToggle.textContent = "☰";

                menuToggle.setAttribute("aria-expanded", "false");

            });

        });


        // READ MORE / READ LESS FUNCTIONALITY

        const readButtons = document.querySelectorAll(".read-toggle");

        readButtons.forEach(function (button) {

            button.addEventListener("click", function () {

                // Get the ID of the hidden content
                const targetId = button.getAttribute("data-target");

                // Find the content using its ID
                const content = document.getElementById(targetId);

                // Expand or collapse the content
                content.classList.toggle("show");

                // Change the button text
                if (content.classList.contains("show")) {

                    button.textContent = "Read Less −";

                } else {

                    button.textContent = "Read More +";

                }

            });

        });


        // MEMBERSHIP FORM VALIDATION

        const membershipForm = document.getElementById("membership-form");

        const formMessage = document.getElementById("form-message");

        membershipForm.addEventListener("submit", function (event) {

            // Prevent the page from refreshing
            event.preventDefault();

            // Collect the form values
            const name = document.getElementById("member-name").value.trim();

            const email = document.getElementById("member-email").value.trim();

            const interest = document.getElementById("member-interest").value.trim();

            // Check that all fields contain information
            if (name === "" || email === "" || interest === "") {

                formMessage.textContent = "Please fill in all fields.";

                return;

            }

            // Display a confirmation message
            formMessage.textContent =
                "Thank you, " + name +
                "! Your membership request has been received.";

            // Clear the form
            membershipForm.reset();

        });


        // 4. AUTOMATICALLY UPDATE THE FOOTER YEAR

        document.getElementById("year").textContent =
            new Date().getFullYear();

    
