import "./firebase.js";

const state = {
    user: null,
    profile: null,
    classes: [],
    students: [],
    sessions: [],
    assignments: [],
    resources: [],
    announcements: [],
    attendance: [],
    submissions: new Map(),
    submissionErrors: new Set()
};

const byId = id => document.getElementById(id);
const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
};

function showNotice(message, isError = false) {
    const toast = byId("toast");
    toast.textContent = message;
    toast.classList.add("show");
    toast.style.background = isError ? "var(--red)" : "var(--navy)";
    clearTimeout(showNotice.timer);
    showNotice.timer = setTimeout(() => toast.classList.remove("show"), 3200);
}

function setFeedback(id, message, type = "") {
    const target = byId(id);
    target.textContent = message;
    target.classList.toggle("is-error", type === "error");
    target.classList.toggle("is-success", type === "success");
}

function setFormBusy(form, busy) {
    form.querySelectorAll("button[type='submit']").forEach(button => {
        button.disabled = busy;
    });
}

function formatDate(value, options = {}) {
    const date = value && typeof value.toDate === "function"
        ? value.toDate()
        : new Date(value);
    if (!Number.isFinite(date.getTime())) return "Date not set";
    return date.toLocaleString(undefined, options);
}

function toLocalDateTime(value) {
    const date = new Date(value);
    if (!Number.isFinite(date.getTime())) return "";
    date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
    return date.toISOString().slice(0, 16);
}

function classLabel(classroom) {
    const privateStudent = state.students.find(item => item.classId === classroom.id);
    const studentLabel = classroom.classType === "private" && privateStudent
        ? ` · ${privateStudent.studentName}`
        : "";
    const preferredTime = classroom.preferredTime ? ` · ${classroom.preferredTime}` : "";
    return `${classroom.course} ${classroom.level} · ${classroom.classType}${preferredTime}${studentLabel}`;
}

function setClassOptions(selectId, selectedClassId = "") {
    const select = byId(selectId);
    select.replaceChildren();
    const placeholder = make("option", "", state.classes.length ? "Select a class" : "No approved classes");
    placeholder.value = "";
    select.append(placeholder);
    state.classes.forEach(classroom => {
        const option = make("option", "", classLabel(classroom));
        option.value = classroom.id;
        select.append(option);
    });
    select.value = state.classes.some(item => item.id === selectedClassId)
        ? selectedClassId
        : "";
    select.disabled = state.classes.length === 0;
}

function setHeader(profile, user) {
    const name = profile.fullName || user.displayName || "Teacher";
    const initials = name.trim().split(/\s+/).slice(0, 2)
        .map(part => part.charAt(0).toUpperCase()).join("") || "T";
    ["welcomeTeacherName", "topTeacherName", "sidebarTeacherName"].forEach(id => {
        byId(id).textContent = name;
    });
    ["topInitials", "sidebarInitials"].forEach(id => {
        byId(id).textContent = initials;
    });
    byId("teacherProfileName").value = name;
    byId("teacherProfilePhone").value = profile.phone || "";
    byId("teacherProfileEmail").value = user.email || profile.email || "";
    byId("settingsTeacherEmail").textContent = user.email || profile.email || "No email available";
}

function renderClasses() {
    const target = byId("teacherClassesGrid");
    target.replaceChildren();
    if (!state.classes.length) {
        target.append(make("p", "empty-state", "No approved enrollments are assigned to your account yet."));
        return;
    }

    state.classes.forEach(classroom => {
        const studentCount = state.students.filter(item => item.classId === classroom.id).length;
        const card = make("article", "class-card");
        const top = make("div", "class-card-top");
        const icon = make("div", "class-icon");
        const iconGlyph = make("i");
        iconGlyph.className = "fa-solid fa-book-open";
        icon.append(iconGlyph);
        top.append(icon, make("span", "status status-active", "ACTIVE"));
        card.append(top, make("h4", "", `${classroom.course} ${classroom.level}`));
        card.append(make("p", "", classroom.classType === "private" ? "Private class" : "Group class"));
        if (classroom.classType === "private") {
            const student = state.students.find(item => item.classId === classroom.id);
            if (student) card.append(make("p", "", student.studentName));
        }
        const info = make("div", "class-info");
        info.append(make("span", "", `${studentCount} ${studentCount === 1 ? "student" : "students"}`));
        card.append(info);
        target.append(card);
    });
}

