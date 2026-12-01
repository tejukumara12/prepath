const STORAGE_KEY = "prepath_progress_v1";

const DEFAULT_LESSONS = [
    {
        id: "916GWv2Qs08",
        title: "HTML Tutorial - Website Crash Course for Beginners",
        category: "YouTube Lesson 1"
    },
    {
        id: "HGTJBPNC-Gw",
        title: "HTML & CSS Full Course for Free",
        category: "YouTube Lesson 2"
    },
    {
        id: "hdI2bqOjy3c",
        title: "JavaScript Crash Course For Beginners",
        category: "YouTube Lesson 3"
    }
];

const practiceQuestions = [
    {
        prompt: "1. Which HTML element should enclose the main content of a webpage?",
        options: [
            "<div class=\"main\">",
            "<main>",
            "<section class=\"body\">",
            "<article>"
        ],
        correctIndex: 1,
        explanation: "Use one <main> landmark per page so assistive technologies can jump straight to the primary content."
    },
    {
        prompt: "2. Which CSS property creates responsive card columns without media queries?",
        options: [
            "grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));",
            "position: fixed;",
            "float: left;",
            "display: inline;"
        ],
        correctIndex: 0,
        explanation: "CSS Grid auto-fit with minmax() lets cards wrap and grow automatically across screen sizes."
    },
    {
        prompt: "3. Which method stops a form submission from reloading the page in JavaScript?",
        options: [
            "event.stopPropagation()",
            "form.clear()",
            "event.preventDefault()",
            "window.stop()"
        ],
        correctIndex: 2,
        explanation: "Calling event.preventDefault() inside the submit listener lets you handle answers dynamically."
    },
    {
        prompt: "4. Why should every YouTube <iframe> include a descriptive title attribute?",
        options: [
            "To increase video resolution automatically",
            "To give screen reader users an accessible name for the embedded frame",
            "To enable fullscreen mode",
            "To skip browser security checks"
        ],
        correctIndex: 1,
        explanation: "Screen readers rely on the iframe's title attribute to announce what the embedded video is about."
    }
];

function createDefaultProgress() {
    const lessons = {};
    DEFAULT_LESSONS.forEach((lesson) => {
        lessons[lesson.id] = {
            completed: false,
            completedAt: null
        };
    });
    return {
        studentEmail: "",
        lessons,
        quiz: {
            attempts: 0,
            bestScore: 0,
            lastScore: null,
            totalQuestions: practiceQuestions.length,
            lastUpdated: null
        }
    };
}

function loadProgress() {
    const fallback = createDefaultProgress();
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return fallback;
        const parsed = JSON.parse(raw);
        const mergedLessons = { ...fallback.lessons };
        if (parsed.lessons && typeof parsed.lessons === "object") {
            Object.keys(mergedLessons).forEach((id) => {
                if (parsed.lessons[id]) {
                    mergedLessons[id] = {
                        completed: Boolean(parsed.lessons[id].completed),
                        completedAt: parsed.lessons[id].completedAt || null
                    };
                }
            });
        }
        return {
            studentEmail: typeof parsed.studentEmail === "string" ? parsed.studentEmail : "",
            lessons: mergedLessons,
            quiz: {
                attempts: Number(parsed.quiz?.attempts) || 0,
                bestScore: Number(parsed.quiz?.bestScore) || 0,
                lastScore: parsed.quiz?.lastScore === null || parsed.quiz?.lastScore === undefined ? null : Number(parsed.quiz.lastScore),
                totalQuestions: practiceQuestions.length,
                lastUpdated: parsed.quiz?.lastUpdated || null
            }
        };
    } catch {
        return fallback;
    }
}

function saveProgress(state) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
        // Ignore storage write errors in restricted browsing contexts
    }
}

function formatDateLabel(isoString) {
    if (!isoString) return "Not yet";
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return "Recently";
    return date.toLocaleString(undefined, {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit"
    });
}

const lessonButtons = document.querySelectorAll(".lesson-btn");
const player = document.getElementById("lesson-player");
const currentLessonTitle = document.getElementById("current-lesson-title");
const fallbackLink = document.getElementById("youtube-fallback-link");
const toggleLessonCompleteBtn = document.getElementById("toggle-lesson-complete");
const customVideoForm = document.getElementById("custom-video-form");
const youtubeInput = document.getElementById("youtube-url");
const videoStatus = document.getElementById("video-status");

