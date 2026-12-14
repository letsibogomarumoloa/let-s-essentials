
/* =========================================================
   LET'S ESSENTIALS
   Main JavaScript
   File: assets/js/main.js
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    /* =====================================================
       1. PAGE LOADER
       ===================================================== */

    const pageLoader = document.getElementById("pageLoader");

    const hidePageLoader = () => {
        if (!pageLoader) return;

        pageLoader.classList.add("loaded");

        window.setTimeout(() => {
            pageLoader.style.display = "none";
        }, 800);
    };

    if (document.readyState === "complete") {
        hidePageLoader();
    } else {
        window.addEventListener("load", hidePageLoader, {
            once: true
        });

        // Fallback in case the load event takes too long.
        window.setTimeout(hidePageLoader, 3000);
    }


    /* =====================================================
       2. HEADER SCROLL EFFECT
       ===================================================== */

    const siteHeader = document.getElementById("siteHeader");

    const updateHeader = () => {
        if (!siteHeader) return;

        if (window.scrollY > 40) {
            siteHeader.classList.add("scrolled");
        } else {
            siteHeader.classList.remove("scrolled");
        }
    };

    updateHeader();

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });


    /* =====================================================
       3. MOBILE NAVIGATION
       ===================================================== */

    const mobileMenuToggle = document.getElementById(
        "mobileMenuToggle"
    );

    const mainNavigation = document.getElementById(
        "mainNavigation"
    );

    const closeMobileMenu = () => {
        if (!mobileMenuToggle || !mainNavigation) return;

        mobileMenuToggle.classList.remove("active");
        mainNavigation.classList.remove("active");

        document.body.classList.remove("menu-open");

        mobileMenuToggle.setAttribute(
            "aria-expanded",
            "false"
        );
    };

    const openMobileMenu = () => {
        if (!mobileMenuToggle || !mainNavigation) return;

        mobileMenuToggle.classList.add("active");
        mainNavigation.classList.add("active");

        document.body.classList.add("menu-open");

        mobileMenuToggle.setAttribute(
            "aria-expanded",
            "true"
        );
    };

    if (mobileMenuToggle && mainNavigation) {

        mobileMenuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        mobileMenuToggle.addEventListener("click", () => {
            const isOpen = mainNavigation.classList.contains(
                "active"
            );

            if (isOpen) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        });

        // Close navigation after selecting a link.
        mainNavigation.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMobileMenu);
        });

        // Close navigation with Escape.
        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                closeMobileMenu();
            }
        });

        // Close navigation when clicking outside it.
        document.addEventListener("click", event => {
            const clickedInsideNavigation =
                mainNavigation.contains(event.target);

            const clickedToggle =
                mobileMenuToggle.contains(event.target);

            if (
                !clickedInsideNavigation &&
                !clickedToggle
            ) {
                closeMobileMenu();
            }
        });

        // Reset mobile navigation when returning to desktop.
        window.addEventListener("resize", () => {
            if (window.innerWidth > 900) {
                closeMobileMenu();
            }
        });
    }


    /* =====================================================
       4. SCROLL REVEAL ANIMATIONS
       ===================================================== */

    const revealElements = document.querySelectorAll(
        ".reveal"
    );

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    } else if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    /* =====================================================
       5. HERO VIDEO CONTROLS
       ===================================================== */

    const heroVideo = document.getElementById("heroVideo");

    const heroVideoToggle = document.getElementById(
        "heroVideoToggle"
    );

    const videoToggleIcon = document.getElementById(
        "videoToggleIcon"
    );

    const updateVideoButton = isPlaying => {

        if (videoToggleIcon) {
            videoToggleIcon.textContent = isPlaying
                ? "Ⅱ"
                : "▶";
        }

        if (heroVideoToggle) {
            heroVideoToggle.setAttribute(
                "aria-label",
                isPlaying ? "Pause background video" : "Play background video"
            );

            heroVideoToggle.setAttribute(
                "aria-pressed",
                String(isPlaying)
            );
        }

    };

    if (heroVideo && heroVideoToggle) {

        heroVideoToggle.addEventListener("click", async () => {

            if (heroVideo.paused) {

                try {

                    await heroVideo.play();

                    updateVideoButton(true);

                } catch (error) {

                    console.warn(
                        "The hero video could not be played.",
                        error
                    );

                    updateVideoButton(false);

                }

            } else {

                heroVideo.pause();

                updateVideoButton(false);

            }

        });

        heroVideo.addEventListener("play", () => {
            updateVideoButton(true);
        });

        heroVideo.addEventListener("pause", () => {
            updateVideoButton(false);
        });

        updateVideoButton(!heroVideo.paused);

    }


    /* =====================================================
       6. BACKGROUND MUSIC CONTROLS
       ===================================================== */

    const musicToggle = document.getElementById(
        "musicToggle"
    );

    const musicToggleText = document.getElementById(
        "musicToggleText"
    );

    const backgroundMusic = document.getElementById(
        "backgroundMusic"
    );

    const updateMusicButton = isPlaying => {

        if (musicToggleText) {
            musicToggleText.textContent = isPlaying
                ? "Music On"
                : "Play Music";
        }

        if (musicToggle) {

            musicToggle.classList.toggle(
                "active",
                isPlaying
            );

            musicToggle.setAttribute(
                "aria-pressed",
                String(isPlaying)
            );

            musicToggle.setAttribute(
                "aria-label",
                isPlaying ? "Turn music off" : "Turn music on"
            );

        }

    };

    if (musicToggle && backgroundMusic) {

        backgroundMusic.volume = 0.35;

        musicToggle.addEventListener("click", async () => {

            if (backgroundMusic.paused) {

                try {

                    await backgroundMusic.play();

                    updateMusicButton(true);

                } catch (error) {

                    console.warn(
                        "Background music could not be played. Check the audio file path.",
                        error
                    );

                    updateMusicButton(false);

                }

            } else {

                backgroundMusic.pause();

                updateMusicButton(false);

            }

        });

        backgroundMusic.addEventListener("play", () => {
            updateMusicButton(true);
        });

        backgroundMusic.addEventListener("pause", () => {
            updateMusicButton(false);
        });

        updateMusicButton(!backgroundMusic.paused);

    }


    /* =====================================================
       7. AUTOMATIC COPYRIGHT YEAR
       ===================================================== */

    const currentYear = document.getElementById(
        "currentYear"
    );

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    /* =====================================================
       8. WHATSAPP LINKS
       ===================================================== */

    const whatsappLinks = document.querySelectorAll(
        ".whatsapp-link"
    );

    whatsappLinks.forEach(link => {

        link.setAttribute(
            "target",
            "_blank"
        );

        link.setAttribute(
            "rel",
            "noopener noreferrer"
        );

    });


    /* =====================================================
       9. EXTERNAL LINKS
       ===================================================== */

    document.querySelectorAll('a[target="_blank"]').forEach(
        link => {

            const existingRel = link.getAttribute("rel") || "";

            const relValues = new Set(
                existingRel.split(/\s+/).filter(Boolean)
            );

            relValues.add("noopener");
            relValues.add("noreferrer");

            link.setAttribute(
                "rel",
                Array.from(relValues).join(" ")
            );

        }
    );


    /* =====================================================
       10. CURRENT PAGE NAVIGATION STATE
       ===================================================== */

    const currentPage = window.location.pathname
        .split("/")
        .pop() || "index.html";

    document.querySelectorAll(
        ".main-navigation a"
    ).forEach(link => {

        const linkPage = link.getAttribute("href");

        if (!linkPage) return;

        const cleanLinkPage = linkPage
            .split("?")[0]
            .split("#")[0];

        if (cleanLinkPage === currentPage) {

            link.classList.add("active");

            link.setAttribute(
                "aria-current",
                "page"
            );

        }

    });


    /* =====================================================
       11. IMAGE LOADING FALLBACK
       ===================================================== */

    document.querySelectorAll("img").forEach(image => {

        image.addEventListener("error", () => {

            image.classList.add("image-unavailable");

            image.setAttribute(
                "data-image-error",
                "true"
            );

        }, {
            once: true
        });

    });


    /* =====================================================
       12. CONSOLE BRANDING
       ===================================================== */

    console.info(
        "%cLET'S ESSENTIALS",
        "font-size: 18px; font-weight: bold; letter-spacing: 4px;"
    );

    console.info(
        "Premium care. Essential excellence."
    );

});
