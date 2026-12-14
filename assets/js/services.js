
/* =========================================================
   LET'S ESSENTIALS
   Services JavaScript
   File: assets/js/services.js
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    /* =====================================================
       1. ELEMENT SELECTION
       ===================================================== */

    const serviceFilters = document.querySelector(
        ".service-filters"
    );

    const filterButtons = document.querySelectorAll(
        ".service-filter"
    );

    const serviceCards = document.querySelectorAll(
        ".service-card"
    );

    const serviceCategories = document.querySelectorAll(
        ".service-category"
    );

    if (
        !serviceFilters &&
        filterButtons.length === 0 &&
        serviceCards.length === 0
    ) {
        return;
    }


    /* =====================================================
       2. SERVICE FILTERING
       ===================================================== */

    const normalizeCategory = value => {
        return String(value || "")
            .trim()
            .toLowerCase()
            .replace(/\s+/g, "-");
    };

    const cardMatchesFilter = (card, selectedFilter) => {

        if (
            selectedFilter === "all" ||
            selectedFilter === "*"
        ) {
            return true;
        }

        const cardCategories = (
            card.dataset.category || ""
        )
            .split(",")
            .map(category => normalizeCategory(category));

        return cardCategories.includes(selectedFilter);

    };

    const filterServices = selectedFilter => {

        const filter = normalizeCategory(selectedFilter);

        serviceCards.forEach(card => {

            const shouldShow = cardMatchesFilter(
                card,
                filter
            );

            card.hidden = !shouldShow;

            card.setAttribute(
                "aria-hidden",
                String(!shouldShow)
            );

        });

        // Hide category sections when they contain no visible cards.
        serviceCategories.forEach(section => {

            const sectionCards = Array.from(
                section.querySelectorAll(".service-card")
            );

            const hasVisibleCards = sectionCards.some(
                card => !card.hidden
            );

            section.hidden = !hasVisibleCards;

        });

        // Update active filter button.
        filterButtons.forEach(button => {

            const buttonFilter = normalizeCategory(
                button.dataset.filter
            );

            const isActive = buttonFilter === filter;

            button.classList.toggle(
                "active",
                isActive
            );

            button.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });

        // Update result count, if the HTML includes it.
        const resultCount = document.getElementById(
            "serviceResultCount"
        );

        if (resultCount) {

            const visibleCount = Array.from(
                serviceCards
            ).filter(card => !card.hidden).length;

            resultCount.textContent =
                `${visibleCount} ${visibleCount === 1 ? "service" : "services"} found`;

        }

        // Show an empty-state message if one exists.
        const emptyMessage = document.getElementById(
            "noServicesFound"
        );

        if (emptyMessage) {

            const visibleCount = Array.from(
                serviceCards
            ).filter(card => !card.hidden).length;

            emptyMessage.hidden = visibleCount !== 0;

        }

    };


    /* =====================================================
       3. FILTER BUTTON EVENTS
       ===================================================== */

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedFilter = button.dataset.filter;

            if (!selectedFilter) return;

            filterServices(selectedFilter);

        });

    });


    /* =====================================================
       4. INITIAL FILTER STATE
       ===================================================== */

    const initiallyActiveButton = document.querySelector(
        ".service-filter.active"
    );

    const initialFilter = initiallyActiveButton
        ? initiallyActiveButton.dataset.filter || "all"
        : "all";

    filterServices(initialFilter);


    /* =====================================================
       5. SERVICE CATEGORY NAVIGATION
       ===================================================== */

    document.querySelectorAll(
        "[data-service-target]"
    ).forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.dataset.serviceTarget;

            if (!targetId) return;

            const targetSection = document.getElementById(
                targetId
            );

            if (!targetSection) return;

            event.preventDefault();

            // Make sure the target section is visible.
            targetSection.hidden = false;

            targetSection.scrollIntoView({
                behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches ? "auto" : "smooth",
                block: "start"
            });

        });

    });


    /* =====================================================
       6. SERVICE CARD INTERACTIONS
       ===================================================== */

    serviceCards.forEach(card => {

        card.addEventListener("click", event => {

            const clickedElement = event.target;

            if (
                clickedElement.closest("a") ||
                clickedElement.closest("button")
            ) {
                return;
            }

            const bookingLink = card.querySelector(
                'a[href*="booking.html"]'
            );

            if (bookingLink) {
                window.location.href = bookingLink.href;
            }

        });

    });


    /* =====================================================
       7. BOOKING LINK SERVICE DETAILS
       ===================================================== */

    document.querySelectorAll(
        ".service-card a[href*='booking.html']"
    ).forEach(link => {

        link.addEventListener("click", () => {

            const card = link.closest(".service-card");

            if (!card) return;

            const serviceName = card.querySelector(
                ".service-card-title, h3"
            );

            if (serviceName) {

                link.setAttribute(
                    "aria-label",
                    `Book ${serviceName.textContent.trim()}`
                );

            }

        });

    });


    /* =====================================================
       8. SERVICE SEARCH
       ===================================================== */

    const serviceSearch = document.getElementById(
        "serviceSearch"
    );

    if (serviceSearch) {

        serviceSearch.addEventListener("input", () => {

            const searchTerm = serviceSearch.value
                .trim()
                .toLowerCase();

            let visibleCount = 0;

            serviceCards.forEach(card => {

                const searchableText = card.textContent
                    .toLowerCase();

                const matchesSearch =
                    searchableText.includes(searchTerm);

                const activeFilterButton =
                    document.querySelector(
                        ".service-filter.active"
                    );

                const activeFilter = activeFilterButton
                    ? normalizeCategory(
                        activeFilterButton.dataset.filter
                    )
                    : "all";

                const matchesFilter = cardMatchesFilter(
                    card,
                    activeFilter
                );

                const shouldShow =
                    matchesSearch && matchesFilter;

                card.hidden = !shouldShow;

                card.setAttribute(
                    "aria-hidden",
                    String(!shouldShow)
                );

                if (shouldShow) {
                    visibleCount++;
                }

            });

            serviceCategories.forEach(section => {

                const sectionCards = Array.from(
                    section.querySelectorAll(".service-card")
                );

                section.hidden = !sectionCards.some(
                    card => !card.hidden
                );

            });

            const resultCount = document.getElementById(
                "serviceResultCount"
            );

            if (resultCount) {

                resultCount.textContent =
                    `${visibleCount} ${visibleCount === 1 ? "service" : "services"} found`;

            }

            const emptyMessage = document.getElementById(
                "noServicesFound"
            );

            if (emptyMessage) {
                emptyMessage.hidden = visibleCount !== 0;
            }

        });

    }


    /* =====================================================
       9. CLEAR SEARCH
       ===================================================== */

    const clearSearchButton = document.getElementById(
        "clearServiceSearch"
    );

    if (clearSearchButton && serviceSearch) {

        clearSearchButton.addEventListener("click", () => {

            serviceSearch.value = "";

            serviceSearch.dispatchEvent(
                new Event("input", {
                    bubbles: true
                })
            );

            serviceSearch.focus();

        });

    }


    /* =====================================================
       10. SERVICE BOOKING SHORTCUTS
       ===================================================== */

    document.querySelectorAll(
        "[data-book-service]"
    ).forEach(button => {

        button.addEventListener("click", () => {

            const service = button.dataset.bookService;

            if (!service) return;

            const bookingUrl = new URL(
                "booking.html",
                window.location.href
            );

            bookingUrl.searchParams.set(
                "service",
                service
            );

            window.location.href = bookingUrl.href;

        });

    });


    /* =====================================================
       11. INITIALIZE SERVICE PAGE
       ===================================================== */

    console.info(
        "%cLET'S ESSENTIALS — SERVICES",
        "font-size: 15px; font-weight: bold; letter-spacing: 3px;"
    );

});