let activeVideoId = DEFAULT_LESSONS[0].id;

function syncLessonCompleteButton() {
    if (!toggleLessonCompleteBtn) return;
    const progress = loadProgress();
    const record = progress.lessons[activeVideoId];
    if (!record) {
        toggleLessonCompleteBtn.hidden = true;
        return;
    }
    toggleLessonCompleteBtn.hidden = false;
    toggleLessonCompleteBtn.setAttribute("aria-pressed", String(record.completed));
    toggleLessonCompleteBtn.textContent = record.completed ? "✓ Lesson completed" : "Mark lesson completed";
}

function setActiveVideo(videoId, titleText) {
    activeVideoId = videoId;
    player.src = `https://www.youtube.com/embed/${videoId}`;
    player.title = `${titleText} (YouTube video player)`;
    currentLessonTitle.textContent = `Now playing: ${titleText}`;
    fallbackLink.href = `https://www.youtube.com/watch?v=${videoId}`;

    lessonButtons.forEach((btn) => {
        const isCurrent = btn.dataset.videoId === videoId;
        btn.setAttribute("aria-pressed", String(isCurrent));
    });

    syncLessonCompleteButton();
}

function extractYouTubeId(rawValue) {
    const trimmed = rawValue.trim();
    if (/^[A-Za-z0-9_-]{11}$/.test(trimmed)) {
        return trimmed;
    }

    try {
        const parsed = new URL(trimmed);
        const host = parsed.hostname.replace(/^www\./, "");

        if (host === "youtu.be") {
            const id = parsed.pathname.slice(1).split("/")[0];
            return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
        }

        if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
            const vParam = parsed.searchParams.get("v");
            if (vParam && /^[A-Za-z0-9_-]{11}$/.test(vParam)) {
                return vParam;
            }
            const parts = parsed.pathname.split("/").filter(Boolean);
            if ((parts[0] === "embed" || parts[0] === "shorts" || parts[0] === "live") && /^[A-Za-z0-9_-]{11}$/.test(parts[1] || "")) {
                return parts[1];
            }
        }
    } catch {
        return null;
    }

    return null;
}

if (player && customVideoForm && youtubeInput && videoStatus) {
    const requestedVideo = new URLSearchParams(window.location.search).get("video");
    const matchedLesson = DEFAULT_LESSONS.find((item) => item.id === requestedVideo);
    if (matchedLesson) {
        setActiveVideo(matchedLesson.id, matchedLesson.title);
    } else {
        syncLessonCompleteButton();
    }

    lessonButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const { videoId, videoTitle } = button.dataset;
            setActiveVideo(videoId, videoTitle);
            videoStatus.textContent = "";
            delete videoStatus.dataset.state;
        });
    });

    if (toggleLessonCompleteBtn) {
        toggleLessonCompleteBtn.addEventListener("click", () => {
            const progress = loadProgress();
            const entry = progress.lessons[activeVideoId];
            if (!entry) return;
            entry.completed = !entry.completed;
            entry.completedAt = entry.completed ? new Date().toISOString() : null;
            saveProgress(progress);
            syncLessonCompleteButton();
            videoStatus.dataset.state = "ok";
            videoStatus.textContent = entry.completed
                ? "✓ Lesson marked as completed on your Dashboard."
                : "Lesson marked as in progress.";
        });
    }

    customVideoForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const videoId = extractYouTubeId(youtubeInput.value);

        if (!videoId) {
            youtubeInput.setAttribute("aria-invalid", "true");
            videoStatus.dataset.state = "error";
            videoStatus.textContent = "✕ Please enter a valid YouTube link or 11-character video ID.";
            youtubeInput.focus();
            return;
        }

        youtubeInput.removeAttribute("aria-invalid");
        setActiveVideo(videoId, `Custom YouTube Video (${videoId})`);
        videoStatus.dataset.state = "ok";
        videoStatus.textContent = `✓ Loaded YouTube video ${videoId}.`;
        customVideoForm.reset();
    });

    youtubeInput.addEventListener("input", () => {
        youtubeInput.removeAttribute("aria-invalid");
    });
}

