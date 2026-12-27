import "./firebase.js";

const enrollmentPages = new Set([
    "class-selection.html",
    "courses.html",
    "teachers.html",
    "teacher-profile.html",
    "confirmation.html",
    "payment.html"
]);

const returnStorageKey = "fluentflow_enrollment_return";

export function getSafeEnrollmentReturn() {

    let requestedPage = new URLSearchParams(window.location.search).get("next");

    if (!requestedPage) {
        try {
            requestedPage = sessionStorage.getItem(returnStorageKey);
        } catch (error) {
            console.warn("Could not read the enrollment return page.");
        }
    }

    if (!requestedPage) {
        return null;
    }

    try {

        const destination = new URL(requestedPage, window.location.href);
        const pageName = destination.pathname.split("/").pop();

        if (
            destination.origin !== window.location.origin ||
            !enrollmentPages.has(pageName)
        ) {
            return null;
        }

        return `${pageName}${destination.search}`;

    } catch (error) {

        console.warn("Invalid enrollment return destination:", error);
        return null;

    }

}

export function clearEnrollmentReturn() {

    try {
        sessionStorage.removeItem(returnStorageKey);
    } catch (error) {
        console.warn("Could not clear the enrollment return page.");
    }

}

if (document.body?.dataset.requireStudent === "true") {

    const firebase = window.FluentFirebase;

    if (!firebase) {
        alert("Firebase could not be initialized. Please try again.");
        window.location.replace("login.html");
    } else {

        firebase.observeAuthState(async user => {

            if (!user) {

                const currentPage =
                    `${window.location.pathname}${window.location.search}`;

                try {
                    sessionStorage.setItem(returnStorageKey, currentPage);
                } catch (error) {
                    console.error("Could not save enrollment return page:", error);
                }

                window.location.replace(
                    `login.html?next=${encodeURIComponent(currentPage)}`
                );

                return;

            }

            try {

                const profile = await firebase.getUserProfile(user.uid);

                if (
                    !profile ||
                    profile.role !== "student" ||
                    profile.status !== "active"
                ) {
                    await firebase.logoutUser();
                    window.location.replace("login.html");
                    return;
                }

                try {
                    sessionStorage.setItem("fluentflow_user", JSON.stringify({
                        uid: user.uid,
                        fullName: profile.fullName || user.displayName || "Student",
                        email: user.email,
                        phone: profile.phone || ""
                    }));
                } catch (error) {
                    console.warn("Could not cache the student profile.");
                }

                const fullName = document.getElementById("studentName");
                const email = document.getElementById("studentEmail");
                const phone = document.getElementById("studentPhone");

                if (fullName && !fullName.value) {
                    fullName.value = profile.fullName || user.displayName || "";
                }

                if (email) {
                    email.value = user.email || "";
                    email.readOnly = true;
                }

                if (phone && !phone.value) {
                    phone.value = profile.phone || "";
                }

            } catch (error) {

                console.error("Enrollment access verification failed:", error);
                alert("Your sign-in is still active, but your student profile could not be verified. Check your connection and refresh to retry.");

            }

        });

    }

}