function renderStudents() {
    const target = byId("studentRosterBody");
    target.replaceChildren();
    byId("studentRosterCount").textContent =
        `${state.students.length} ${state.students.length === 1 ? "student" : "students"}`;
    if (!state.students.length) {
        const row = make("tr");
        const cell = make("td", "", "No approved students are currently assigned.");
        cell.colSpan = 3;
        row.append(cell);
        target.append(row);
        return;
    }

    state.students.forEach(student => {
        const row = make("tr");
        const identity = make("td");
        const cell = make("div", "student-cell");
        const initials = student.studentName.trim().split(/\s+/).slice(0, 2)
            .map(part => part.charAt(0).toUpperCase()).join("") || "S";
        cell.append(make("div", "student-avatar", initials));
        const label = make("div");
        label.append(make("strong", "", student.studentName));
        label.append(make("span", "", student.classType === "private" ? "Private enrollment" : "Group enrollment"));
        cell.append(label);
        identity.append(cell);
        row.append(identity, make("td", "", `${student.course} ${student.level}`));
        row.append(make("td", "", student.preferredTime || "Not specified"));
        target.append(row);
    });
}

function renderSessions() {
    const target = byId("teacherScheduleList");
    target.replaceChildren();
    if (!state.sessions.length) {
        target.append(make("p", "empty-state", "No sessions scheduled. Add a session above."));
    } else {
        state.sessions.forEach(session => {
            const record = make("article", "management-record");
            const details = make("div");
            details.append(make("h4", "", session.title));
            details.append(make("p", "", `${session.course} ${session.level} · ${formatDate(session.startsAt)}`));
            details.append(make("p", "", `${session.durationMinutes} minutes · ${session.status}`));
            if (session.meetingUrl) {
                const link = make("a", "", "Open meeting link");
                link.href = session.meetingUrl;
                link.target = "_blank";
                link.rel = "noopener noreferrer";
                details.append(link);
            }
            const actions = make("div", "record-actions");
            const attendance = make("button", "record-action", "Take attendance");
            attendance.type = "button";
            attendance.dataset.sessionAction = "attendance";
            attendance.dataset.sessionId = session.id;
            actions.append(attendance);
            const edit = make("button", "record-action", "Edit");
            edit.type = "button";
            edit.dataset.sessionAction = "edit";
            edit.dataset.sessionId = session.id;
            actions.append(edit);
            if (session.status === "scheduled") {
                const cancel = make("button", "record-action danger", "Cancel");
                cancel.type = "button";
                cancel.dataset.sessionAction = "cancel";
                cancel.dataset.sessionId = session.id;
                actions.append(cancel);
            }
            record.append(details, actions);
            target.append(record);
        });
    }

    const select = byId("attendanceSession");
    const selected = select.value;
    select.replaceChildren();
    const placeholder = make("option", "", "Select a session");
    placeholder.value = "";
    select.append(placeholder);
    state.sessions.filter(item => item.status !== "cancelled").forEach(session => {
        const option = make("option", "", `${session.title} · ${formatDate(session.startsAt)}`);
        option.value = session.id;
        select.append(option);
    });
    select.value = state.sessions.some(item => item.id === selected) ? selected : "";
}

function renderAssignments() {
    const target = byId("teacherAssignmentsList");
    target.replaceChildren();
    if (!state.assignments.length) {
        target.append(make("p", "empty-state", "No assignments yet. Create one above."));
    } else {
        state.assignments.forEach(assignment => {
            const record = make("article", "management-record");
            const details = make("div");
            const submissions = state.submissions.get(assignment.id) || [];
            const pending = submissions.filter(item => item.status !== "graded").length;
            details.append(make("h4", "", assignment.title));
            details.append(make("p", "", `${assignment.course} ${assignment.level} · Due ${formatDate(assignment.dueAt)}`));
            details.append(make("p", "", state.submissionErrors.has(assignment.id)
                ? `${assignment.totalPoints} points · ${assignment.status} · submissions unavailable`
                : `${assignment.totalPoints} points · ${assignment.status} · ${pending} to review`));
            const actions = make("div", "record-actions");
            const review = make("button", "record-action", "Review");
            review.type = "button";
            review.dataset.assignmentAction = "review";
            review.dataset.assignmentId = assignment.id;
            actions.append(review);
            const edit = make("button", "record-action", "Edit");
            edit.type = "button";
            edit.dataset.assignmentAction = "edit";
            edit.dataset.assignmentId = assignment.id;
            actions.append(edit);
            if (assignment.status !== "archived") {
                const archive = make("button", "record-action danger", "Archive");
                archive.type = "button";
                archive.dataset.assignmentAction = "archive";
                archive.dataset.assignmentId = assignment.id;
                actions.append(archive);
            } else {
                const restore = make("button", "record-action", "Republish");
                restore.type = "button";
                restore.dataset.assignmentAction = "restore";
                restore.dataset.assignmentId = assignment.id;
                actions.append(restore);
            }
            record.append(details, actions);
            target.append(record);
        });
    }

    const select = byId("gradeAssignment");
    const selected = select.value;
    select.replaceChildren();
    const placeholder = make("option", "", "Select an assignment");
    placeholder.value = "";
    select.append(placeholder);
    state.assignments.forEach(assignment => {
        const option = make("option", "", `${assignment.title} · ${assignment.course} ${assignment.level}`);
        option.value = assignment.id;
        select.append(option);
    });
    select.value = state.assignments.some(item => item.id === selected) ? selected : "";

    const pendingCount = [...state.submissions.values()]
        .flat()
        .filter(item => item.status !== "graded").length;
    byId("pendingReviewsCount").textContent =
    state.submissionErrors.size ? "—" : String(pendingCount);
}

