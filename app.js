const lessonButtons = document.querySelectorAll(".lesson-btn");
const player = document.getElementById("lesson-player");
const currentLessonTitle = document.getElementById("current-lesson-title");
const fallbackLink = document.getElementById("youtube-fallback-link");
const customVideoForm = document.getElementById("custom-video-form");
const youtubeInput = document.getElementById("youtube-url");
const videoStatus = document.getElementById("video-status");

function setActiveVideo(videoId, titleText) {
    player.src = `https://www.youtube.com/embed/${videoId}`;
    player.title = `${titleText} (YouTube video player)`;
    currentLessonTitle.textContent = `Now playing: ${titleText}`;
    fallbackLink.href = `https://www.youtube.com/watch?v=${videoId}`;

    lessonButtons.forEach((btn) => {
        const isCurrent = btn.dataset.videoId === videoId;
        btn.setAttribute("aria-pressed", String(isCurrent));
    });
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
    lessonButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const { videoId, videoTitle } = button.dataset;
            setActiveVideo(videoId, videoTitle);
            videoStatus.textContent = "";
            delete videoStatus.dataset.state;
        });
    });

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

        checkAnswerBtn.hidden = true;
        if (currentIndex < practiceQuestions.length - 1) {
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
        loginStatus.dataset.state = "ok";
        loginStatus.textContent = `✓ Signed in as ${email} (frontend preview — connect a backend API to persist sessions).`;
    });
}
