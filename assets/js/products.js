
/* =========================================================
   LET'S ESSENTIALS
   Products JavaScript
   File: assets/js/products.js
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    /* =====================================================
       1. CONFIGURATION
       ===================================================== */

    const WHATSAPP_NUMBER = "26777044869";

    const productFilters = document.querySelectorAll(
        ".product-filter"
    );

    const productCards = document.querySelectorAll(
        ".product-card"
    );

    const productSearch = document.getElementById(
        "productSearch"
    );

    const resultCount = document.getElementById(
        "productResultCount"
    );

    const emptyMessage = document.getElementById(
        "noProductsFound"
    );


    /* =====================================================
       2. HELPER FUNCTIONS
       ===================================================== */

    const normalize = value => {
        return String(value || "")
            .trim()
            .toLowerCase()
            .replace(/\s+/g, "-");
    };

    const getActiveFilter = () => {

        const activeButton = document.querySelector(
            ".product-filter.active"
        );

        return activeButton
            ? normalize(activeButton.dataset.filter)
            : "all";

    };

    const updateProductCount = count => {

        if (!resultCount) return;

        resultCount.textContent =
            `${count} ${count === 1 ? "product" : "products"} found`;

    };


    /* =====================================================
       3. PRODUCT FILTERING AND SEARCH
       ===================================================== */

    const filterProducts = () => {

        const activeFilter = getActiveFilter();

        const searchTerm = productSearch
            ? productSearch.value.trim().toLowerCase()
            : "";

        let visibleCount = 0;

        productCards.forEach(card => {

            const categories = (
                card.dataset.category || ""
            )
                .split(",")
                .map(normalize);

            const matchesCategory =
                activeFilter === "all" ||
                activeFilter === "*" ||
                categories.includes(activeFilter);

            const matchesSearch = card.textContent
                .toLowerCase()
                .includes(searchTerm);

            const shouldShow =
                matchesCategory && matchesSearch;

            card.hidden = !shouldShow;

            card.setAttribute(
                "aria-hidden",
                String(!shouldShow)
            );

            if (shouldShow) {
                visibleCount++;
            }

        });

        updateProductCount(visibleCount);

        if (emptyMessage) {
            emptyMessage.hidden = visibleCount !== 0;
        }

    };


    /* =====================================================
       4. PRODUCT CATEGORY FILTER BUTTONS
       ===================================================== */

    productFilters.forEach(button => {

        button.addEventListener("click", () => {

            const selectedFilter = normalize(
                button.dataset.filter
            );

            if (!selectedFilter) return;

            productFilters.forEach(filterButton => {

                const isActive =
                    filterButton === button;

                filterButton.classList.toggle(
                    "active",
                    isActive
                );

                filterButton.setAttribute(
                    "aria-pressed",
                    String(isActive)
                );

            });

            filterProducts();

        });

    });


    /* =====================================================
       5. PRODUCT SEARCH
       ===================================================== */

    if (productSearch) {

        productSearch.addEventListener(
            "input",
            filterProducts
        );

    }


    /* =====================================================
       6. CLEAR SEARCH
       ===================================================== */

    const clearSearchButton = document.getElementById(
        "clearProductSearch"
    );

    if (clearSearchButton && productSearch) {

        clearSearchButton.addEventListener("click", () => {

            productSearch.value = "";

            filterProducts();

            productSearch.focus();

        });

    }


    /* =====================================================
       7. PRODUCT ENQUIRY MODAL
       ===================================================== */

    const enquiryModal = document.querySelector(
        ".product-enquiry-modal"
    );

    const enquiryForm = document.getElementById(
        "productEnquiryForm"
    );

    const enquiryProductName = document.getElementById(
        "enquiryProductName"
    );

    const enquiryProductInput = document.getElementById(
        "enquiryProduct"
    );

    const closeModalButtons = document.querySelectorAll(
        "[data-close-product-modal]"
    );

    let lastFocusedElement = null;

    const openEnquiryModal = productName => {

        if (!enquiryModal) return;

        lastFocusedElement = document.activeElement;

        if (enquiryProductName) {
            enquiryProductName.textContent = productName;
        }

        if (enquiryProductInput) {
            enquiryProductInput.value = productName;
        }

        enquiryModal.classList.add("active");

        enquiryModal.setAttribute(
            "aria-hidden",
            "false"
        );

        document.body.classList.add(
            "product-modal-open"
        );

        const firstInput = enquiryModal.querySelector(
            "input:not([type='hidden']), textarea, select, button"
        );

        if (firstInput) {
            window.setTimeout(() => firstInput.focus(), 100);
        }

    };

    const closeEnquiryModal = () => {

        if (!enquiryModal) return;

        enquiryModal.classList.remove("active");

        enquiryModal.setAttribute(
            "aria-hidden",
            "true"
        );

        document.body.classList.remove(
            "product-modal-open"
        );

        if (
            lastFocusedElement &&
            typeof lastFocusedElement.focus === "function"
        ) {
            lastFocusedElement.focus();
        }

    };


    /* =====================================================
       8. OPEN MODAL FROM PRODUCT CARDS
       ===================================================== */

    document.querySelectorAll(
        "[data-product-enquiry]"
    ).forEach(button => {

        button.addEventListener("click", () => {

            const card = button.closest(".product-card");

            const productName =
                button.dataset.productEnquiry ||
                card?.dataset.productName ||
                card?.querySelector("h3")?.textContent.trim() ||
                "Product enquiry";

            openEnquiryModal(productName);

        });

    });


    /* =====================================================
       9. CLOSE MODAL
       ===================================================== */

    closeModalButtons.forEach(button => {

        button.addEventListener(
            "click",
            closeEnquiryModal
        );

    });

    if (enquiryModal) {

        enquiryModal.addEventListener("click", event => {

            if (event.target === enquiryModal) {
                closeEnquiryModal();
            }

        });

        document.addEventListener("keydown", event => {

            if (
                event.key === "Escape" &&
                enquiryModal.classList.contains("active")
            ) {
                closeEnquiryModal();
            }

        });

    }


    /* =====================================================
       10. PRODUCT ENQUIRY FORM
       ===================================================== */

    if (enquiryForm) {

        enquiryForm.addEventListener("submit", event => {

            event.preventDefault();

            if (!enquiryForm.reportValidity()) {
                return;
            }

            const formData = new FormData(enquiryForm);

            const productName =
                formData.get("product") ||
                enquiryProductInput?.value ||
                "Product enquiry";

            const customerName =
                formData.get("name") || "";

            const phone =
                formData.get("phone") || "";

            const quantity =
                formData.get("quantity") || "1";

            const message =
                formData.get("message") || "";

            const whatsappMessage = [
                "HELLO LET'S ESSENTIALS",
                "",
                "I would like to enquire about a product.",
                "",
                `Product: ${productName}`,
                `Name: ${customerName}`,
                `Phone: ${phone}`,
                `Quantity: ${quantity}`,
                `Additional details: ${message}`,
                "",
                "Please assist me with availability and pricing.",
                "",
                "Thank you."
            ].join("\n");

            const whatsappURL =
                `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

            window.open(
                whatsappURL,
                "_blank",
                "noopener,noreferrer"
            );

            closeEnquiryModal();

        });

    }


    /* =====================================================
       11. DIRECT WHATSAPP PRODUCT ENQUIRIES
       ===================================================== */

    document.querySelectorAll(
        "[data-whatsapp-product]"
    ).forEach(button => {

        button.addEventListener("click", () => {

            const productName =
                button.dataset.whatsappProduct ||
                "Product enquiry";

            const message = [
                "Hello Let's Essentials!",
                "",
                `I am interested in: ${productName}.`,
                "",
                "Please share more information about its availability and price.",
                "",
                "Thank you."
            ].join("\n");

            const whatsappURL =
                `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

            window.open(
                whatsappURL,
                "_blank",
                "noopener,noreferrer"
            );

        });

    });


    /* =====================================================
       12. INITIALIZE PRODUCT CATALOGUE
       ===================================================== */

    productFilters.forEach(button => {

        const isActive = button.classList.contains("active");

        button.setAttribute(
            "aria-pressed",
            String(isActive)
        );

    });

    filterProducts();


    /* =====================================================
       13. CONSOLE BRANDING
       ===================================================== */

    console.info(
        "%cLET'S ESSENTIALS — PRODUCTS",
        "font-size: 15px; font-weight: bold; letter-spacing: 3px;"
    );

});