function renderResources() {
    const target = byId("teacherResourcesList");
    target.replaceChildren();
    if (!state.resources.length) {
        target.append(make("p", "empty-state", "No resources have been shared."));
        return;
    }
    state.resources.forEach(resource => {
        const record = make("article", "management-record");
        const details = make("div");
        details.append(make("h4", "", resource.title));
        details.append(make("p", "", `${resource.course} ${resource.level} · ${resource.status}`));
        if (resource.description) details.append(make("p", "", resource.description));
        const link = make("a", "", resource.url);
        link.href = resource.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        details.append(link);
        const actions = make("div", "record-actions");
        const edit = make("button", "record-action", "Edit");
        edit.type = "button";
        edit.dataset.resourceAction = "edit";
        edit.dataset.resourceId = resource.id;
        actions.append(edit);
        if (resource.status !== "archived") {
            const archive = make("button", "record-action danger", "Archive");
            archive.type = "button";
            archive.dataset.resourceAction = "archive";
            archive.dataset.resourceId = resource.id;
            actions.append(archive);
        } else {
            const restore = make("button", "record-action", "Restore");
            restore.type = "button";
            restore.dataset.resourceAction = "restore";
            restore.dataset.resourceId = resource.id;
            actions.append(restore);
        }
        record.append(details, actions);
        target.append(record);
    });
}

function renderAnnouncements() {
    const target = byId("teacherAnnouncementsList");
    target.replaceChildren();
    if (!state.announcements.length) {
        target.append(make("p", "empty-state", "No class announcements have been posted."));
        return;
    }
    state.announcements.forEach(announcement => {
        const record = make("article", "management-record");
        const details = make("div");
        details.append(make("h4", "", announcement.title));
        details.append(make("p", "", `${announcement.course} ${announcement.level} · ${announcement.status} · ${formatDate(announcement.createdAt)}`));
        details.append(make("p", "", announcement.message));
        const actions = make("div", "record-actions");
        const edit = make("button", "record-action", "Edit");
        edit.type = "button";
        edit.dataset.announcementAction = "edit";
        edit.dataset.announcementId = announcement.id;
        actions.append(edit);
        if (announcement.status !== "archived") {
            const archive = make("button", "record-action danger", "Archive");
            archive.type = "button";
            archive.dataset.announcementAction = "archive";
            archive.dataset.announcementId = announcement.id;
            actions.append(archive);
        } else {
            const restore = make("button", "record-action", "Restore");
            restore.type = "button";
            restore.dataset.announcementAction = "restore";
            restore.dataset.announcementId = announcement.id;
            actions.append(restore);
        }
        record.append(details, actions);
        target.append(record);
    });
}

function renderAttendance() {
    const target = byId("attendanceRosterBody");
    target.replaceChildren();
    const session = state.sessions.find(item => item.id === byId("attendanceSession").value);
    if (!session) {
        const row = make("tr");
        const cell = make("td", "", "Select a scheduled session to load its roster.");
        cell.colSpan = 3;
        row.append(cell);
        target.append(row);
        return;
    }

    const roster = state.students.filter(item => item.classId === session.classId);
    if (!roster.length) {
        const row = make("tr");
        const cell = make("td", "", "No active students are assigned to this class.");
        cell.colSpan = 3;
        row.append(cell);
        target.append(row);
        return;
    }

    const existing = new Map(state.attendance.map(item => [item.studentUid, item]));
    roster.forEach(student => {
        const row = make("tr");
        row.dataset.studentUid = student.studentUid;
        row.append(make("td", "", student.studentName));
        const statusCell = make("td");
        const select = make("select", "attendance-select");
        select.setAttribute("aria-label", `Attendance for ${student.studentName}`);
        [
            ["", "Choose status"],
            ["present", "Present"],
            ["late", "Late"],
            ["absent", "Absent"]
        ].forEach(([value, label]) => {
            const option = make("option", "", label);
            option.value = value;
            select.append(option);
        });
        select.value = existing.get(student.studentUid)?.status || "";
        statusCell.append(select);
        row.append(statusCell);
        const noteCell = make("td");
        const note = make("input", "attendance-note");
        note.maxLength = 300;
        note.value = existing.get(student.studentUid)?.note || "";
        note.setAttribute("aria-label", `Attendance note for ${student.studentName}`);
        noteCell.append(note);
        row.append(noteCell);
        target.append(row);
    });
}

