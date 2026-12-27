/* =====================================================
   FLUENT FLOW | MAIN JAVASCRIPT
   Main Website Controller
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";


    /* =================================================
       01. SELECTORS
    ================================================= */

    const header = document.getElementById("header");

    const menuToggle = document.getElementById("menuToggle");

    const navigation = document.getElementById("navigation");

    const backToTop = document.getElementById("backToTop");

    const notificationContainer =
        document.getElementById("notificationContainer");


    /* =================================================
       02. NOTIFICATION SYSTEM
    ================================================= */

    window.showNotification = function (
        message,
        type = "success",
        duration = 3500
    ) {

        if (!notificationContainer) return;

        const notification = document.createElement("div");

        notification.className = `notification ${type}`;

        const icon = document.createElement("i");

        icon.className =
            type === "success"
                ? "fa-solid fa-circle-check"
                : type === "error"
                    ? "fa-solid fa-circle-exclamation"
                    : "fa-solid fa-circle-info";

        const text = document.createElement("span");

        text.textContent = message;

        notification.append(icon, text);

        notification.style.display = "flex";

        notification.style.alignItems = "center";

        notification.style.gap = "12px";

        notificationContainer.appendChild(notification);

        setTimeout(() => {

            notification.style.opacity = "0";

            notification.style.transform = "translateX(30px)";

            notification.style.transition = ".4s ease";

            setTimeout(() => notification.remove(), 400);

        }, duration);

    };


    /* =================================================
       03. MOBILE NAVIGATION
    ================================================= */

    function closeMobileMenu() {

        if (!menuToggle || !navigation) return;

        menuToggle.classList.remove("active");

        navigation.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        document.body.classList.remove("no-scroll");

    }


    if (menuToggle && navigation) {

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", () => {

            const isOpen =
                navigation.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            document.body.classList.toggle(
                "no-scroll",
                isOpen
            );

        });


        navigation.querySelectorAll(".nav-link").forEach(link => {

            link.addEventListener("click", closeMobileMenu);

        });


        document.addEventListener("click", event => {

            if (
                navigation.classList.contains("active") &&
                !navigation.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {

                closeMobileMenu();

            }

        });


        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {

                closeMobileMenu();

            }

        });

    }


    /* =================================================
       04. HEADER SCROLL EFFECT
    ================================================= */

    function updateHeader() {

        if (!header) return;

        header.classList.toggle(
            "scrolled",
            window.scrollY > 50
        );

    }


    /* =================================================
       05. BACK TO TOP
    ================================================= */

    function updateBackToTop() {

        if (!backToTop) return;

        backToTop.classList.toggle(
            "show",
            window.scrollY > 450
        );

    }


    if (backToTop) {

        backToTop.addEventListener("click", () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        });

    }


    /* =================================================
       06. SCROLL EVENTS
    ================================================= */

    let scrollScheduled = false;

    window.addEventListener("scroll", () => {

        if (scrollScheduled) return;

        scrollScheduled = true;

        requestAnimationFrame(() => {

            updateHeader();

            updateBackToTop();

            updateActiveNavigation();

            scrollScheduled = false;

        });

    }, { passive: true });


    updateHeader();

    updateBackToTop();


    /* =================================================
       07. REVEAL ANIMATIONS
    ================================================= */

    const revealElements =
        document.querySelectorAll(".reveal");


    if ("IntersectionObserver" in window) {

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


    /* =================================================
       08. STATISTICS COUNTER
    ================================================= */

    const counters = document.querySelectorAll("[data-count]");


    function animateCounter(element) {

        if (element.dataset.animated === "true") return;

        element.dataset.animated = "true";

        const target = Number(element.dataset.count);

        if (!Number.isFinite(target)) return;

        const duration = 1800;

        const startTime = performance.now();

        function updateCounter(currentTime) {

            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            const easedProgress =
                1 - Math.pow(1 - progress, 4);

            const value = Math.floor(
                easedProgress * target
            );

            element.textContent =
                value.toLocaleString();

            if (progress < 1) {

                requestAnimationFrame(updateCounter);

            } else {

                element.textContent =
                    target.toLocaleString() + "+";

            }

        }

        requestAnimationFrame(updateCounter);

    }


    if ("IntersectionObserver" in window) {

        const counterObserver = new IntersectionObserver(

            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        animateCounter(entry.target);

                        observer.unobserve(entry.target);

                    }

                });

            },

            { threshold: 0.5 }

        );


        counters.forEach(counter => {

            counterObserver.observe(counter);

        });

    } else {

        counters.forEach(animateCounter);

    }


    /* =================================================
       09. COURSE FILTER
    ================================================= */

    const filterButtons =
        document.querySelectorAll(".filter-btn");

    function applyCourseFilter(filter) {
        document.querySelectorAll(".course-card").forEach(card => {
            const level = card.dataset.level;
            const shouldShow = filter === "all" || level === filter;
            card.classList.toggle("course-hidden", !shouldShow);
        });
    }


    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const filter = button.dataset.filter;

            filterButtons.forEach(item => {

                item.classList.remove("active");

                item.setAttribute("aria-pressed", "false");

            });

            button.classList.add("active");

            button.setAttribute("aria-pressed", "true");


            applyCourseFilter(filter);

        });

    });

    window.addEventListener("fluentflow-courses-updated", () => {
        const activeFilter =
            document.querySelector(".filter-btn.active")?.dataset.filter || "all";
        applyCourseFilter(activeFilter);
    });


    /* =================================================
       10. FAQ ACCORDION
    ================================================= */

    const faqItems =
        document.querySelectorAll(".faq-item");


    faqItems.forEach(item => {

        const question =
            item.querySelector(".faq-question");

        const answer =
            item.querySelector(".faq-answer");

        if (!question || !answer) return;

        question.setAttribute("aria-expanded", "false");

        question.addEventListener("click", () => {

            const isActive =
                item.classList.contains("active");


            faqItems.forEach(otherItem => {

                otherItem.classList.remove("active");

                const otherAnswer =
                    otherItem.querySelector(".faq-answer");

                const otherQuestion =
                    otherItem.querySelector(".faq-question");

                if (otherAnswer) {

                    otherAnswer.style.maxHeight = null;

                }

                if (otherQuestion) {

                    otherQuestion.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                }

            });


            if (!isActive) {

                item.classList.add("active");

                answer.style.maxHeight =
                    answer.scrollHeight + "px";

                question.setAttribute(
                    "aria-expanded",
                    "true"
                );

            }

        });

    });


    /* =================================================
       11. CONTACT FORM
    ================================================= */

    const contactForm =
        document.getElementById("contactForm");


    if (contactForm) {

        contactForm.addEventListener("submit", event => {

            event.preventDefault();

            if (!contactForm.reportValidity()) return;

            const name =
                document.getElementById("contactName").value.trim();

            const email =
                document.getElementById("contactEmail").value.trim();

            const subject =
                document.getElementById("contactSubject").value.trim();

            const message =
                document.getElementById("contactMessage").value.trim();


            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


            if (!name || !email || !subject || !message) {

                showNotification(
                    "Please complete all fields.",
                    "error"
                );

                return;

            }


            if (!emailPattern.test(email)) {

                showNotification(
                    "Please enter a valid email address.",
                    "error"
                );

                return;

            }


            /*
                FRONTEND ONLY

                Connect Firebase / Backend later.
                This form does not send messages yet.
            */


            showNotification(
                "Your form is ready. Message delivery will be enabled after backend connection.",
                "info",
                5000
            );


            console.log("Contact form data:", {

                name,

                email,

                subject,

                message

            });


            contactForm.reset();

        });

    }


    /* =================================================
       12. ACTIVE NAVIGATION
    ================================================= */

    const navigationSections = [
        "home",
        "courses",
        "teachers",
        "about",
        "contact"
    ];


    function updateActiveNavigation() {

        const sections = navigationSections
            .map(id => document.getElementById(id))
            .filter(Boolean);

        if (!sections.length) return;

        let currentSection = "home";

        const position = window.scrollY + 160;

        sections.forEach(section => {

            if (position >= section.offsetTop) {

                currentSection = section.id;

            }

        });


        document.querySelectorAll(".nav-link").forEach(link => {

            const target =
                link.getAttribute("href");

            const isActive =
                target === `#${currentSection}`;

            link.classList.toggle("active", isActive);

        });

    }


    updateActiveNavigation();


    /* =================================================
       13. CURRENT YEAR
    ================================================= */

    const currentYear =
        document.getElementById("currentYear");

    if (currentYear) {

        currentYear.textContent =
            new Date().getFullYear();

    }


    /* =================================================
       14. SMOOTH ANCHOR SCROLLING
    ================================================= */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId =
                link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target =
                document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            const headerHeight =
                header ? header.offsetHeight : 0;

            const top =
                target.getBoundingClientRect().top +
                window.scrollY -
                headerHeight;

            window.scrollTo({

                top,

                behavior: "smooth"

            });

        });

    });


    /* =================================================
       15. IMAGE FALLBACK
    ================================================= */

    document.querySelectorAll("img").forEach(image => {

        image.addEventListener("error", () => {

            image.classList.add("image-error");

        });

    });


    /* =================================================
       16. INITIALIZATION
    ================================================= */

    console.log(
        "%c FLUENT Flow | Online Academy ",
        "background:#071A33;color:#fff;padding:10px;font-weight:bold;"
    );

    console.log("Main website initialized successfully.");

});