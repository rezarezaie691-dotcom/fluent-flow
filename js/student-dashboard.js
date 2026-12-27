function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
}

function showEmpty(target, message) {
    target.replaceChildren(createElement("p", "student-empty", message));
}

function displayDate(value) {
    const date = value && typeof value.toDate === "function"
        ? value.toDate()
        : new Date(value);
    return Number.isFinite(date.getTime()) ? date.toLocaleString() : "Date not set";
}

function makeLearningCard(title, detail) {
    const card = createElement("article", "learning-card");
    card.append(createElement("h4", "", title));
    if (detail) card.append(createElement("p", "", detail));
    return card;
}

async function getTeacherProfiles(firebase, classes) {
    const teacherIds = [...new Set(classes.map(item => item.teacherId).filter(Boolean))];
    const results = await Promise.allSettled(teacherIds.map(async id => [
        id,
        await firebase.getTeacher(id)
    ]));
    const profiles = new Map();
    results.forEach((result, index) => {
        if (result.status === "fulfilled") {
            profiles.set(result.value[0], result.value[1]);
        } else {
            console.error(`Could not load teacher ${teacherIds[index]}:`, result.reason);
        }
    });
    return profiles;
}

function renderClasses(classes, teachers) {
    const target = document.getElementById("studentClassesList");
    target.replaceChildren();
    if (!classes.length) {
        showEmpty(target, "No approved classes are linked to your account yet.");
        return;
    }
    classes.forEach(classroom => {
        const teacher = teachers.get(classroom.teacherId);
        const card = makeLearningCard(
            `${classroom.course} ${classroom.level}`,
            `${classroom.classType === "private" ? "Private" : "Group"} class · ${teacher?.name || "Teacher"}`
        );
        if (teacher?.title) card.append(createElement("p", "", teacher.title));
        if (classroom.preferredTime) {
            card.append(createElement("p", "", `Preferred time: ${classroom.preferredTime}`));
        }
        target.append(card);
    });
}

function renderSchedule(sessions) {
    const target = document.getElementById("studentScheduleList");
    target.replaceChildren();
    if (!sessions.length) {
        showEmpty(target, "Your teachers have not scheduled upcoming sessions yet.");
        return;
    }
    sessions.forEach(session => {
        const card = makeLearningCard(session.title, `${session.course} ${session.level} · ${displayDate(session.startsAt)}`);
        card.append(createElement("p", "", `${session.durationMinutes} minutes`));
        if (session.meetingUrl) {
            const link = createElement("a", "", "Join online session");
            link.href = session.meetingUrl;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            card.append(link);
        }
        target.append(card);
    });
}

function renderAssignments(assignments, firebase) {
    const target = document.getElementById("studentAssignmentsList");
    target.replaceChildren();
    if (!assignments.length) {
        showEmpty(target, "There are no published assignments for your classes.");
        return;
    }

    assignments.forEach(assignment => {
        const submission = assignment.submission;
        const card = makeLearningCard(
            assignment.title,
            `${assignment.course} ${assignment.level} · Due ${displayDate(assignment.dueAt)} · ${assignment.totalPoints} points`
        );
        if (assignment.description) card.append(createElement("p", "", assignment.description));

        if (submission?.status === "graded") {
            card.append(createElement("p", "", `Graded: ${submission.score}/${assignment.totalPoints}`));
            if (submission.feedback) card.append(createElement("p", "", `Teacher feedback: ${submission.feedback}`));
        } else if (submission) {
            card.append(createElement("p", "", submission.status === "late"
                ? "Your response was submitted late and is waiting for review."
                : "Your response is waiting for your teacher to review it."));
        }

        if (submission?.status !== "graded") {
            const form = createElement("form");
            form.dataset.assignmentId = assignment.id;
            const answer = createElement("textarea");
            answer.maxLength = 5000;
            answer.required = true;
            answer.placeholder = "Write your answer or paste a shareable link (up to 5,000 characters).";
            answer.value = submission?.answer || "";
            const button = createElement("button", "", submission ? "Update response" : "Submit response");
            button.type = "submit";
            const feedback = createElement("p", "submission-feedback");
            form.append(answer, button, feedback);
            card.append(form);
        }
        target.append(card);
    });

    target.onsubmit = async event => {
        const form = event.target.closest("form[data-assignment-id]");
        if (!form) return;
        event.preventDefault();
        const button = form.querySelector("button");
        const feedback = form.querySelector(".submission-feedback");
        button.disabled = true;
        feedback.textContent = "";
        try {
            await firebase.submitTeacherAssignment(
                form.dataset.assignmentId,
                form.querySelector("textarea").value
            );
            await renderStudentLearningDashboard(firebase);
        } catch (error) {
            console.error("Could not submit assignment:", error);
            feedback.textContent = error.message || "Could not submit your response.";
        } finally {
            button.disabled = false;
        }
    };
}

