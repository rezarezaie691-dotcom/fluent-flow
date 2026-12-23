/* =====================================================
   FLUENT FLOW | INTRO SYSTEM
   Preloader & Initial Loading
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const preloader = document.getElementById("preloader");

    if (!preloader) return;

    const hidePreloader = () => {
        preloader.classList.add("hidden");

        document.body.classList.remove("no-scroll");

        setTimeout(() => {
            preloader.style.display = "none";
        }, 650);
    };

    document.body.classList.add("no-scroll");

    window.addEventListener("load", () => {
        setTimeout(hidePreloader, 1000);
    });

    // Safety fallback
    setTimeout(hidePreloader, 4000);

});