function renderGradebook(assignmentId) {
    const target = byId("gradeSubmissionsList");
    target.replaceChildren();
    const assignment = state.assignments.find(item => item.id === assignmentId);
    if (!assignment) {
        target.append(make("p", "empty-state", "Select an assignment to review submissions."));
        return;
    }
    if (state.submissionErrors.has(assignment.id)) {
        target.append(make("p", "empty-state", "Could not load submissions. Check Firestore permissions and retry."));
        return;
    }
    const submissions = state.submissions.get(assignment.id) || [];
    if (!submissions.length) {
        target.append(make("p", "empty-state", "No students have submitted this assignment yet."));
        return;
    }
    submissions.forEach(submission => {
        const record = make("article", "management-record");
        const details = make("div");
        const student = state.students.find(item =>
            item.studentUid === submission.studentUid && item.classId === assignment.classId
        );
        details.append(make("h4", "", student?.studentName || "Assigned student"));
        details.append(make("p", "", `${submission.status} · ${formatDate(submission.submittedAt)}`));
        details.append(make("p", "", submission.answer));
        if (submission.status === "graded") {
            details.append(make("p", "", `Grade: ${submission.score}/${assignment.totalPoints}`));
            if (submission.feedback) details.append(make("p", "", `Feedback: ${submission.feedback}`));
        }
        const form = make("form", "inline-grade");
        form.dataset.studentUid = submission.studentUid;
        const score = make("input");
        score.type = "number";
        score.min = "0";
        score.max = String(assignment.totalPoints);
        score.step = "0.5";
        score.required = true;
        score.value = submission.score ?? "";
        score.setAttribute("aria-label", "Grade");
        const feedback = make("textarea");
        feedback.maxLength = 1000;
        feedback.placeholder = "Feedback (optional)";
        feedback.value = submission.feedback || "";
        const save = make("button", "record-action", "Save grade");
        save.type = "submit";
        form.append(score, feedback, save);
        details.append(form);
        record.append(details);
        target.append(record);
    });
}

function setClassSelectors() {
    [
        "sessionClass",
        "assignmentClass",
        "resourceClass",
        "announcementClass"
    ].forEach(id => setClassOptions(id));
    const available = state.classes.length > 0;
    ["sessionForm", "assignmentForm", "resourceForm", "announcementForm"]
        .forEach(id => {
            byId(id).querySelector("button[type='submit']").disabled = !available;
        });
}

function applyDataResult(result, stateKey, elementId, fallback) {
    if (result.status === "fulfilled") {
        state[stateKey] = result.value;
        return true;
    }
    console.error(`Could not load teacher ${stateKey}:`, result.reason);
    state[stateKey] = [];
    const target = byId(elementId);
    if (target) {
        if (elementId === "studentRosterBody") {
            const row = make("tr");
            const cell = make("td", "", `${fallback} ${result.reason?.message || ""}`.trim());
            cell.colSpan = 3;
            row.append(cell);
            target.replaceChildren(row);
        } else {
            target.replaceChildren(make("p", "empty-state", `${fallback} ${result.reason?.message || ""}`.trim()));
        }
    }
    return false;
}

