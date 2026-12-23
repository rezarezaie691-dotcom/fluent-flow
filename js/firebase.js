
/* =========================================
   FLUENT FLOW | FIREBASE CORE
   Authentication + Firestore + Analytics
========================================= */


/* =========================================
   01. FIREBASE IMPORTS
========================================= */

import {
    initializeApp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import {
    getAnalytics,
    isSupported
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-analytics.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    updateProfile
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import {
    getFirestore,
    doc,
    setDoc,
    getDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";


/* =========================================
   02. FIREBASE CONFIGURATION
========================================= */

const firebaseConfig = {

    apiKey: "AIzaSyAmZCEsPsks9m-iQICyQLPpSshaKcq4XFo",

    authDomain: "fluent-flow-13ca4.firebaseapp.com",

    projectId: "fluent-flow-13ca4",

    storageBucket: "fluent-flow-13ca4.firebasestorage.app",

    messagingSenderId: "942036940839",

    appId: "1:942036940839:web:441b06ff4709b7ff04f602",

    measurementId: "G-7EJ03156X4"

};


/* =========================================
   03. INITIALIZE FIREBASE
========================================= */

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const db = getFirestore(app);


/* =========================================
   04. INITIALIZE ANALYTICS
========================================= */

let analytics = null;

isSupported()
    .then((supported) => {

        if (supported) {

            analytics = getAnalytics(app);

            console.log("Firebase Analytics connected.");

        }

    })
    .catch((error) => {

        console.warn("Analytics unavailable:", error);

    });




/* =========================================
   REGISTER USER
========================================= */

async function registerUser(userData) {

    let createdUser = null;

    try {

        const {
            fullName,
            email,
            password,
            phone
        } = userData;

        // Create Firebase Authentication account
        const userCredential =
            await createUserWithEmailAndPassword(
                auth,
                email.trim(),
                password
            );

        const user = userCredential.user;

        createdUser = user;

        // Update display name
        await updateProfile(user, {
            displayName: fullName.trim()
        });

        // Create Firestore user profile
        const userProfile = {

            uid: user.uid,

            fullName: fullName.trim(),

            email: user.email,

            phone: phone || "",

            // Public registration always creates a student
            role: "student",

            status: "active",

            createdAt: serverTimestamp()

        };

        await setDoc(
            doc(db, "users", user.uid),
            userProfile
        );

        return {

            success: true,

            user: user,

            profile: userProfile

        };

    } catch (error) {

        console.error("Registration Error:", error);

        // Avoid leaving an authenticated account behind
        // if profile creation fails.
        if (createdUser) {

            try {

                await deleteUser(createdUser);

            } catch (deleteError) {

                console.error(
                    "Account cleanup failed:",
                    deleteError
                );

            }

        }

        return {

            success: false,

            code: error.code,

            message: getFirebaseError(error.code)

        };

    }

}

/* =========================================
   06. LOGIN USER
========================================= */

async function loginUser(email, password) {

    try {

        const userCredential =
            await signInWithEmailAndPassword(
                auth,
                email.trim(),
                password
            );

        return {

            success: true,

            user: userCredential.user

        };

    } catch (error) {

        console.error("Login Error:", error);

        return {

            success: false,

            code: error.code,

            message: getFirebaseError(error.code)

        };

    }

}


/* =========================================
   07. GET USER PROFILE
========================================= */

async function getUserProfile(uid) {

    try {

        const userRef = doc(db, "users", uid);

        const userSnapshot = await getDoc(userRef);

        if (!userSnapshot.exists()) {

            return null;

        }

        return userSnapshot.data();

    } catch (error) {

        console.error("Profile Error:", error);

        return null;

    }

}


/* =========================================
   08. LOGOUT USER
========================================= */

async function logoutUser() {

    try {

        await signOut(auth);

        return {

            success: true

        };

    } catch (error) {

        console.error("Logout Error:", error);

        return {

            success: false,

            message: error.message

        };

    }

}


/* =========================================
   09. AUTH STATE OBSERVER
========================================= */

function observeAuthState(callback) {

    return onAuthStateChanged(auth, callback);

}


/* =========================================
   10. ERROR HANDLING
========================================= */

function getFirebaseError(code) {

    const errors = {

        "auth/email-already-in-use":
            "This email is already registered.",

        "auth/invalid-email":
            "Please enter a valid email address.",

        "auth/weak-password":
            "Your password is too weak.",

        "auth/invalid-credential":
            "Incorrect email or password.",

        "auth/user-not-found":
            "No account was found with this email.",

        "auth/wrong-password":
            "Incorrect password.",

        "auth/too-many-requests":
            "Too many attempts. Please try again later.",

        "auth/network-request-failed":
            "Network connection failed."

    };

    return errors[code] || "Something went wrong. Please try again.";

}


/* =========================================
   11. GLOBAL FIREBASE OBJECT
========================================= */

window.FluentFirebase = {

    app,

    auth,

    db,

    analytics,

    registerUser,

    loginUser,

    getUserProfile,

    logoutUser,

    observeAuthState

};


console.log("FLUENT Flow Firebase initialized successfully.");

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    updateProfile,
    deleteUser
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";