const practiceForm = document.getElementById("practice-form");
const questionText = document.getElementById("question-text");
const quizOptions = document.getElementById("quiz-options");
const quizProgress = document.getElementById("quiz-progress");
const quizProgressLabel = document.getElementById("quiz-progress-label");
const quizScoreLabel = document.getElementById("quiz-score-label");
const quizFeedback = document.getElementById("quiz-feedback");
const checkAnswerBtn = document.getElementById("check-answer-btn");
const nextQuestionBtn = document.getElementById("next-question-btn");
const restartQuizBtn = document.getElementById("restart-quiz-btn");

if (practiceForm && questionText && quizOptions) {
    let currentIndex = 0;
    let score = 0;
    let answeredCurrent = false;

    const renderQuestion = () => {
        const q = practiceQuestions[currentIndex];
        answeredCurrent = false;

        questionText.textContent = q.prompt;
        quizOptions.textContent = "";
        quizFeedback.textContent = "";
        delete quizFeedback.dataset.state;

        quizProgressLabel.textContent = `Question ${currentIndex + 1} of ${practiceQuestions.length}`;
        quizProgress.value = currentIndex;
        quizProgress.textContent = `${Math.round((currentIndex / practiceQuestions.length) * 100)}%`;
        quizScoreLabel.textContent = `Score: ${score} / ${practiceQuestions.length}`;

        q.options.forEach((optionText, idx) => {
            const wrapper = document.createElement("div");
            wrapper.className = "choice-item";

            const input = document.createElement("input");
            input.type = "radio";
            input.name = "answer";
            input.id = `opt-${idx}`;
            input.value = String(idx);
            input.className = "choice-input";

            const label = document.createElement("label");
            label.htmlFor = input.id;
            label.className = "choice-label";

            const span = document.createElement("span");
            span.textContent = optionText;
            label.appendChild(span);

            wrapper.append(input, label);
            quizOptions.appendChild(wrapper);
        });

        checkAnswerBtn.hidden = false;
        nextQuestionBtn.hidden = true;
        restartQuizBtn.hidden = true;
    };

    practiceForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if (answeredCurrent) {
            return;
        }

        const selected = practiceForm.querySelector('input[name="answer"]:checked');
        if (!selected) {
            quizFeedback.dataset.state = "incorrect";
            quizFeedback.textContent = "✕ Please select an answer before checking.";
            const firstOption = practiceForm.querySelector('input[name="answer"]');
            if (firstOption) {
                firstOption.focus();
            }
            return;
        }

        answeredCurrent = true;
        const q = practiceQuestions[currentIndex];
        const chosenIndex = Number(selected.value);

        if (chosenIndex === q.correctIndex) {
            score += 1;
            quizFeedback.dataset.state = "correct";
            quizFeedback.textContent = `✓ Correct! ${q.explanation}`;
        } else {
            quizFeedback.dataset.state = "incorrect";
            quizFeedback.textContent = `✕ Not quite. The right answer is "${q.options[q.correctIndex]}". ${q.explanation}`;
        }

        quizProgress.value = currentIndex + 1;
        quizProgress.textContent = `${Math.round(((currentIndex + 1) / practiceQuestions.length) * 100)}%`;
        quizScoreLabel.textContent = `Score: ${score} / ${practiceQuestions.length}`;

        practiceForm.querySelectorAll('input[name="answer"]').forEach((radio) => {
            radio.disabled = true;
        });

        const isLastQuestion = currentIndex === practiceQuestions.length - 1;
        if (isLastQuestion) {
            const progress = loadProgress();
            progress.quiz.attempts += 1;
            progress.quiz.lastScore = score;
            progress.quiz.bestScore = Math.max(progress.quiz.bestScore, score);
            progress.quiz.lastUpdated = new Date().toISOString();
            saveProgress(progress);
        }

        checkAnswerBtn.hidden = true;
        if (!isLastQuestion) {
            nextQuestionBtn.hidden = false;
            nextQuestionBtn.focus();
        } else {
            restartQuizBtn.hidden = false;
            restartQuizBtn.focus();
        }
    });

    nextQuestionBtn.addEventListener("click", () => {
        currentIndex += 1;
        renderQuestion();
        const firstOption = practiceForm.querySelector('input[name="answer"]');
        if (firstOption) {
            firstOption.focus();
        }
    });

    restartQuizBtn.addEventListener("click", () => {
        currentIndex = 0;
        score = 0;
        renderQuestion();
        const firstOption = practiceForm.querySelector('input[name="answer"]');
        if (firstOption) {
            firstOption.focus();
        }
    });

    renderQuestion();
}