async function loadTeacherData() {
    const results = await Promise.allSettled([
        window.FluentFirebase.listTeacherClasses(),
        window.FluentFirebase.listTeacherStudents(),
        window.FluentFirebase.listTeacherSessions(),
        window.FluentFirebase.listTeacherAssignments(),
        window.FluentFirebase.listTeacherResources(),
        window.FluentFirebase.listTeacherAnnouncements()
    ]);

    const classOk = applyDataResult(results[0], "classes", "teacherClassesGrid",
        "Could not load approved classes. Publish the current Firestore rules.");
    const studentsOk = applyDataResult(results[1], "students", "studentRosterBody",
        "Could not load the approved student roster. Publish the current Firestore rules.");
    const sessionsOk = applyDataResult(results[2], "sessions", "teacherScheduleList",
        "Could not load the schedule.");
    const assignmentsOk = applyDataResult(results[3], "assignments", "teacherAssignmentsList",
        "Could not load assignments.");
    const resourcesOk = applyDataResult(results[4], "resources", "teacherResourcesList",
        "Could not load resources.");
    const announcementsOk = applyDataResult(results[5], "announcements", "teacherAnnouncementsList",
        "Could not load class messages.");

    setClassSelectors();
    if (studentsOk) renderStudents();
    if (classOk && studentsOk) renderClasses();
    if (sessionsOk) renderSessions();
    if (resourcesOk) renderResources();
    if (announcementsOk) renderAnnouncements();

    if (assignmentsOk) {
        state.submissions = new Map();
        state.submissionErrors = new Set();
        const summaryResults = await Promise.allSettled(state.assignments.map(async assignment => [
            assignment.id,
            await window.FluentFirebase.listTeacherAssignmentSubmissions(assignment.id)
        ]));
        summaryResults.forEach((result, index) => {
            if (result.status === "fulfilled") {
                state.submissions.set(result.value[0], result.value[1]);
            } else {
                console.error("Could not load assignment submissions:", result.reason);
                state.submissions.set(state.assignments[index].id, []);
                state.submissionErrors.add(state.assignments[index].id);
            }
        });
        renderAssignments();
        renderGradebook(byId("gradeAssignment").value);
    } else {
        byId("pendingReviewsCount").textContent = "—";
    }

    if (classOk && studentsOk && sessionsOk) {
        updateDashboardStats();
    } else {
        ["activeClassesCount", "totalStudentsCount", "sessionsThisWeekCount"]
            .forEach(id => { byId(id).textContent = "—"; });
    }
}

function updateDashboardStats() {
    byId("activeClassesCount").textContent = String(state.classes.length);
    byId("totalStudentsCount").textContent =
        String(new Set(state.students.map(item => item.studentUid)).size);
    const now = new Date();
    const weekStart = new Date(now);
    weekStart.setHours(0, 0, 0, 0);
    weekStart.setDate(now.getDate() - ((now.getDay() + 6) % 7));
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 7);
    const count = state.sessions.filter(session => {
        const startsAt = new Date(session.startsAt);
        return session.status === "scheduled" &&
            startsAt >= weekStart && startsAt < weekEnd;
    }).length;
    byId("sessionsThisWeekCount").textContent = String(count);
}

async function handleSubmit(form, action, feedbackId, successMessage, refresh = true, resetForm = true) {
    setFeedback(feedbackId, "");
    setFormBusy(form, true);
    try {
        await action();
        if (refresh) await loadTeacherData();
        if (resetForm) {
            form.reset();
            resetEditor(form, defaultSubmitLabel(form));
        }
        setFeedback(feedbackId, successMessage, "success");
        showNotice(successMessage);
    } catch (error) {
        console.error("Teacher dashboard action failed:", error);
        setFeedback(feedbackId, error.message || "Could not save your changes.", "error");
    } finally {
        setFormBusy(form, false);
    }
}

function resetEditor(form, submitLabel) {
    delete form.dataset.editingId;
    form.querySelector("button[type='submit']").textContent = submitLabel;
}

function defaultSubmitLabel(form) {
    if (form.id === "sessionForm") return "Add session";
    if (form.id === "assignmentForm") return "Publish assignment";
    if (form.id === "resourceForm") return "Share resource";
    if (form.id === "announcementForm") return "Send to class";
    return "Save profile";
}

function dateToIso(inputValue) {
    const date = new Date(inputValue);
    if (!Number.isFinite(date.getTime())) throw new Error("Choose a valid date and time.");
    return date.toISOString();
}