function renderGrades(assignments) {
    const target = document.getElementById("studentGradesList");
    const graded = assignments.filter(item => item.submission?.status === "graded");
    target.replaceChildren();
    if (!graded.length) {
        showEmpty(target, "Your graded assignment results will appear here.");
        return null;
    }

    let earned = 0;
    let possible = 0;
    graded.forEach(assignment => {
        earned += Number(assignment.submission.score) || 0;
        possible += Number(assignment.totalPoints) || 0;
        const card = makeLearningCard(
            assignment.title,
            `${assignment.course} ${assignment.level} · ${assignment.submission.score}/${assignment.totalPoints}`
        );
        if (assignment.submission.feedback) {
            card.append(createElement("p", "", `Teacher feedback: ${assignment.submission.feedback}`));
        }
        target.append(card);
    });
    return possible ? Math.round((earned / possible) * 100) : null;
}

function renderAttendance(attendance) {
    const target = document.getElementById("studentAttendanceSummary");
    target.replaceChildren();
    const summary = createElement("div", "learning-card");
    summary.append(createElement("h4", "", "Attendance"));
    if (!attendance.length) {
        summary.append(createElement("p", "", "No attendance has been recorded yet."));
    } else {
        const counts = attendance.reduce((result, item) => {
            result[item.status] = (result[item.status] || 0) + 1;
            return result;
        }, {});
        summary.append(createElement(
            "p",
            "",
            `${attendance.length} recorded · Present ${counts.present || 0} · Late ${counts.late || 0} · Absent ${counts.absent || 0}`
        ));
    }
    target.append(summary);
}

function renderResources(resources) {
    const target = document.getElementById("studentResourcesList");
    target.replaceChildren();
    if (!resources.length) {
        showEmpty(target, "Your teachers have not shared resources yet.");
        return;
    }
    resources.forEach(resource => {
        const card = makeLearningCard(resource.title, `${resource.course} ${resource.level}`);
        if (resource.description) card.append(createElement("p", "", resource.description));
        const link = createElement("a", "", "Open resource");
        link.href = resource.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        card.append(link);
        target.append(card);
    });
}

function renderAnnouncements(announcements) {
    const target = document.getElementById("studentAnnouncementsList");
    target.replaceChildren();
    if (!announcements.length) {
        showEmpty(target, "There are no new announcements for your classes.");
        return;
    }
    announcements.forEach(announcement => {
        const card = makeLearningCard(
            announcement.title,
            `${announcement.course} ${announcement.level} · ${displayDate(announcement.createdAt)}`
        );
        card.append(createElement("p", "", announcement.message));
        target.append(card);
    });
}

function renderTeachers(classes, teachers) {
    const target = document.getElementById("studentTeachersList");
    target.replaceChildren();
    const uniqueClasses = [...new Map(classes.map(item => [item.teacherId, item])).values()];
    if (!uniqueClasses.length) {
        showEmpty(target, "Your assigned teachers will appear here after enrollment approval.");
        return;
    }
    uniqueClasses.forEach(classroom => {
        const teacher = teachers.get(classroom.teacherId);
        const card = makeLearningCard(teacher?.name || "Teacher", teacher?.title || `${classroom.course} instructor`);
        card.append(createElement("p", "", `${classroom.course} ${classroom.level}`));
        target.append(card);
    });
}

export async function renderStudentLearningDashboard(firebase) {
    const targetIds = [
        "studentClassesList",
        "studentScheduleList",
        "studentAssignmentsList",
        "studentGradesList",
        "studentAttendanceSummary",
        "studentTeachersList",
        "studentResourcesList",
        "studentAnnouncementsList"
    ];
    try {
        const data = await firebase.listStudentLearningData();
        const teachers = await getTeacherProfiles(firebase, data.classes);
        renderClasses(data.classes, teachers);
        renderSchedule(data.sessions);
        renderAssignments(data.assignments, firebase);
        const average = renderGrades(data.assignments);
        renderAttendance(data.attendance);
        renderTeachers(data.classes, teachers);
        renderResources(data.resources);
        renderAnnouncements(data.announcements);

        document.getElementById("totalCourses").textContent = String(data.classes.length);
        document.getElementById("studentAverageGrade").textContent =
            average === null ? "—" : `${average}%`;
        document.getElementById("pendingAssignmentsCount").textContent = String(
            data.assignments.filter(item => !item.submission || item.submission.status !== "graded").length
        );
        document.getElementById("attendanceRecordsCount").textContent = String(data.attendance.length);
    } catch (error) {
        console.error("Could not load student learning data:", error);
        ["totalCourses", "studentAverageGrade", "pendingAssignmentsCount", "attendanceRecordsCount"]
            .forEach(id => {
                document.getElementById(id).textContent = "—";
            });
        targetIds.forEach(id => {
            const target = document.getElementById(id);
            if (target) {
                showEmpty(target, `Learning data could not be loaded. ${error.message || ""}`.trim());
            }
        });
    }
}