const loginForm = document.getElementById("login-form");

if (loginForm) {
    const passwordInput = document.getElementById("current-password");
    const togglePasswordBtn = document.getElementById("toggle-password");
    const loginStatus = document.getElementById("login-status");
    const forgotLink = document.getElementById("forgot-password-link");
    const forgotHelp = document.getElementById("forgot-help");

    const linkError = (el, shown) => {
        const errorId = el.dataset.error;
        if (!errorId) return;
        const ids = (el.getAttribute("aria-describedby") || "").split(/\s+/).filter((id) => id && id !== errorId);
        if (shown) ids.push(errorId);
        if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
        else el.removeAttribute("aria-describedby");
    };

    const announcer = document.createElement("div");
    announcer.setAttribute("aria-live", "polite");
    announcer.classList.add("visually-hidden");
    document.body.append(announcer);
    let announceTimer;
    let announcedField;

    const spokenText = (node) => {
        const copy = node.cloneNode(true);
        copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
        copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => n.replaceWith(`${n.getAttribute("aria-label")}: `));
        return copy.textContent.replace(/\s+/g, " ").trim();
    };

    const announceError = (el) => {
        const error = document.getElementById(el.dataset.error);
        if (!error) return;
        const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : "";
        clearTimeout(announceTimer);
        announcer.textContent = "";
        announcedField = el;
        announceTimer = setTimeout(() => {
            announcer.textContent = label + spokenText(error);
        }, 500);
    };

    const supportsUserInvalid = CSS.supports("selector(:user-invalid)");
    const flagged = new WeakSet();
    const announced = new WeakSet();
    const dirtyState = new WeakMap();

    const syncAria = (el, announce = false, forceInvalid = false) => {
        if (!el.matches?.("input, select, textarea")) return;
        const invalid = supportsUserInvalid ? el.matches(":user-invalid") : forceInvalid;

        if (!supportsUserInvalid) {
            const state = dirtyState.get(el);
            if (state?.hasBlurred && state?.hasInteracted) {
                el.classList.toggle("user-invalid-fallback", !el.validity.valid);
                el.classList.toggle("user-valid-fallback", el.validity.valid);
            }
        }

        const isInvalid = supportsUserInvalid ? invalid : el.classList.contains("user-invalid-fallback");
        if (isInvalid) {
            if (announce && !announced.has(el)) {
                announceError(el);
                announced.add(el);
            }
            el.setAttribute("aria-invalid", "true");
            linkError(el, true);
            flagged.add(el);
        } else if (flagged.has(el) || el.getAttribute("aria-invalid") !== "true") {
            el.setAttribute("aria-invalid", "false");
            linkError(el, false);
            flagged.delete(el);
            announced.delete(el);
            if (announcedField === el) {
                clearTimeout(announceTimer);
                announcer.textContent = "";
            }
        }
    };

    loginForm.querySelectorAll("input").forEach((el) => syncAria(el));

    loginForm.addEventListener("blur", (e) => {
        if (!supportsUserInvalid && e.target.matches?.("input")) {
            const state = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
            state.hasBlurred = true;
            dirtyState.set(e.target, state);
        }
        syncAria(e.target, true, !e.target.validity?.valid);
    }, true);

    loginForm.addEventListener("input", (e) => {
        if (!supportsUserInvalid && e.target.matches?.("input")) {
            const state = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
            state.hasInteracted = true;
            dirtyState.set(e.target, state);
        }
        if (e.target.hasAttribute("aria-invalid")) {
            syncAria(e.target, false, !e.target.validity?.valid);
        }
    });

    loginForm.addEventListener("invalid", (e) => {
        announced.add(e.target);
        if (!supportsUserInvalid) {
            dirtyState.set(e.target, { hasInteracted: true, hasBlurred: true });
        }
        syncAria(e.target, false, true);
    }, true);

    if (togglePasswordBtn && passwordInput) {
        togglePasswordBtn.addEventListener("click", () => {
            const showing = passwordInput.type === "text";
            passwordInput.type = showing ? "password" : "text";
            togglePasswordBtn.setAttribute("aria-pressed", String(!showing));
            togglePasswordBtn.textContent = showing ? "Show password" : "Hide password";
        });
    }

    if (forgotLink && forgotHelp) {
        forgotLink.addEventListener("click", () => {
            forgotHelp.hidden = false;
        });
    }

    loginForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!loginForm.checkValidity()) {
            const firstInvalid = loginForm.querySelector(":invalid");
            if (firstInvalid) {
                firstInvalid.focus();
            }
            return;
        }

        const email = loginForm.elements.email.value.trim();
        const progress = loadProgress();
        progress.studentEmail = email;
        saveProgress(progress);

        loginStatus.dataset.state = "ok";
        loginStatus.textContent = `✓ Signed in as ${email}. Your dashboard profile has been updated.`;
    });
}