function attachFormHandlers(firebase) {
    const sessionForm = byId("sessionForm");
    sessionForm.addEventListener("submit", event => {
        event.preventDefault();
        handleSubmit(sessionForm, () => firebase.saveTeacherSession({
            classId: byId("sessionClass").value,
            title: byId("sessionTitle").value,
            startsAt: dateToIso(byId("sessionStartsAt").value),
            durationMinutes: Number(byId("sessionDuration").value),
            meetingUrl: byId("sessionMeetingUrl").value,
            status: "scheduled"
        }, sessionForm.dataset.editingId || null), "sessionFeedback", "Session saved.");
    });

    const assignmentForm = byId("assignmentForm");
    assignmentForm.addEventListener("submit", event => {
        event.preventDefault();
        const current = state.assignments.find(item => item.id === assignmentForm.dataset.editingId);
        handleSubmit(assignmentForm, () => firebase.saveTeacherAssignment({
            classId: byId("assignmentClass").value,
            title: byId("assignmentTitle").value,
            description: byId("assignmentDescription").value,
            dueAt: dateToIso(byId("assignmentDueAt").value),
            totalPoints: Number(byId("assignmentPoints").value),
            status: current?.status || "published"
        }, assignmentForm.dataset.editingId || null), "assignmentFeedback", "Assignment saved.");
    });

    const resourceForm = byId("resourceForm");
    resourceForm.addEventListener("submit", event => {
        event.preventDefault();
        const current = state.resources.find(item => item.id === resourceForm.dataset.editingId);
        handleSubmit(resourceForm, () => firebase.saveTeacherResource({
            classId: byId("resourceClass").value,
            title: byId("resourceTitle").value,
            description: byId("resourceDescription").value,
            url: byId("resourceUrl").value,
            status: current?.status || "active"
        }, resourceForm.dataset.editingId || null), "resourceFeedback", "Resource saved.");
    });

    const announcementForm = byId("announcementForm");
    announcementForm.addEventListener("submit", event => {
        event.preventDefault();
        const current = state.announcements.find(item => item.id === announcementForm.dataset.editingId);
        handleSubmit(announcementForm, () => firebase.saveTeacherAnnouncement({
            classId: byId("announcementClass").value,
            title: byId("announcementTitle").value,
            message: byId("announcementMessage").value,
            status: current?.status || "active"
        }, announcementForm.dataset.editingId || null), "announcementFeedback", "Message posted.");
    });

    const profileForm = byId("teacherProfileForm");
    profileForm.addEventListener("submit", event => {
        event.preventDefault();
        handleSubmit(profileForm, async () => {
            await firebase.updateOwnTeacherProfile({
                fullName: byId("teacherProfileName").value,
                phone: byId("teacherProfilePhone").value
            });
            state.profile.fullName = byId("teacherProfileName").value.trim();
            state.profile.phone = byId("teacherProfilePhone").value.trim();
            setHeader(state.profile, state.user);
            sessionStorage.setItem("fluentflow_user", JSON.stringify({
                uid: state.user.uid,
                fullName: state.profile.fullName,
                email: state.user.email
            }));
        }, "teacherProfileFeedback", "Profile updated.", false, false);
    });

    byId("teacherPasswordReset").addEventListener("click", async event => {
        const button = event.currentTarget;
        const email = state.user.email || state.profile.email;
        if (!email) {
            setFeedback("teacherSettingsFeedback", "This account has no email address.", "error");
            return;
        }
        button.disabled = true;
        setFeedback("teacherSettingsFeedback", "");
        try {
            await firebase.requestPasswordReset(email);
            setFeedback("teacherSettingsFeedback", "Firebase accepted the password reset email request. Check inbox and spam.", "success");
        } catch (error) {
            console.error("Teacher password reset request failed:", error);
            setFeedback("teacherSettingsFeedback", error.message || "Could not send the password reset email.", "error");
        } finally {
            button.disabled = false;
        }
    });

    byId("attendanceSession").addEventListener("change", async () => {
        const sessionId = byId("attendanceSession").value;
        state.attendance = [];
        if (sessionId) {
            try {
                state.attendance = await firebase.listTeacherAttendance(sessionId);
            } catch (error) {
                console.error("Could not load attendance:", error);
                setFeedback("attendanceFeedback", error.message || "Could not load attendance.", "error");
            }
        }
        renderAttendance();
    });

    byId("attendanceForm").addEventListener("submit", event => {
        event.preventDefault();
        const form = event.currentTarget;
        const sessionId = byId("attendanceSession").value;
        const rows = [...byId("attendanceRosterBody").querySelectorAll("tr[data-student-uid]")];
        const existing = new Map(state.attendance.map(item => [item.studentUid, item]));
        const records = rows.map(row => ({
            studentUid: row.dataset.studentUid,
            status: row.querySelector("select").value,
            note: row.querySelector("input").value,
            createdAt: existing.get(row.dataset.studentUid)?.createdAt
        }));
        handleSubmit(form, async () => {
            if (!sessionId) throw new Error("Select a session before saving attendance.");
            if (!records.length || records.some(item => !item.status)) {
                throw new Error("Choose an attendance status for every student.");
            }
            await firebase.saveTeacherAttendance(sessionId, records);
            state.attendance = await firebase.listTeacherAttendance(sessionId);
            renderAttendance();
        }, "attendanceFeedback", "Attendance saved.", false, false);
    });

    byId("gradeAssignment").addEventListener("change", async event => {
        const assignmentId = event.currentTarget.value;
        if (!assignmentId) {
            renderGradebook("");
            return;
        }
        try {
            state.submissions.set(
                assignmentId,
                await firebase.listTeacherAssignmentSubmissions(assignmentId)
            );
            renderGradebook(assignmentId);
        } catch (error) {
            console.error("Could not load gradebook submissions:", error);
            byId("gradeSubmissionsList").replaceChildren(
                make("p", "empty-state", `Could not load submissions. ${error.message || ""}`)
            );
        }
    });

    byId("gradeSubmissionsList").addEventListener("submit", event => {
        const form = event.target.closest(".inline-grade");
        if (!form) return;
        event.preventDefault();
        const assignmentId = byId("gradeAssignment").value;
        const assignment = state.assignments.find(item => item.id === assignmentId);
        const score = form.querySelector("input").value;
        const feedback = form.querySelector("textarea").value;
        const button = form.querySelector("button");
        button.disabled = true;
        firebase.gradeTeacherSubmission(assignmentId, form.dataset.studentUid, score, feedback)
            .then(async () => {
                state.submissions.set(
                    assignmentId,
                    await firebase.listTeacherAssignmentSubmissions(assignmentId)
                );
                renderGradebook(assignmentId);
                renderAssignments();
                showNotice(`Grade saved for ${assignment.title}.`);
            })
            .catch(error => {
                console.error("Could not save grade:", error);
                showNotice(error.message || "Could not save the grade.", true);
                button.disabled = false;
            });
    });

    byId("teacherScheduleList").addEventListener("click", async event => {
        const button = event.target.closest("[data-session-action]");
        if (!button) return;
        const session = state.sessions.find(item => item.id === button.dataset.sessionId);
        if (!session) return;
        if (button.dataset.sessionAction === "attendance") {
            byId("attendanceSession").value = session.id;
            byId("attendanceSession").dispatchEvent(new Event("change"));
            window.location.hash = "attendance";
            return;
        }
        if (button.dataset.sessionAction === "edit") {
            byId("sessionClass").value = session.classId;
            byId("sessionTitle").value = session.title;
            byId("sessionStartsAt").value = toLocalDateTime(session.startsAt);
            byId("sessionDuration").value = session.durationMinutes;
            byId("sessionMeetingUrl").value = session.meetingUrl || "";
            byId("sessionForm").dataset.editingId = session.id;
            byId("sessionForm").querySelector("button[type='submit']").textContent = "Save changes";
            window.location.hash = "schedule";
            return;
        }
        if (button.dataset.sessionAction === "cancel" &&
            window.confirm(`Cancel "${session.title}"?`)) {
            button.disabled = true;
            try {
                await firebase.saveTeacherSession({
                    classId: session.classId,
                    title: session.title,
                    startsAt: session.startsAt,
                    durationMinutes: session.durationMinutes,
                    meetingUrl: session.meetingUrl || "",
                    status: "cancelled"
                }, session.id);
                await loadTeacherData();
                showNotice("Session cancelled.");
            } catch (error) {
                console.error("Could not cancel session:", error);
                showNotice(error.message || "Could not cancel the session.", true);
                button.disabled = false;
            }
        }
    });

    byId("teacherAssignmentsList").addEventListener("click", async event => {
        const button = event.target.closest("[data-assignment-action]");
        if (!button) return;
        const assignment = state.assignments.find(item => item.id === button.dataset.assignmentId);
        if (!assignment) return;
        if (button.dataset.assignmentAction === "review") {
            byId("gradeAssignment").value = assignment.id;
            byId("gradeAssignment").dispatchEvent(new Event("change"));
            window.location.hash = "gradebook";
            return;
        }
        if (button.dataset.assignmentAction === "edit") {
            byId("assignmentClass").value = assignment.classId;
            byId("assignmentTitle").value = assignment.title;
            byId("assignmentDescription").value = assignment.description || "";
            byId("assignmentDueAt").value = toLocalDateTime(assignment.dueAt);
            byId("assignmentPoints").value = assignment.totalPoints;
            byId("assignmentForm").dataset.editingId = assignment.id;
            byId("assignmentForm").querySelector("button[type='submit']").textContent = "Save changes";
            window.location.hash = "assignments";
            return;
        }
        if (button.dataset.assignmentAction === "restore") {
            button.disabled = true;
            try {
                await firebase.saveTeacherAssignment({ ...assignment, status: "published" }, assignment.id);
                await loadTeacherData();
                showNotice("Assignment republished.");
            } catch (error) {
                console.error("Could not republish assignment:", error);
                showNotice(error.message || "Could not republish the assignment.", true);
                button.disabled = false;
            }
            return;
        }
        if (button.dataset.assignmentAction === "archive" &&
            window.confirm(`Archive "${assignment.title}"? Students will no longer see it.`)) {
            button.disabled = true;
            try {
                await firebase.saveTeacherAssignment({
                    ...assignment,
                    status: "archived"
                }, assignment.id);
                await loadTeacherData();
                showNotice("Assignment archived.");
            } catch (error) {
                console.error("Could not archive assignment:", error);
                showNotice(error.message || "Could not archive the assignment.", true);
                button.disabled = false;
            }
        }
    });

    byId("teacherResourcesList").addEventListener("click", async event => {
        const button = event.target.closest("[data-resource-action]");
        if (!button) return;
        const resource = state.resources.find(item => item.id === button.dataset.resourceId);
        if (!resource) return;
        if (button.dataset.resourceAction === "edit") {
            byId("resourceClass").value = resource.classId;
            byId("resourceTitle").value = resource.title;
            byId("resourceDescription").value = resource.description || "";
            byId("resourceUrl").value = resource.url;
            byId("resourceForm").dataset.editingId = resource.id;
            byId("resourceForm").querySelector("button[type='submit']").textContent = "Save changes";
            window.location.hash = "resources";
            return;
        }
        if (button.dataset.resourceAction === "restore") {
            button.disabled = true;
            try {
                await firebase.saveTeacherResource({ ...resource, status: "active" }, resource.id);
                await loadTeacherData();
                showNotice("Resource restored.");
            } catch (error) {
                console.error("Could not restore resource:", error);
                showNotice(error.message || "Could not restore the resource.", true);
                button.disabled = false;
            }
            return;
        }
        if (button.dataset.resourceAction === "archive" &&
            window.confirm(`Archive "${resource.title}"?`)) {
            button.disabled = true;
            try {
                await firebase.saveTeacherResource({ ...resource, status: "archived" }, resource.id);
                await loadTeacherData();
                showNotice("Resource archived.");
            } catch (error) {
                console.error("Could not archive resource:", error);
                showNotice(error.message || "Could not archive the resource.", true);
                button.disabled = false;
            }
        }
    });

    byId("teacherAnnouncementsList").addEventListener("click", async event => {
        const button = event.target.closest("[data-announcement-action]");
        if (!button) return;
        const announcement = state.announcements.find(item => item.id === button.dataset.announcementId);
        if (!announcement) return;
        if (button.dataset.announcementAction === "edit") {
            byId("announcementClass").value = announcement.classId;
            byId("announcementTitle").value = announcement.title;
            byId("announcementMessage").value = announcement.message;
            byId("announcementForm").dataset.editingId = announcement.id;
            byId("announcementForm").querySelector("button[type='submit']").textContent = "Save changes";
            window.location.hash = "messages";
            return;
        }
        if (button.dataset.announcementAction === "restore") {
            button.disabled = true;
            try {
                await firebase.saveTeacherAnnouncement(
                    { ...announcement, status: "active" },
                    announcement.id
                );
                await loadTeacherData();
                showNotice("Class message restored.");
            } catch (error) {
                console.error("Could not restore class message:", error);
                showNotice(error.message || "Could not restore the message.", true);
                button.disabled = false;
            }
            return;
        }
        if (button.dataset.announcementAction === "archive" &&
            window.confirm(`Archive "${announcement.title}"?`)) {
            button.disabled = true;
            try {
                await firebase.saveTeacherAnnouncement(
                    { ...announcement, status: "archived" },
                    announcement.id
                );
                await loadTeacherData();
                showNotice("Class message archived.");
            } catch (error) {
                console.error("Could not archive class message:", error);
                showNotice(error.message || "Could not archive the message.", true);
                button.disabled = false;
            }
        }
    });
}

