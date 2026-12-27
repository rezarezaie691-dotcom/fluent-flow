/* =========================================
   FLUENT FLOW | FIREBASE CORE
   Authentication + Firestore + Analytics
========================================= */


/* =========================================
   01. FIREBASE IMPORTS
========================================= */

import {
    initializeApp,
    deleteApp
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
    sendPasswordResetEmail,
    onAuthStateChanged,
    updateProfile,
    deleteUser
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import {
    getFirestore,
    doc,
    setDoc,
    getDoc,
    addDoc,
    collection,
    getDocs,
    updateDoc,
    deleteDoc,
    writeBatch,
    query,
    where,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

import {
    getStorage,
    ref as storageRef,
    uploadBytes,
    getDownloadURL,
    deleteObject
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-storage.js";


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

const storage = getStorage(app);


/* =========================================
   04. FIREBASE ANALYTICS
========================================= */

let analytics = null;

async function initializeAnalytics() {

    try {

        const supported = await isSupported();

        if (supported) {

            analytics = getAnalytics(app);

            console.log("Analytics connected.");

        }

    } catch (error) {

        console.warn("Analytics unavailable:", error);

    }

}

initializeAnalytics();


/* =========================================
   05. REGISTER USER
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

        // Create Authentication Account

        const userCredential =
            await createUserWithEmailAndPassword(
                auth,
                email.trim(),
                password
            );

        const user = userCredential.user;

        createdUser = user;


        // Update User Display Name

        await updateProfile(user, {

            displayName: fullName.trim()

        });


        // Create Firestore Profile

        const userProfile = {

            uid: user.uid,

            fullName: fullName.trim(),

            email: user.email,

            phone: phone || "",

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


        // Cleanup if profile creation fails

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

    const userRef = doc(db, "users", uid);
    const snapshot = await getDoc(userRef);

    if (!snapshot.exists()) {
        return null;
    }

    return snapshot.data();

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
   10. COURSE ENROLLMENTS
========================================= */

async function createEnrollment(enrollmentData) {

    const user = auth.currentUser;

    if (!user) {
        throw new Error("Please sign in before submitting an enrollment request.");
    }

    if (!user.email) {
        throw new Error("The signed-in account does not have an email address.");
    }

    const enrollment = {
        studentId: user.uid,
        studentName: enrollmentData.studentName.trim(),
        studentEmail: user.email,
        studentPhone: enrollmentData.studentPhone.trim(),
        additionalMessage: enrollmentData.additionalMessage.trim(),
        paymentMethod: enrollmentData.paymentMethod,
        transferService: enrollmentData.transferService,
        transferReference: enrollmentData.transferReference.trim(),
        course: enrollmentData.course,
        level: enrollmentData.level,
        teacher: enrollmentData.teacher,
        teacherId: enrollmentData.teacherId,
        classType: enrollmentData.classType,
        preferredTime: enrollmentData.preferredTime,
        learningPath: enrollmentData.learningPath,
        status: "pending",
        createdAt: serverTimestamp()
    };

    const enrollmentRef = await addDoc(
        collection(db, "enrollments"),
        enrollment
    );

    return { id: enrollmentRef.id };

}


async function getEnrollment(enrollmentId) {

    if (!auth.currentUser) {
        throw new Error("Please sign in to view this enrollment.");
    }

    const snapshot = await getDoc(
        doc(db, "enrollments", enrollmentId)
    );

    if (!snapshot.exists()) {
        return null;
    }

    return {
        id: snapshot.id,
        ...snapshot.data()
    };

}


async function listEnrollments() {

    const snapshot = await getDocs(collection(db, "enrollments"));

    return snapshot.docs
        .map(enrollmentDoc => ({
            id: enrollmentDoc.id,
            ...enrollmentDoc.data()
        }))
        .sort((first, second) => {
            const firstDate = first.createdAt?.toMillis?.() || 0;
            const secondDate = second.createdAt?.toMillis?.() || 0;
            return secondDate - firstDate;
        });

}


async function updateEnrollment(enrollmentId, updates) {

    const allowedUpdates = {};

    if (Object.prototype.hasOwnProperty.call(updates, "status")) {
        if (!["pending", "approved", "rejected"].includes(updates.status)) {
            throw new Error("Invalid enrollment status.");
        }
        allowedUpdates.status = updates.status;
    }

    if (Object.prototype.hasOwnProperty.call(updates, "paymentStatus")) {
        if (!["pending", "verified", "rejected"].includes(updates.paymentStatus)) {
            throw new Error("Invalid payment status.");
        }
        allowedUpdates.paymentStatus = updates.paymentStatus;
    }

    if (Object.keys(allowedUpdates).length === 0) {
        throw new Error("No valid enrollment changes were provided.");
    }

    await updateDoc(doc(db, "enrollments", enrollmentId), {
        ...allowedUpdates,
        updatedAt: serverTimestamp()
    });

}


function makeTeacherClassId(teacherId, course, level, classType, preferredTime, studentUid) {

    return encodeURIComponent(
        `${teacherId}|${String(course).trim().toLowerCase()}|${level}|${classType}|${classType === "private" ? studentUid : preferredTime}`
    );

}


function teacherRosterDocumentId(classId, studentUid) {

    return `${classId}__${studentUid}`;

}


async function getActiveTeacherContext() {

    const user = auth.currentUser;

    if (!user) {
        throw new Error("Please sign in with your teacher account.");
    }

    const snapshot = await getDoc(doc(db, "users", user.uid));
    const profile = snapshot.exists() ? snapshot.data() : null;

    if (!profile || profile.role !== "teacher" || profile.status !== "active" ||
        typeof profile.teacherId !== "string" || !profile.teacherId) {
        throw new Error("An active teacher account is required.");
    }

    return {
        uid: user.uid,
        teacherId: profile.teacherId,
        profile
    };

}


async function getActiveStudentContext() {

    const user = auth.currentUser;

    if (!user) {
        throw new Error("Please sign in with your student account.");
    }

    const snapshot = await getDoc(doc(db, "users", user.uid));
    const profile = snapshot.exists() ? snapshot.data() : null;

    if (!profile || profile.role !== "student" || profile.status !== "active") {
        throw new Error("An active student account is required.");
    }

    return {
        uid: user.uid,
        profile
    };

}


function sortedByDate(records, field) {

    return records.sort((first, second) => {
        const firstValue = first[field];
        const secondValue = second[field];
        const firstDate = firstValue?.toMillis?.() || Date.parse(firstValue || "") || 0;
        const secondDate = secondValue?.toMillis?.() || Date.parse(secondValue || "") || 0;
        return secondDate - firstDate;
    });

}


async function commitFirestoreOperations(operations) {

    for (let offset = 0; offset < operations.length; offset += 400) {
        const batch = writeBatch(db);
        operations.slice(offset, offset + 400).forEach(operation => {
            if (operation.type === "delete") {
                batch.delete(operation.reference);
            } else {
                batch.set(operation.reference, operation.data);
            }
        });
        await batch.commit();
    }

}


async function syncTeacherRosters(enrollments) {

    const [accountsSnapshot, classesSnapshot, rosterSnapshot] = await Promise.all([
        getDocs(collection(db, "users")),
        getDocs(collection(db, "teacherClasses")),
        getDocs(collection(db, "teacherStudents"))
    ]);

    const activeTeacherById = new Map(
        accountsSnapshot.docs
            .map(account => ({ uid: account.id, ...account.data() }))
            .filter(account =>
                account.role === "teacher" &&
                account.status === "active" &&
                typeof account.teacherId === "string"
            )
            .map(account => [account.teacherId, account])
    );
    const activeStudentUids = new Set(
        accountsSnapshot.docs
            .filter(account =>
                account.data().role === "student" &&
                account.data().status === "active"
            )
            .map(account => account.id)
    );
    const desiredClasses = new Map();
    const desiredRoster = new Map();

    enrollments.forEach(enrollment => {
        const teacher = activeTeacherById.get(enrollment.teacherId);
        if (enrollment.status !== "approved" || !teacher ||
            typeof enrollment.studentId !== "string" ||
            !activeStudentUids.has(enrollment.studentId) ||
            typeof enrollment.course !== "string" ||
            typeof enrollment.level !== "string" ||
            !["group", "private"].includes(enrollment.classType)) {
            return;
        }

        const classId = makeTeacherClassId(
            teacher.teacherId,
            enrollment.course,
            enrollment.level,
            enrollment.classType,
            enrollment.preferredTime || "",
            enrollment.studentId
        );
        const classData = {
            classId,
            teacherUid: teacher.uid,
            teacherId: teacher.teacherId,
            course: enrollment.course,
            level: enrollment.level,
            classType: enrollment.classType,
            preferredTime: enrollment.preferredTime || "",
            status: "active"
        };
        const rosterData = {
            ...classData,
            studentUid: enrollment.studentId,
            studentName: String(enrollment.studentName || "Student").trim(),
            preferredTime: enrollment.preferredTime || ""
        };

        desiredClasses.set(classId, classData);
        desiredRoster.set(teacherRosterDocumentId(classId, enrollment.studentId), rosterData);
    });

    const existingClasses = new Map(classesSnapshot.docs.map(item => [item.id, item]));
    const existingRoster = new Map(rosterSnapshot.docs.map(item => [item.id, item]));
    const operations = [];

    desiredClasses.forEach((data, id) => {
        const existing = existingClasses.get(id);
        const previous = existing?.data() || {};
        const changed = [
            "classId", "teacherUid", "teacherId", "course", "level",
            "classType", "preferredTime", "status"
        ]
            .some(field => previous[field] !== data[field]);
        if (changed) {
            operations.push({
                type: "set",
                reference: doc(db, "teacherClasses", id),
                data: {
                    ...data,
                    createdAt: previous.createdAt || serverTimestamp(),
                    updatedAt: serverTimestamp()
                }
            });
        }
    });

    desiredRoster.forEach((data, id) => {
        const existing = existingRoster.get(id);
        const previous = existing?.data() || {};
        const changed = [
            "classId", "teacherUid", "teacherId", "studentUid", "studentName",
            "course", "level", "classType", "preferredTime", "status"
        ].some(field => previous[field] !== data[field]);
        if (changed) {
            operations.push({
                type: "set",
                reference: doc(db, "teacherStudents", id),
                data: {
                    ...data,
                    createdAt: previous.createdAt || serverTimestamp(),
                    updatedAt: serverTimestamp()
                }
            });
        }
    });

    existingRoster.forEach((snapshot, id) => {
        if (!desiredRoster.has(id)) {
            operations.push({ type: "delete", reference: snapshot.ref });
        }
    });
    existingClasses.forEach((snapshot, id) => {
        if (!desiredClasses.has(id)) {
            operations.push({ type: "delete", reference: snapshot.ref });
        }
    });

    await commitFirestoreOperations(operations);
    return { classes: desiredClasses.size, students: desiredRoster.size };

}


async function listTeacherClasses() {

    const teacher = await getActiveTeacherContext();
    const snapshot = await getDocs(query(
        collection(db, "teacherClasses"),
        where("teacherUid", "==", teacher.uid)
    ));

    return snapshot.docs
        .map(item => ({ id: item.id, ...item.data() }))
        .filter(item => item.status === "active")
        .sort((first, second) => first.course.localeCompare(second.course));

}


async function listTeacherStudents() {

    const teacher = await getActiveTeacherContext();
    const snapshot = await getDocs(query(
        collection(db, "teacherStudents"),
        where("teacherUid", "==", teacher.uid)
    ));

    return snapshot.docs
        .map(item => ({ id: item.id, ...item.data() }))
        .filter(item => item.status === "active")
        .sort((first, second) => first.studentName.localeCompare(second.studentName));

}


async function getOwnedTeacherClass(classId) {

    const teacher = await getActiveTeacherContext();
    const snapshot = await getDoc(doc(db, "teacherClasses", classId));
    const classroom = snapshot.exists() ? snapshot.data() : null;

    if (!classroom || classroom.teacherUid !== teacher.uid || classroom.status !== "active") {
        throw new Error("Choose one of your active classes.");
    }

    return { teacher, classroom };

}


async function listTeacherAssignments() {

    const teacher = await getActiveTeacherContext();
    const snapshot = await getDocs(query(
        collection(db, "teacherAssignments"),
        where("teacherUid", "==", teacher.uid)
    ));

    return sortedByDate(
        snapshot.docs.map(item => ({ id: item.id, ...item.data() })),
        "createdAt"
    );

}


async function saveTeacherAssignment(input, assignmentId = null) {

    const { teacher, classroom } = await getOwnedTeacherClass(input.classId);
    const title = String(input.title || "").trim();
    const description = String(input.description || "").trim();
    const dueAt = String(input.dueAt || "");
    const totalPoints = Number(input.totalPoints);
    const status = input.status || "published";

    if (title.length < 3 || title.length > 120 ||
        description.length > 2000 ||
        !Number.isFinite(Date.parse(dueAt)) ||
        !Number.isInteger(totalPoints) || totalPoints < 1 || totalPoints > 100 ||
        !["published", "draft", "archived"].includes(status)) {
        throw new Error("Enter a valid title, due date, and score limit (1–100).");
    }

    const reference = assignmentId
        ? doc(db, "teacherAssignments", assignmentId)
        : doc(collection(db, "teacherAssignments"));
    let existing = null;
    if (assignmentId) {
        const snapshot = await getDoc(reference);
        existing = snapshot.exists() ? snapshot.data() : null;
        if (!existing || existing.teacherUid !== teacher.uid) {
            throw new Error("This assignment is not available to your account.");
        }
    }

    await setDoc(reference, {
        teacherUid: teacher.uid,
        teacherId: teacher.teacherId,
        classId: classroom.classId,
        course: classroom.course,
        level: classroom.level,
        classType: classroom.classType,
        preferredTime: classroom.preferredTime || "",
        title,
        description,
        dueAt: new Date(dueAt).toISOString(),
        totalPoints,
        status,
        createdAt: existing?.createdAt || serverTimestamp(),
        updatedAt: serverTimestamp()
    });

    return reference.id;

}


async function listTeacherAssignmentSubmissions(assignmentId) {

    const teacher = await getActiveTeacherContext();
    const assignmentSnapshot = await getDoc(doc(db, "teacherAssignments", assignmentId));
    if (!assignmentSnapshot.exists() || assignmentSnapshot.data().teacherUid !== teacher.uid) {
        throw new Error("This assignment is not available to your account.");
    }

    const snapshot = await getDocs(collection(
        db,
        "teacherAssignments",
        assignmentId,
        "submissions"
    ));
    return snapshot.docs.map(item => ({ id: item.id, ...item.data() }));

}


async function gradeTeacherSubmission(assignmentId, studentUid, score, feedback) {

    const teacher = await getActiveTeacherContext();
    const assignmentSnapshot = await getDoc(doc(db, "teacherAssignments", assignmentId));
    const assignment = assignmentSnapshot.exists() ? assignmentSnapshot.data() : null;
    const numericScore = Number(score);
    const cleanFeedback = String(feedback || "").trim();

    if (!assignment || assignment.teacherUid !== teacher.uid ||
        !Number.isFinite(numericScore) || numericScore < 0 ||
        numericScore > assignment.totalPoints || cleanFeedback.length > 1000) {
        throw new Error("Enter a valid grade and feedback for this assignment.");
    }

    await updateDoc(doc(db, "teacherAssignments", assignmentId, "submissions", studentUid), {
        score: numericScore,
        feedback: cleanFeedback,
        status: "graded",
        gradedAt: serverTimestamp(),
        updatedAt: serverTimestamp()
    });

}


async function listTeacherSessions() {

    const teacher = await getActiveTeacherContext();
    const snapshot = await getDocs(query(
        collection(db, "teacherSessions"),
        where("teacherUid", "==", teacher.uid)
    ));

    return sortedByDate(
        snapshot.docs.map(item => ({ id: item.id, ...item.data() })),
        "startsAt"
    );

}


async function saveTeacherSession(input, sessionId = null) {

    const { teacher, classroom } = await getOwnedTeacherClass(input.classId);
    const title = String(input.title || "").trim();
    const startsAt = String(input.startsAt || "");
    const durationMinutes = Number(input.durationMinutes);
    const meetingUrl = String(input.meetingUrl || "").trim();
    const status = input.status || "scheduled";
    let parsedMeetingUrl = null;
    if (meetingUrl) {
        try {
            parsedMeetingUrl = new URL(meetingUrl);
        } catch {
            throw new Error("Enter a valid online meeting link or leave it blank.");
        }
    }

    if (title.length < 3 || title.length > 120 ||
        !Number.isFinite(Date.parse(startsAt)) ||
        !Number.isInteger(durationMinutes) || durationMinutes < 15 || durationMinutes > 240 ||
        (parsedMeetingUrl && !["http:", "https:"].includes(parsedMeetingUrl.protocol)) ||
        !["scheduled", "completed", "cancelled"].includes(status)) {
        throw new Error("Enter a valid session title, date, and duration (15–240 minutes).");
    }

    const reference = sessionId
        ? doc(db, "teacherSessions", sessionId)
        : doc(collection(db, "teacherSessions"));
    let existing = null;
    if (sessionId) {
        const snapshot = await getDoc(reference);
        existing = snapshot.exists() ? snapshot.data() : null;
        if (!existing || existing.teacherUid !== teacher.uid) {
            throw new Error("This session is not available to your account.");
        }
    }

    await setDoc(reference, {
        teacherUid: teacher.uid,
        teacherId: teacher.teacherId,
        classId: classroom.classId,
        course: classroom.course,
        level: classroom.level,
        classType: classroom.classType,
        preferredTime: classroom.preferredTime || "",
        title,
        startsAt: new Date(startsAt).toISOString(),
        durationMinutes,
        meetingUrl: parsedMeetingUrl?.href || "",
        status,
        createdAt: existing?.createdAt || serverTimestamp(),
        updatedAt: serverTimestamp()
    });

    return reference.id;

}


async function listTeacherAttendance(sessionId) {

    const teacher = await getActiveTeacherContext();
    const sessionSnapshot = await getDoc(doc(db, "teacherSessions", sessionId));
    if (!sessionSnapshot.exists() || sessionSnapshot.data().teacherUid !== teacher.uid) {
        throw new Error("This session is not available to your account.");
    }

    const snapshot = await getDocs(query(
        collection(db, "teacherAttendance"),
        where("sessionId", "==", sessionId)
    ));
    return snapshot.docs.map(item => ({ id: item.id, ...item.data() }));

}


async function saveTeacherAttendance(sessionId, records) {

    const teacher = await getActiveTeacherContext();
    const sessionSnapshot = await getDoc(doc(db, "teacherSessions", sessionId));
    const session = sessionSnapshot.exists() ? sessionSnapshot.data() : null;
    if (!session || session.teacherUid !== teacher.uid || session.status === "cancelled") {
        throw new Error("Choose one of your scheduled sessions before taking attendance.");
    }

    const operations = [];
    for (const record of records) {
        if (!["present", "late", "absent"].includes(record.status)) {
            throw new Error("Attendance must be Present, Late, or Absent.");
        }
        const rosterId = teacherRosterDocumentId(session.classId, record.studentUid);
        const rosterSnapshot = await getDoc(doc(db, "teacherStudents", rosterId));
        if (!rosterSnapshot.exists() || rosterSnapshot.data().teacherUid !== teacher.uid ||
            rosterSnapshot.data().status !== "active") {
            throw new Error("A selected student is no longer assigned to this class.");
        }
        const reference = doc(db, "teacherAttendance", `${sessionId}__${record.studentUid}`);
        operations.push({
            type: "set",
            reference,
            data: {
                sessionId,
                classId: session.classId,
                teacherUid: teacher.uid,
                studentUid: record.studentUid,
                studentName: rosterSnapshot.data().studentName,
                status: record.status,
                note: String(record.note || "").trim().slice(0, 300),
                updatedAt: serverTimestamp(),
                createdAt: record.createdAt || serverTimestamp()
            }
        });
    }

    await commitFirestoreOperations(operations);

}


async function listTeacherResources() {

    const teacher = await getActiveTeacherContext();
    const snapshot = await getDocs(query(
        collection(db, "teacherResources"),
        where("teacherUid", "==", teacher.uid)
    ));

    return sortedByDate(
        snapshot.docs.map(item => ({ id: item.id, ...item.data() })),
        "createdAt"
    );

}


async function saveTeacherResource(input, resourceId = null) {

    const { teacher, classroom } = await getOwnedTeacherClass(input.classId);
    const title = String(input.title || "").trim();
    const description = String(input.description || "").trim();
    const url = String(input.url || "").trim();
    const status = input.status || "active";
    let parsedUrl;
    try {
        parsedUrl = new URL(url);
    } catch {
        throw new Error("Enter a valid study-resource link.");
    }

    if (title.length < 2 || title.length > 120 ||
        description.length > 500 ||
        !["http:", "https:"].includes(parsedUrl.protocol) ||
        !["active", "archived"].includes(status)) {
        throw new Error("Enter a title, valid web link, and description under 500 characters.");
    }

    const reference = resourceId
        ? doc(db, "teacherResources", resourceId)
        : doc(collection(db, "teacherResources"));
    let existing = null;
    if (resourceId) {
        const snapshot = await getDoc(reference);
        existing = snapshot.exists() ? snapshot.data() : null;
        if (!existing || existing.teacherUid !== teacher.uid) {
            throw new Error("This resource is not available to your account.");
        }
    }

    await setDoc(reference, {
        teacherUid: teacher.uid,
        teacherId: teacher.teacherId,
        classId: classroom.classId,
        course: classroom.course,
        level: classroom.level,
        classType: classroom.classType,
        preferredTime: classroom.preferredTime || "",
        title,
        description,
        url: parsedUrl.href,
        status,
        createdAt: existing?.createdAt || serverTimestamp(),
        updatedAt: serverTimestamp()
    });

    return reference.id;

}


async function listTeacherAnnouncements() {

    const teacher = await getActiveTeacherContext();
    const snapshot = await getDocs(query(
        collection(db, "teacherAnnouncements"),
        where("teacherUid", "==", teacher.uid)
    ));

    return sortedByDate(
        snapshot.docs.map(item => ({ id: item.id, ...item.data() })),
        "createdAt"
    );

}


async function saveTeacherAnnouncement(input, announcementId = null) {

    const { teacher, classroom } = await getOwnedTeacherClass(input.classId);
    const title = String(input.title || "").trim();
    const message = String(input.message || "").trim();
    const status = input.status || "active";

    if (title.length < 3 || title.length > 120 ||
        message.length < 1 || message.length > 1500 ||
        !["active", "archived"].includes(status)) {
        throw new Error("Enter a title and message (up to 1,500 characters).");
    }

    const reference = announcementId
        ? doc(db, "teacherAnnouncements", announcementId)
        : doc(collection(db, "teacherAnnouncements"));
    let existing = null;
    if (announcementId) {
        const snapshot = await getDoc(reference);
        existing = snapshot.exists() ? snapshot.data() : null;
        if (!existing || existing.teacherUid !== teacher.uid) {
            throw new Error("This announcement is not available to your account.");
        }
    }

    await setDoc(reference, {
        teacherUid: teacher.uid,
        teacherId: teacher.teacherId,
        classId: classroom.classId,
        course: classroom.course,
        level: classroom.level,
        classType: classroom.classType,
        preferredTime: classroom.preferredTime || "",
        title,
        message,
        status,
        createdAt: existing?.createdAt || serverTimestamp(),
        updatedAt: serverTimestamp()
    });

    return reference.id;

}


async function submitTeacherAssignment(assignmentId, answer) {

    const student = await getActiveStudentContext();
    const cleanAnswer = String(answer || "").trim();
    if (!cleanAnswer || cleanAnswer.length > 5000) {
        throw new Error("Your response must be between 1 and 5,000 characters.");
    }

    const assignmentReference = doc(db, "teacherAssignments", assignmentId);
    const assignmentSnapshot = await getDoc(assignmentReference);
    const assignment = assignmentSnapshot.exists() ? assignmentSnapshot.data() : null;
    if (!assignment || assignment.status !== "published") {
        throw new Error("This assignment is no longer accepting submissions.");
    }

    const rosterSnapshot = await getDoc(doc(
        db,
        "teacherStudents",
        teacherRosterDocumentId(assignment.classId, student.uid)
    ));
    if (!rosterSnapshot.exists() || rosterSnapshot.data().status !== "active") {
        throw new Error("This assignment is not assigned to your account.");
    }

    const submissionReference = doc(
        db,
        "teacherAssignments",
        assignmentId,
        "submissions",
        student.uid
    );
    const existingSnapshot = await getDoc(submissionReference);
    const existing = existingSnapshot.exists() ? existingSnapshot.data() : null;
    if (existing?.status === "graded") {
        throw new Error("This submission has already been graded and cannot be changed.");
    }

    const isLate = Date.parse(assignment.dueAt) < Date.now();
    await setDoc(submissionReference, {
        studentUid: student.uid,
        answer: cleanAnswer,
        status: isLate ? "late" : "submitted",
        submittedAt: serverTimestamp(),
        updatedAt: serverTimestamp()
    }, { merge: true });

}


async function listStudentLearningData() {

    const student = await getActiveStudentContext();
    const rosterSnapshot = await getDocs(query(
        collection(db, "teacherStudents"),
        where("studentUid", "==", student.uid)
    ));
    const classes = rosterSnapshot.docs
        .map(item => ({ id: item.id, ...item.data() }))
        .filter(item => item.status === "active");

    const classResults = await Promise.all(classes.map(async classroom => {
        const classId = classroom.classId;
        const [sessions, assignments, resources, announcements] = await Promise.all([
            getDocs(query(
                collection(db, "teacherSessions"),
                where("classId", "==", classId),
                where("status", "==", "scheduled")
            )),
            getDocs(query(
                collection(db, "teacherAssignments"),
                where("classId", "==", classId),
                where("status", "==", "published")
            )),
            getDocs(query(
                collection(db, "teacherResources"),
                where("classId", "==", classId),
                where("status", "==", "active")
            )),
            getDocs(query(
                collection(db, "teacherAnnouncements"),
                where("classId", "==", classId),
                where("status", "==", "active")
            ))
        ]);
        return {
            sessions: sessions.docs.map(item => ({ id: item.id, ...item.data() })),
            assignments: assignments.docs.map(item => ({ id: item.id, ...item.data() })),
            resources: resources.docs.map(item => ({ id: item.id, ...item.data() })),
            announcements: announcements.docs.map(item => ({ id: item.id, ...item.data() }))
        };
    }));

    const [attendanceSnapshot, submissionResults] = await Promise.all([
        getDocs(query(
            collection(db, "teacherAttendance"),
            where("studentUid", "==", student.uid)
        )),
        Promise.all(classResults.flatMap(result =>
            result.assignments.map(async assignment => {
                const snapshot = await getDoc(doc(
                    db,
                    "teacherAssignments",
                    assignment.id,
                    "submissions",
                    student.uid
                ));
                return {
                    assignmentId: assignment.id,
                    submission: snapshot.exists() ? snapshot.data() : null
                };
            })
        ))
    ]);

    const submissions = new Map(submissionResults.map(item => [
        item.assignmentId,
        item.submission
    ]));

    return {
        classes,
        sessions: sortedByDate(
            classResults.flatMap(result => result.sessions)
                .filter(item => item.status === "scheduled"),
            "startsAt"
        ),
        assignments: classResults.flatMap(result => result.assignments)
            .filter(item => item.status === "published")
            .map(item => ({ ...item, submission: submissions.get(item.id) || null }))
            .sort((first, second) => Date.parse(first.dueAt) - Date.parse(second.dueAt)),
        resources: classResults.flatMap(result => result.resources)
            .filter(item => item.status === "active"),
        announcements: sortedByDate(
            classResults.flatMap(result => result.announcements)
                .filter(item => item.status === "active"),
            "createdAt"
        ),
        attendance: attendanceSnapshot.docs.map(item => ({ id: item.id, ...item.data() }))
    };

}


async function updateOwnTeacherProfile(input) {

    const teacher = await getActiveTeacherContext();
    const fullName = String(input.fullName || "").trim();
    const phone = String(input.phone || "").trim();

    if (fullName.length < 3 || fullName.length > 150 || phone.length > 40) {
        throw new Error("Enter a name between 3 and 150 characters and a phone under 40 characters.");
    }

    await updateDoc(doc(db, "users", teacher.uid), {
        fullName,
        phone
    });

}


async function listStudents() {

    const snapshot = await getDocs(collection(db, "users"));

    return snapshot.docs
        .map(userDoc => ({
            id: userDoc.id,
            ...userDoc.data()
        }))
        .filter(user => user.role === "student")
        .sort((first, second) => {
            const firstDate = first.createdAt?.toMillis?.() || 0;
            const secondDate = second.createdAt?.toMillis?.() || 0;
            return secondDate - firstDate;
        });

}


async function listTeacherAccounts() {

    const snapshot = await getDocs(collection(db, "users"));

    return snapshot.docs
        .map(userDoc => ({
            ...userDoc.data(),
            uid: userDoc.id
        }))
        .filter(user => user.role === "teacher" && typeof user.teacherId === "string");

}


async function updateStudent(studentId, updates) {

    const allowedUpdates = {};

    if (Object.prototype.hasOwnProperty.call(updates, "fullName")) {
        const fullName = String(updates.fullName).trim();
        if (fullName.length < 3 || fullName.length > 150) {
            throw new Error("Student name must be between 3 and 150 characters.");
        }
        allowedUpdates.fullName = fullName;
    }

    if (Object.prototype.hasOwnProperty.call(updates, "phone")) {
        const phone = String(updates.phone).trim();
        if (phone.length > 40) {
            throw new Error("Student phone number is too long.");
        }
        allowedUpdates.phone = phone;
    }

    if (Object.prototype.hasOwnProperty.call(updates, "status")) {
        if (!["active", "inactive", "pending"].includes(updates.status)) {
            throw new Error("Invalid student status.");
        }
        allowedUpdates.status = updates.status;
    }

    if (Object.keys(allowedUpdates).length === 0) {
        throw new Error("No valid student changes were provided.");
    }

    await updateDoc(doc(db, "users", studentId), {
        ...allowedUpdates,
        updatedAt: serverTimestamp()
    });

}


/* =========================================
   11. TEACHER PROFILES
========================================= */

async function listTeachers(includeInactive = false) {

    const snapshot = await getDocs(collection(db, "teachers"));

    const teachers = snapshot.docs.map(teacherDoc => ({
        id: teacherDoc.id,
        ...teacherDoc.data()
    }));

    return includeInactive
        ? teachers
        : teachers.filter(teacher => teacher.status === "active");

}


async function getTeacher(teacherId) {

    const snapshot = await getDoc(doc(db, "teachers", teacherId));

    if (!snapshot.exists()) {
        return null;
    }

    return {
        id: snapshot.id,
        ...snapshot.data()
    };

}


async function createTeacher(teacherData, teacherId = null) {

    const teacher = {
        ...teacherData,
        status: "active",
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
    };

    if (teacherId) {
        await setDoc(doc(db, "teachers", teacherId), teacher);
        return teacherId;
    }

    const teacherRef = await addDoc(collection(db, "teachers"), teacher);
    return teacherRef.id;

}


async function createTeacherLogin(teacherData, email, existingTeacherId = null) {

    if (!auth.currentUser) {
        throw new Error("An active administrator session is required to create teacher access.");
    }

    const normalizedEmail = String(email || "").trim().toLowerCase();
    if (!normalizedEmail || !normalizedEmail.includes("@")) {
        throw new Error("Enter a valid email address for the teacher login.");
    }

    if (!globalThis.crypto || typeof globalThis.crypto.getRandomValues !== "function") {
        throw new Error("Secure random generation is unavailable in this browser.");
    }

    const randomBytes = new Uint8Array(24);
    globalThis.crypto.getRandomValues(randomBytes);
    const appSuffix = Array.from(randomBytes, value => value.toString(16).padStart(2, "0")).join("");
    const temporaryPassword = `${appSuffix}Aa1!`;
    const teacherRef = existingTeacherId
        ? doc(db, "teachers", existingTeacherId)
        : doc(collection(db, "teachers"));
    const existingTeacher = existingTeacherId ? await getTeacher(existingTeacherId) : null;
    if (existingTeacherId && !existingTeacher) {
        throw new Error("The teacher profile no longer exists.");
    }

    const secondaryApp = initializeApp(firebaseConfig, `teacher-provision-${appSuffix}`);
    const secondaryAuth = getAuth(secondaryApp);
    let createdUser = null;
    let userProfileCreated = false;

    try {
        const credential = await createUserWithEmailAndPassword(
            secondaryAuth,
            normalizedEmail,
            temporaryPassword
        );
        createdUser = credential.user;

        await setDoc(doc(db, "users", createdUser.uid), {
            uid: createdUser.uid,
            fullName: String(teacherData.name || "").trim(),
            email: normalizedEmail,
            phone: "",
            role: "teacher",
            status: existingTeacher ? existingTeacher.status : "active",
            teacherId: teacherRef.id,
            createdAt: serverTimestamp()
        });
        userProfileCreated = true;

        if (existingTeacherId) {
            await updateTeacher(existingTeacherId, teacherData);
        } else {
            await createTeacher(teacherData, teacherRef.id);
        }

        let passwordResetSent = true;
        try {
            await sendPasswordResetEmail(secondaryAuth, normalizedEmail);
        } catch (error) {
            passwordResetSent = false;
            console.error("Teacher account was created, but the password setup email could not be sent:", error);
        }

        return {
            teacherId: teacherRef.id,
            passwordResetSent
        };
    } catch (error) {
        if (userProfileCreated) {
            try {
                await deleteDoc(doc(db, "users", createdUser.uid));
            } catch (cleanupError) {
                console.error("Could not remove the incomplete teacher account profile:", cleanupError);
            }
        }

        if (createdUser) {
            try {
                await deleteUser(createdUser);
            } catch (cleanupError) {
                console.error("Could not remove the incomplete teacher authentication account:", cleanupError);
            }
        }

        throw error;
    } finally {
        if (secondaryAuth.currentUser) {
            try {
                await signOut(secondaryAuth);
            } catch (cleanupError) {
                console.error("Could not sign out the temporary teacher account session:", cleanupError);
            }
        }

        try {
            await deleteApp(secondaryApp);
        } catch (cleanupError) {
            console.error("Could not dispose of the temporary Firebase app:", cleanupError);
        }
    }

}


async function sendTeacherPasswordSetupEmail(email) {

    if (!auth.currentUser) {
        throw new Error("An active administrator session is required to resend the setup email.");
    }

    const normalizedEmail = String(email || "").trim().toLowerCase();
    if (!normalizedEmail) {
        throw new Error("A teacher account email address is required.");
    }

    await sendPasswordResetEmail(auth, normalizedEmail);

    return {
        requestAccepted: true,
        email: normalizedEmail
    };

}


async function requestPasswordReset(email) {

    const normalizedEmail = String(email || "").trim().toLowerCase();
    if (!normalizedEmail) {
        throw new Error("Enter the email address for your account.");
    }

    await sendPasswordResetEmail(auth, normalizedEmail);

}


async function updateTeacher(teacherId, teacherData) {

    await updateDoc(doc(db, "teachers", teacherId), {
        ...teacherData,
        updatedAt: serverTimestamp()
    });

}


async function setTeacherStatus(teacherId, status) {

    if (!["active", "inactive"].includes(status)) {
        throw new Error("Invalid teacher status.");
    }

    const accounts = await listTeacherAccounts();
    const linkedAccount = accounts.find(account => account.teacherId === teacherId);
    const batch = writeBatch(db);

    batch.update(doc(db, "teachers", teacherId), {
        status,
        updatedAt: serverTimestamp()
    });

    if (linkedAccount) {
        batch.update(doc(db, "users", linkedAccount.uid), {
            status,
            updatedAt: serverTimestamp()
        });
    }

    await batch.commit();

}


/* =========================================
   12. COURSE CATALOG
========================================= */

async function listCourses(includeInactive = false) {

    const snapshot = await getDocs(collection(db, "courses"));

    const courses = snapshot.docs.map(courseDoc => ({
        id: courseDoc.id,
        ...courseDoc.data()
    }));

    return includeInactive
        ? courses
        : courses.filter(course => course.status === "active");

}


async function createCourse(courseData, courseId = null) {

    const course = {
        ...courseData,
        status: "active",
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
    };

    if (courseId) {
        await setDoc(doc(db, "courses", courseId), course);
        return courseId;
    }

    const courseRef = await addDoc(collection(db, "courses"), course);
    return courseRef.id;

}


async function updateCourse(courseId, courseData) {

    await updateDoc(doc(db, "courses", courseId), {
        ...courseData,
        updatedAt: serverTimestamp()
    });

}


async function setCourseStatus(courseId, status) {

    if (!["active", "inactive"].includes(status)) {
        throw new Error("Invalid course status.");
    }

    await updateDoc(doc(db, "courses", courseId), {
        status,
        updatedAt: serverTimestamp()
    });

}


/* =========================================
   13. PUBLIC SITE SETTINGS
========================================= */

async function getPublicSiteSettings() {

    const snapshot = await getDoc(doc(db, "siteSettings", "public"));
    return snapshot.exists() ? snapshot.data() : null;

}


async function updatePublicSiteSettings(settings) {

    await setDoc(
        doc(db, "siteSettings", "public"),
        {
            ...settings,
            updatedAt: serverTimestamp()
        },
        { merge: true }
    );

}


async function uploadAdminImage(file, entityType) {

    if (!auth.currentUser) {
        throw new Error("Please sign in before uploading an image.");
    }

    if (!["teachers", "courses"].includes(entityType)) {
        throw new Error("Unsupported image category.");
    }

    const allowedTypes = new Map([
        ["image/jpeg", "jpg"],
        ["image/png", "png"],
        ["image/webp", "webp"]
    ]);

    if (!file || !allowedTypes.has(file.type) || file.size === 0) {
        throw new Error("Choose a JPG, PNG or WebP image.");
    }

    if (file.size > 5 * 1024 * 1024) {
        throw new Error("Images must be 5 MB or smaller.");
    }

    const imageId = globalThis.crypto && typeof globalThis.crypto.randomUUID === "function"
        ? globalThis.crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const path = `academy/${entityType}/${imageId}/image.${allowedTypes.get(file.type)}`;
    const imageReference = storageRef(storage, path);
    const uploaded = await uploadBytes(imageReference, file, {
        contentType: file.type,
        cacheControl: "public,max-age=31536000"
    });

    return {
        imageUrl: await getDownloadURL(uploaded.ref),
        imagePath: path
    };

}


async function deleteAdminImage(path) {

    if (!path) {
        return;
    }

    await deleteObject(storageRef(storage, path));

}


/* =========================================
   14. FIREBASE ERROR HANDLING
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
            "Network connection failed.",

        "permission-denied":
            "Firestore permission denied.",

        "auth/operation-not-allowed":
            "Email and password registration is not enabled."

    };

    return errors[code] || "Something went wrong. Please try again.";

}


/* =========================================
   13. GLOBAL FIREBASE OBJECT
========================================= */

window.FluentFirebase = {

    app,

    auth,

    db,

    get analytics() {
        return analytics;
    },

    registerUser,

    loginUser,

    getUserProfile,

    logoutUser,

    observeAuthState,

    createEnrollment,

    getEnrollment,
    listEnrollments,
    updateEnrollment,
    syncTeacherRosters,
    listStudents,
    listTeacherAccounts,
    updateStudent,

    listTeachers,

    getTeacher,

    createTeacher,
    createTeacherLogin,
    updateTeacher,
    listTeacherClasses,
    listTeacherStudents,
    listTeacherAssignments,
    saveTeacherAssignment,
    listTeacherAssignmentSubmissions,
    gradeTeacherSubmission,
    listTeacherSessions,
    saveTeacherSession,
    listTeacherAttendance,
    saveTeacherAttendance,
    listTeacherResources,
    saveTeacherResource,
    listTeacherAnnouncements,
    saveTeacherAnnouncement,
    submitTeacherAssignment,
    listStudentLearningData,
    updateOwnTeacherProfile,
    sendTeacherPasswordSetupEmail,
    requestPasswordReset,

    setTeacherStatus,

    listCourses,
    createCourse,
    updateCourse,
    setCourseStatus,

    getPublicSiteSettings,
    updatePublicSiteSettings,
    uploadAdminImage,
    deleteAdminImage

};


console.log("FLUENT Flow Firebase initialized successfully.");