const dashboardRoot = document.getElementById("dashboard-root");

if (dashboardRoot) {
    const studentGreeting = document.getElementById("student-greeting");
    const overallProgress = document.getElementById("overall-progress");
    const overallProgressPercent = document.getElementById("overall-progress-percent");
    const overallProgressSummary = document.getElementById("overall-progress-summary");
    const statLessons = document.getElementById("stat-lessons");
    const statBestScore = document.getElementById("stat-best-score");
    const statBestPercent = document.getElementById("stat-best-percent");
    const statLastScore = document.getElementById("stat-last-score");
    const statLastUpdated = document.getElementById("stat-last-updated");
    const statAttempts = document.getElementById("stat-attempts");
    const tableBody = document.getElementById("progress-table-body");
    const dashboardStatus = document.getElementById("dashboard-status");
    const openResetDialogBtn = document.getElementById("open-reset-dialog");
    const resetDialog = document.getElementById("reset-dialog");

    const renderDashboard = () => {
        const progress = loadProgress();
        const totalLessons = DEFAULT_LESSONS.length;
        const completedLessons = DEFAULT_LESSONS.filter((lesson) => progress.lessons[lesson.id]?.completed).length;
        const totalQuestions = progress.quiz.totalQuestions;
        const bestScore = progress.quiz.bestScore;

        const totalUnits = totalLessons + totalQuestions;
        const earnedUnits = completedLessons + bestScore;
        const overallPct = Math.round((earnedUnits / totalUnits) * 100);
        const bestPct = Math.round((bestScore / totalQuestions) * 100);

        if (progress.studentEmail) {
            studentGreeting.textContent = `Signed in as ${progress.studentEmail}. Track your completed video lessons and practice quiz scores.`;
        } else {
            studentGreeting.textContent = "Guest session. Sign in on the Log in page or start watching lessons to track your progress.";
        }

        overallProgress.value = overallPct;
        overallProgress.textContent = `${overallPct}%`;
        overallProgressPercent.textContent = `${overallPct}%`;
        overallProgressSummary.textContent = `${completedLessons} of ${totalLessons} video lessons completed · Best quiz score ${bestScore} of ${totalQuestions}.`;

        statLessons.textContent = `${completedLessons} / ${totalLessons}`;
        statBestScore.textContent = `${bestScore} / ${totalQuestions}`;
        statBestPercent.textContent = `${bestPct}% accuracy`;
        statLastScore.textContent = progress.quiz.lastScore === null ? "Not started" : `${progress.quiz.lastScore} / ${totalQuestions}`;
        statLastUpdated.textContent = progress.quiz.lastUpdated
            ? `Last completed ${formatDateLabel(progress.quiz.lastUpdated)}`
            : "Complete the practice quiz to log a score.";
        statAttempts.textContent = String(progress.quiz.attempts);

        tableBody.textContent = "";

        DEFAULT_LESSONS.forEach((lesson) => {
            const entry = progress.lessons[lesson.id];
            const row = document.createElement("tr");

            const titleCell = document.createElement("th");
            titleCell.scope = "row";
            titleCell.textContent = lesson.title;

            const catCell = document.createElement("td");
            catCell.textContent = lesson.category;

            const statusCell = document.createElement("td");
            const badge = document.createElement("span");
            badge.className = "status-badge";
            badge.dataset.state = entry.completed ? "done" : "pending";
            badge.textContent = entry.completed ? "✓ Completed" : "○ In progress";
            statusCell.appendChild(badge);

            const detailCell = document.createElement("td");
            detailCell.textContent = entry.completed
                ? `Completed ${formatDateLabel(entry.completedAt)}`
                : "Video lesson ready";

            const actionCell = document.createElement("td");
            const actionsWrap = document.createElement("div");
            actionsWrap.className = "table-actions";

            const toggleBtn = document.createElement("button");
            toggleBtn.type = "button";
            toggleBtn.className = "btn btn-secondary table-btn";
            toggleBtn.textContent = entry.completed ? "Mark incomplete" : "Mark complete";
            toggleBtn.addEventListener("click", () => {
                const latest = loadProgress();
                const target = latest.lessons[lesson.id];
                target.completed = !target.completed;
                target.completedAt = target.completed ? new Date().toISOString() : null;
                saveProgress(latest);
                dashboardStatus.dataset.state = "ok";
                dashboardStatus.textContent = target.completed
                    ? `✓ Marked "${lesson.title}" as completed.`
                    : `Updated "${lesson.title}" to in progress.`;
                renderDashboard();
            });

            const watchLink = document.createElement("a");
            watchLink.className = "inline-link";
            watchLink.href = `index.html?video=${encodeURIComponent(lesson.id)}#videos`;
            watchLink.textContent = "Watch";

            actionsWrap.append(toggleBtn, watchLink);
            actionCell.appendChild(actionsWrap);

            row.append(titleCell, catCell, statusCell, detailCell, actionCell);
            tableBody.appendChild(row);
        });

        const quizRow = document.createElement("tr");
        const quizTitle = document.createElement("th");
        quizTitle.scope = "row";
        quizTitle.textContent = "Web Foundations Practice Quiz";

        const quizCat = document.createElement("td");
        quizCat.textContent = "Interactive Practice";

        const quizStatusCell = document.createElement("td");
        const quizBadge = document.createElement("span");
        quizBadge.className = "status-badge";
        const quizMastered = progress.quiz.bestScore === totalQuestions;
        quizBadge.dataset.state = quizMastered ? "done" : "pending";
        quizBadge.textContent = quizMastered
            ? "✓ Mastered"
            : progress.quiz.attempts > 0
                ? "○ Practiced"
                : "○ Not started";
        quizStatusCell.appendChild(quizBadge);

        const quizDetail = document.createElement("td");
        quizDetail.textContent = progress.quiz.attempts > 0
            ? `Best ${progress.quiz.bestScore}/${totalQuestions} (${progress.quiz.attempts} attempts)`
            : "4 questions waiting";

        const quizActionCell = document.createElement("td");
        const practiceLink = document.createElement("a");
        practiceLink.className = "inline-link";
        practiceLink.href = "index.html#practice";
        practiceLink.textContent = "Start practice";
        quizActionCell.appendChild(practiceLink);

        quizRow.append(quizTitle, quizCat, quizStatusCell, quizDetail, quizActionCell);
        tableBody.appendChild(quizRow);
    };

    if (openResetDialogBtn && resetDialog) {
        openResetDialogBtn.addEventListener("click", () => {
            resetDialog.showModal();
        });

        resetDialog.addEventListener("close", () => {
            const action = resetDialog.returnValue;
            resetDialog.returnValue = "";
            if (action === "reset") {
                const current = loadProgress();
                const fresh = createDefaultProgress();
                fresh.studentEmail = current.studentEmail;
                saveProgress(fresh);
                dashboardStatus.dataset.state = "ok";
                dashboardStatus.textContent = "✓ All lesson and quiz progress has been reset.";
                renderDashboard();
            }
        });
    }

    renderDashboard();
}
