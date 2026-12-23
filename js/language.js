/* =====================================================
   FLUENT FLOW | LANGUAGE SYSTEM
   English / Dari / Pashto
===================================================== */

(() => {

    "use strict";

    const translations = {

        en: {

            nav_home: "Home",
            nav_courses: "Courses",
            nav_teachers: "Teachers",
            nav_about: "About",
            nav_contact: "Contact",
            nav_login: "Login",
            nav_register: "Get Started",

            hero_badge: "YOUR FUTURE STARTS HERE",

            hero_description:
                "Transform your English skills with expert teachers, interactive lessons and a learning experience designed around your success.",

            hero_start: "Start Learning",
            hero_test: "Discover Your Level"

        },

        fa: {

            nav_home: "صفحه اصلی",
            nav_courses: "دوره‌ها",
            nav_teachers: "استادان",
            nav_about: "درباره ما",
            nav_contact: "تماس با ما",
            nav_login: "ورود",
            nav_register: "شروع کنید",

            hero_badge: "آینده شما از اینجا آغاز می‌شود",

            hero_description:
                "مهارت‌های زبان انگلیسی خود را با استادان متخصص، درس‌های تعاملی و تجربه آموزشی مدرن تقویت کنید.",

            hero_start: "شروع یادگیری",
            hero_test: "تعیین سطح زبان"

        },

        ps: {

            nav_home: "کور پاڼه",
            nav_courses: "کورسونه",
            nav_teachers: "ښوونکي",
            nav_about: "زموږ په اړه",
            nav_contact: "اړیکه",
            nav_login: "ننوتل",
            nav_register: "پیل وکړئ",

            hero_badge: "ستاسو راتلونکی له همدې ځایه پیلېږي",

            hero_description:
                "د متخصصو ښوونکو، متقابلو درسونو او عصري زده‌کړې له لارې د انګلیسي ژبې مهارتونه پیاوړي کړئ.",

            hero_start: "زده‌کړه پیل کړئ",
            hero_test: "د خپلې کچې معلومول"

        }

    };


    const languageButton = document.getElementById("languageToggle");

    const languageLabel = document.getElementById("currentLanguage");


    function getSavedLanguage() {

        try {

            const saved = localStorage.getItem("fluentflow_language");

            return translations[saved] ? saved : "en";

        } catch (error) {

            return "en";

        }

    }


    function translatePage(language) {

        if (!translations[language]) return;

        const dictionary = translations[language];

        // Update HTML direction

        document.documentElement.lang = language;

        document.documentElement.dir =
            language === "en" ? "ltr" : "rtl";

        document.body.setAttribute(
            "dir",
            language === "en" ? "ltr" : "rtl"
        );


        // Update language button

        if (languageLabel) {

            languageLabel.textContent =
                language === "en" ? "EN" :
                language === "fa" ? "دری" : "پښتو";

        }


        // Translate elements

        document.querySelectorAll("[data-i18n]").forEach(element => {

            const key = element.dataset.i18n;

            if (dictionary[key]) {

                element.textContent = dictionary[key];

            }

        });


        // Save language

        try {

            localStorage.setItem(
                "fluentflow_language",
                language
            );

        } catch (error) {

            console.warn("Language preference could not be saved.");

        }


        // Notify other scripts

        document.dispatchEvent(
            new CustomEvent("languageChanged", {
                detail: { language }
            })
        );

    }


    function changeLanguage() {

        const current = getSavedLanguage();

        const languages = ["en", "fa", "ps"];

        const currentIndex = languages.indexOf(current);

        const nextLanguage =
            languages[(currentIndex + 1) % languages.length];

        translatePage(nextLanguage);

    }


    // Language button

    if (languageButton) {

        languageButton.addEventListener(
            "click",
            changeLanguage
        );

    }


    // Initialize language

    document.addEventListener("DOMContentLoaded", () => {

        translatePage(getSavedLanguage());

    });


    // Public API

    window.FluentLanguage = {

        set: translatePage,

        get: getSavedLanguage,

        translations

    };

})();