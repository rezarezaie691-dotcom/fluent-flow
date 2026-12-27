(() => {
    "use strict";

    const headerMount = document.querySelector("[data-site-header]");
    const footerMount = document.querySelector("[data-site-footer]");

    if (!headerMount || !footerMount) {
        console.error("Shared site header/footer mount is missing.");
        return;
    }

    const currentPage = window.location.pathname.split("/").pop();
    const activePage =
        currentPage === "courses.html"
            ? "courses"
            : ["teachers.html", "teacher-profile.html"].includes(currentPage)
                ? "teachers"
                : "";

    headerMount.outerHTML = `
        <header class="header" id="header">
            <div class="container header-container">
                <a href="../index.html" class="logo">
                    <img src="../assets/Logo.webp.png"
                         alt="FLUENT Flow Logo"
                         class="logo-default">
                    <img src="../assets/ChatGPT Image Dec 17, 2026, 11_48_53 AM.png"
                         alt="FLUENT Flow Logo"
                         class="logo-scrolled">
                </a>
                <nav class="navigation" id="navigation">
                    <ul class="nav-list">
                        <li><a href="../index.html#home" class="nav-link" data-i18n="nav_home">Home</a></li>
                        <li><a href="../index.html#courses" class="nav-link ${activePage === "courses" ? "active" : ""}" data-i18n="nav_courses">Courses</a></li>
                        <li><a href="../index.html#teachers" class="nav-link ${activePage === "teachers" ? "active" : ""}" data-i18n="nav_teachers">Teachers</a></li>
                        <li><a href="../index.html#about" class="nav-link" data-i18n="nav_about">About</a></li>
                        <li><a href="../index.html#contact" class="nav-link" data-i18n="nav_contact">Contact</a></li>
                    </ul>
                </nav>
                <div class="header-actions">
                    <button class="language-btn" id="languageToggle" aria-label="Change language">
                        <i class="fa-solid fa-globe"></i>
                        <span id="currentLanguage">EN</span>
                        <i class="fa-solid fa-chevron-down"></i>
                    </button>
                    <a href="login.html" class="login-btn">
                        <i class="fa-regular fa-user"></i>
                        <span data-i18n="nav_login">Login</span>
                    </a>
                    <a href="register.html" class="btn btn-primary header-register" data-i18n="nav_register">
                        Get Started
                    </a>
                    <button class="menu-toggle" id="menuToggle" aria-label="Open menu" aria-expanded="false">
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </div>
        </header>
    `;

    footerMount.outerHTML = `
        <footer class="footer">
            <div class="container">
                <div class="footer-main">
                    <div class="footer-brand">
                        <a href="../index.html" class="footer-logo">
                            <img src="../assets/ChatGPT Image Dec 17, 2026, 11_54_59 AM.png" alt="FLUENT Flow">
                        </a>
                        <p>
                            Empowering learners through quality English education,
                            modern learning and global opportunities.
                        </p>
                        <div class="footer-contact" id="siteFooterContact" hidden>
                            <a id="siteFooterEmail" hidden></a>
                            <a id="siteFooterPhone" hidden></a>
                        </div>
                        <div class="footer-social">
                            <a href="#" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
                            <a href="#" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
                            <a href="#" aria-label="Telegram"><i class="fa-brands fa-telegram"></i></a>
                            <a href="#" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
                        </div>
                    </div>
                    <div class="footer-column">
                        <h3>Quick Links</h3>
                        <ul>
                            <li><a href="../index.html#home">Home</a></li>
                            <li><a href="../index.html#about">About Us</a></li>
                            <li><a href="../index.html#courses">Courses</a></li>
                            <li><a href="../index.html#teachers">Teachers</a></li>
                            <li><a href="../index.html#contact">Contact</a></li>
                        </ul>
                    </div>
                    <div class="footer-column">
                        <h3>Learning</h3>
                        <ul>
                            <li><a href="courses.html">General English</a></li>
                            <li><a href="courses.html">Speaking &amp; Fluency</a></li>
                            <li><a href="courses.html">IELTS Preparation</a></li>
                            <li><a href="class-selection.html">Class Selection</a></li>
                            <li><a href="register.html">Registration</a></li>
                        </ul>
                    </div>
                    <div class="footer-column">
                        <h3>Student Area</h3>
                        <ul>
                            <li><a href="login.html">Student Login</a></li>
                            <li><a href="student-dashboard.html">Dashboard</a></li>
                            <li><a href="teacher-dashboard.html">Teacher Area</a></li>
                            <li><a href="../index.html#faq">Help Center</a></li>
                        </ul>
                    </div>
                </div>
                <div class="footer-bottom">
                    <p>
                        © <span id="currentYear"></span>
                        FLUENT Flow Online Academy. All Rights Reserved.
                    </p>
                    <div class="footer-bottom-links">
                        <a href="../index.html#contact">Privacy &amp; Support</a>
                        <a href="../index.html#contact">Terms &amp; Conditions</a>
                    </div>
                </div>
            </div>
        </footer>
    `;

    const year = document.getElementById("currentYear");
    if (year) {
        year.textContent = new Date().getFullYear();
    }

    const header = document.getElementById("header");
    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");

    import("./firebase.js")
        .then(() => window.FluentFirebase.getPublicSiteSettings())
        .then(settings => {
            if (!settings) return;

            const emailLink = document.getElementById("siteFooterEmail");
            const phoneLink = document.getElementById("siteFooterPhone");
            const contactContainer = document.getElementById("siteFooterContact");

            if (settings.contactEmail) {
                emailLink.href = `mailto:${settings.contactEmail}`;
                emailLink.textContent = settings.contactEmail;
                emailLink.hidden = false;
            }

            if (settings.contactPhone) {
                phoneLink.href = `tel:${settings.contactPhone.replace(/[^\d+]/g, "")}`;
                phoneLink.textContent = settings.contactPhone;
                phoneLink.hidden = false;
            }

            contactContainer.hidden = !settings.contactEmail && !settings.contactPhone;

            if (settings.announcementActive && settings.announcementTitle && settings.announcementText) {
                const announcement = document.createElement("aside");
                const title = document.createElement("strong");
                const text = document.createElement("span");
                announcement.className = "site-announcement";
                announcement.setAttribute("role", "status");
                title.textContent = settings.announcementTitle;
                text.textContent = settings.announcementText;
                announcement.append(title, text);
                header.insertAdjacentElement("afterend", announcement);
            }
        })
        .catch(error => {
            console.error("Could not load public website settings:", error);
        });

    function closeMenu() {
        menuToggle.classList.remove("active");
        navigation.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("no-scroll");
    }

    menuToggle.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("active");
        menuToggle.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        document.body.classList.toggle("no-scroll", isOpen);
    });

    navigation.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", event => {
        if (
            navigation.classList.contains("active") &&
            !navigation.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    function updateHeader() {
        header.classList.toggle("scrolled", window.scrollY > 50);
    }

    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();
})();