async function initialize() {
    const firebase = window.FluentFirebase;
    if (!firebase) {
        showNotice("Firebase could not be initialized. Reload the page.", true);
        return;
    }

    firebase.observeAuthState(async user => {
        if (!user) {
            window.location.replace("login.html");
            return;
        }

        try {
            const profile = await firebase.getUserProfile(user.uid);
            if (!profile || profile.role !== "teacher" || profile.status !== "active") {
                await firebase.logoutUser();
                window.location.replace("login.html");
                return;
            }

            state.user = user;
            state.profile = profile;
            sessionStorage.setItem("fluentflow_user", JSON.stringify({
                uid: user.uid,
                fullName: profile.fullName || user.displayName || "Teacher",
                email: user.email
            }));
            setHeader(profile, user);
            await loadTeacherData();
        } catch (error) {
            console.error("Teacher authorization or dashboard load failed:", error);
            showNotice(error.message || "Unable to load your teacher account.", true);
        }
    });

    document.querySelector(".sidebar-menu a.logout")?.addEventListener("click", async event => {
        event.preventDefault();
        const result = await firebase.logoutUser();
        if (!result.success) {
            showNotice(result.message || "Unable to sign out.", true);
            return;
        }
        sessionStorage.removeItem("fluentflow_user");
        window.location.replace("login.html");
    });

    attachFormHandlers(firebase);
}

document.addEventListener("DOMContentLoaded", initialize);
