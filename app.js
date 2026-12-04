const STORAGE_KEY = "prepath_progress_v1";

const PYODIDE_SCRIPT_URL = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";
const PYODIDE_INDEX_URL = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
const PYODIDE_SRI_HASH = "sha384-i3R37b3tF+HWudsUf1VSEOY2YxwSNMqY8DQa9Z0O3xh+NkJ9o+yjcGyIi5huj+nB";

const DEFAULT_LESSONS = [
    {
        id: "916GWv2Qs08",
        title: "HTML Tutorial - Website Crash Course for Beginners",
        category: "Frontend"
    },
    {
        id: "HGTJBPNC-Gw",
        title: "HTML & CSS Full Course for Free",
        category: "Frontend"
    },
    {
        id: "hdI2bqOjy3c",
        title: "JavaScript Crash Course For Beginners",
        category: "Frontend"
    },
    {
        id: "rfscVS0vtbw",
        title: "Learn Python - Full Course for Beginners",
        category: "Programming"
    },
    {
        id: "RGOj5yH7evk",
        title: "Git and GitHub for Beginners",
        category: "Tools"
    },
    {
        id: "HXV3zeQKqGY",
        title: "SQL Tutorial - Full Database Course for Beginners",
        category: "Databases"
    },
    {
        id: "bMknfKXIFA8",
        title: "React Course - Beginner's Tutorial",
        category: "Frontend"
    },
    {
        id: "SpwzRDUQ1GI",
        title: "Learn TypeScript - Full Course for Beginners",
        category: "Frontend"
    },
    {
        id: "Oe421EPjeBE",
        title: "Node.js and Express.js Full Course",
        category: "Backend"
    },
    {
        id: "ZdU4wMyiTSs",
        title: "Data Structures Easy to Advanced Course",
        category: "Computer Science"
    },
    {
        id: "i_LwzRVP7bg",
        title: "Machine Learning for Everybody",
        category: "Data & AI"
    }
];

const CODING_PROBLEMS = [
    {
        id: "two-sum",
        label: "1. Two Sum",
        title: "1. Two Sum",
        difficulty: "Easy",
        platformName: "LeetCode",
        platformUrl: "https://leetcode.com/problems/two-sum/",
        description: "Given a list of integers nums and an integer target, return indices [i, j] of the two numbers such that they add up to target.",
        example: "Input: nums = [2, 7, 11, 15], target = 9\nOutput: [0, 1]",
        starterCode: `def two_sum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        need = target - num
        if need in seen:
            return [seen[need], i]
        seen[num] = i
    return []

print(two_sum([2, 7, 11, 15], 9))`,
        testRunner: `
assert two_sum([2, 7, 11, 15], 9) == [0, 1], "Example 1 failed"
assert two_sum([3, 2, 4], 6) == [1, 2], "Example 2 failed"
assert two_sum([3, 3], 6) == [0, 1], "Duplicate pair failed"
print("✓ Passed all 3 test cases for Two Sum!")`
    },
    {
        id: "valid-parentheses",
        label: "2. Valid Parentheses",
        title: "2. Valid Parentheses",
        difficulty: "Easy",
        platformName: "LeetCode",
        platformUrl: "https://leetcode.com/problems/valid-parentheses/",
        description: "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', return True if the input brackets are closed in the correct order.",
        example: "Input: s = \"()[]{}\"\nOutput: True\n\nInput: s = \"(]\"\nOutput: False",
        starterCode: `def is_valid(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
        else:
            stack.append(ch)
    return len(stack) == 0

print(is_valid("()[]{}"))
print(is_valid("(]"))`,
        testRunner: `
assert is_valid("()") is True, "() failed"
assert is_valid("()[]{}") is True, "()[]{} failed"
assert is_valid("(]") is False, "(] failed"
assert is_valid("([)]") is False, "([)] failed"
assert is_valid("{[]}") is True, "{[]} failed"
print("✓ Passed all 5 test cases for Valid Parentheses!")`
    },
    {
        id: "buy-sell-stock",
        label: "3. Best Time to Buy & Sell Stock",
        title: "3. Best Time to Buy and Sell Stock",
        difficulty: "Easy",
        platformName: "LeetCode",
        platformUrl: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
        description: "Given a list prices where prices[i] is the stock price on day i, return the maximum profit from one buy and one later sell (or 0 if no profit is possible).",
        example: "Input: prices = [7, 1, 5, 3, 6, 4]\nOutput: 5  (buy at 1, sell at 6)",
        starterCode: `def max_profit(prices):
    min_price = float("inf")
    best = 0
    for price in prices:
        min_price = min(min_price, price)
        best = max(best, price - min_price)
    return best

print(max_profit([7, 1, 5, 3, 6, 4]))`,
        testRunner: `
assert max_profit([7, 1, 5, 3, 6, 4]) == 5, "Example 1 failed"
assert max_profit([7, 6, 4, 3, 1]) == 0, "Decreasing prices failed"
assert max_profit([2, 4, 1]) == 2, "Two-day profit failed"
print("✓ Passed all 3 test cases for Best Time to Buy & Sell Stock!")`
    },
    {
        id: "maximum-subarray",
        label: "4. Maximum Subarray",
        title: "4. Maximum Subarray (Kadane's Algorithm)",
        difficulty: "Medium",
        platformName: "LeetCode",
        platformUrl: "https://leetcode.com/problems/maximum-subarray/",
        description: "Given a non-empty integer array nums, find the contiguous subarray with the largest sum and return its sum.",
        example: "Input: nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]\nOutput: 6  (subarray [4, -1, 2, 1])",
        starterCode: `def max_subarray(nums):
    current = nums[0]
    best = nums[0]
    for n in nums[1:]:
        current = max(n, current + n)
        best = max(best, current)
    return best

print(max_subarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]))`,
        testRunner: `
assert max_subarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]) == 6, "Example 1 failed"
assert max_subarray([1]) == 1, "Single element failed"
assert max_subarray([-5, -2, -9]) == -2, "All negative failed"
print("✓ Passed all 3 test cases for Maximum Subarray!")`
    },
    {
        id: "binary-search",
        label: "5. Binary Search",
        title: "5. Binary Search",
        difficulty: "Easy",
        platformName: "LeetCode",
        platformUrl: "https://leetcode.com/problems/binary-search/",
        description: "Given a sorted list of unique integers nums and a target value, return the index of target in O(log n) time, or -1 if it is not present.",
        example: "Input: nums = [-1, 0, 3, 5, 9, 12], target = 9\nOutput: 4",
        starterCode: `def binary_search(nums, target):
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

print(binary_search([-1, 0, 3, 5, 9, 12], 9))`,
        testRunner: `
assert binary_search([-1, 0, 3, 5, 9, 12], 9) == 4, "Found target failed"
assert binary_search([-1, 0, 3, 5, 9, 12], 2) == -1, "Missing target failed"
assert binary_search([5], 5) == 0, "Single element failed"
print("✓ Passed all 3 test cases for Binary Search!")`
    },
    {
        id: "fizz-buzz",
        label: "6. FizzBuzz Sequence",
        title: "6. FizzBuzz Sequence",
        difficulty: "Easy",
        platformName: "HackerRank / Codewars",
        platformUrl: "https://www.hackerrank.com/domains/python",
        description: "Given an integer n, return a list of strings from 1 to n replacing multiples of 3 with 'Fizz', multiples of 5 with 'Buzz', and multiples of both with 'FizzBuzz'.",
        example: "Input: n = 5\nOutput: ['1', '2', 'Fizz', '4', 'Buzz']",
        starterCode: `def fizz_buzz(n):
    result = []
    for i in range(1, n + 1):
        if i % 15 == 0:
            result.append("FizzBuzz")
        elif i % 3 == 0:
            result.append("Fizz")
        elif i % 5 == 0:
            result.append("Buzz")
        else:
            result.append(str(i))
    return result

print(fizz_buzz(15))`,
        testRunner: `
assert fizz_buzz(3) == ["1", "2", "Fizz"], "n=3 failed"
assert fizz_buzz(5) == ["1", "2", "Fizz", "4", "Buzz"], "n=5 failed"
assert fizz_buzz(15)[-1] == "FizzBuzz", "n=15 failed"
print("✓ Passed all 3 test cases for FizzBuzz Sequence!")`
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
        prompt: "4. Which attributes should be included when opening an external link in a new tab with target=\"_blank\"?",
        options: [
            "rel=\"noopener noreferrer\"",
            "download=\"true\"",
            "tabindex=\"1\"",
            "role=\"button\""
        ],
        correctIndex: 0,
        explanation: "Adding rel=\"noopener noreferrer\" prevents the new tab from accessing window.opener and avoids sending referrer details."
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
    const coding = {};
    CODING_PROBLEMS.forEach((problem) => {
        coding[problem.id] = {
            solved: false,
            solvedAt: null
        };
    });
    return {
        studentEmail: "",
        lessons,
        coding,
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

        const mergedCoding = { ...fallback.coding };
        if (parsed.coding && typeof parsed.coding === "object") {
            Object.keys(mergedCoding).forEach((id) => {
                if (parsed.coding[id]) {
                    mergedCoding[id] = {
                        solved: Boolean(parsed.coding[id].solved),
                        solvedAt: parsed.coding[id].solvedAt || null
                    };
                }
            });
        }

        return {
            studentEmail: typeof parsed.studentEmail === "string" ? parsed.studentEmail : "",
            lessons: mergedLessons,
            coding: mergedCoding,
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

let pyodideLoaderPromise = null;

function getPyodideRuntime() {
    if (pyodideLoaderPromise) {
        return pyodideLoaderPromise;
    }

    const { promise, resolve, reject } = Promise.withResolvers();
    pyodideLoaderPromise = promise;

    const initRuntime = () => {
        if (typeof globalThis.loadPyodide !== "function") {
            pyodideLoaderPromise = null;
            reject(new Error("Pyodide loader did not initialize."));
            return;
        }
        globalThis.loadPyodide({ indexURL: PYODIDE_INDEX_URL })
            .then(resolve)
            .catch((err) => {
                pyodideLoaderPromise = null;
                reject(err);
            });
    };

    if (typeof globalThis.loadPyodide === "function") {
        initRuntime();
        return promise;
    }

    const script = document.createElement("script");
    script.src = PYODIDE_SCRIPT_URL;
    script.integrity = PYODIDE_SRI_HASH;
    script.crossOrigin = "anonymous";
    script.referrerPolicy = "no-referrer";
    script.async = true;
    script.addEventListener("load", initRuntime, { once: true });
    script.addEventListener("error", () => {
        pyodideLoaderPromise = null;
        reject(new Error("Could not load the Python 3 WebAssembly runtime. Check your network connection."));
    }, { once: true });
    document.head.appendChild(script);

    return promise;
}

async function executePythonSnippet(userCode, testCode = "") {
    const pyodide = await getPyodideRuntime();
    pyodide.globals.set("_prepath_user_code", userCode);
    pyodide.globals.set("_prepath_test_code", testCode);

    const runnerScript = `
import io
import contextlib
import traceback

_stdout_buf = io.StringIO()
_stderr_buf = io.StringIO()
_ns = {}
_ok = True

with contextlib.redirect_stdout(_stdout_buf), contextlib.redirect_stderr(_stderr_buf):
    try:
        exec(_prepath_user_code, _ns)
        if _prepath_test_code:
            exec(_prepath_test_code, _ns)
    except Exception:
        _ok = False
        traceback.print_exc()

[_ok, _stdout_buf.getvalue(), _stderr_buf.getvalue()]
`;
    const resultProxy = await pyodide.runPythonAsync(runnerScript);
    const [ok, stdout, stderr] = resultProxy.toJs();
    resultProxy.destroy();
    return { ok, stdout, stderr };
}

const videoLibrary = document.getElementById("video-library");
const videoStatus = document.getElementById("video-status");

if (videoLibrary) {
    const lessonCompleteButtons = videoLibrary.querySelectorAll(".lesson-complete-btn");

    const syncAllLessonButtons = () => {
        const progress = loadProgress();
        lessonCompleteButtons.forEach((button) => {
            const { videoId, videoTitle } = button.dataset;
            const completed = Boolean(progress.lessons[videoId]?.completed);
            button.setAttribute("aria-pressed", String(completed));
            button.textContent = completed ? "✓ Completed" : "Mark completed";
            button.setAttribute(
                "aria-label",
                completed ? `✓ Completed: ${videoTitle}` : `Mark completed: ${videoTitle}`
            );
        });
    };

    lessonCompleteButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const { videoId, videoTitle } = button.dataset;
            const progress = loadProgress();
            const entry = progress.lessons[videoId];
            if (!entry) return;
            entry.completed = !entry.completed;
            entry.completedAt = entry.completed ? new Date().toISOString() : null;
            saveProgress(progress);
            syncAllLessonButtons();
            if (videoStatus) {
                videoStatus.dataset.state = "ok";
                videoStatus.textContent = entry.completed
                    ? `✓ Marked "${videoTitle}" as completed on your Dashboard.`
                    : `Updated "${videoTitle}" to in progress.`;
            }
        });
    });

    syncAllLessonButtons();
}

const problemTabs = document.getElementById("problem-tabs");
const problemTitle = document.getElementById("problem-title");
const problemDifficulty = document.getElementById("problem-difficulty");
const problemSolvedBadge = document.getElementById("problem-solved-badge");
const problemDescription = document.getElementById("problem-description");
const problemExample = document.getElementById("problem-example");
const problemExternalLink = document.getElementById("problem-external-link");
const pythonCodeEditor = document.getElementById("python-code");
const runPythonBtn = document.getElementById("run-python-btn");
const runTestsBtn = document.getElementById("run-tests-btn");
const resetCodeBtn = document.getElementById("reset-code-btn");
const compilerStatus = document.getElementById("compiler-status");
const pythonOutput = document.getElementById("python-output");

if (problemTabs && pythonCodeEditor && runPythonBtn && runTestsBtn && resetCodeBtn && pythonOutput) {
    let activeProblem = CODING_PROBLEMS[0];

    const syncProblemView = () => {
        const progress = loadProgress();
        const isSolved = Boolean(progress.coding[activeProblem.id]?.solved);

        problemTitle.textContent = activeProblem.title;
        problemDifficulty.textContent = activeProblem.difficulty;
        problemDifficulty.dataset.level = activeProblem.difficulty.toLowerCase();
        problemSolvedBadge.dataset.state = isSolved ? "done" : "pending";
        problemSolvedBadge.textContent = isSolved ? "✓ Solved" : "○ Unsolved";
        problemDescription.textContent = activeProblem.description;
        problemExample.textContent = activeProblem.example;
        problemExternalLink.href = activeProblem.platformUrl;
        problemExternalLink.textContent = `Open on ${activeProblem.platformName}`;

        problemTabs.querySelectorAll(".problem-btn").forEach((btn) => {
            btn.setAttribute("aria-pressed", String(btn.dataset.problemId === activeProblem.id));
        });
    };

    const tabButtons = CODING_PROBLEMS.map((problem) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "problem-btn";
        btn.dataset.problemId = problem.id;
        btn.textContent = problem.label;
        btn.addEventListener("click", () => {
            activeProblem = problem;
            pythonCodeEditor.value = problem.starterCode;
            compilerStatus.textContent = "";
            delete compilerStatus.dataset.state;
            pythonOutput.textContent = `Loaded "${problem.title}". Click "Run Code" or "Run Practice Tests".`;
            syncProblemView();
        });
        return btn;
    });

    problemTabs.replaceChildren(...tabButtons);

    const requestedProblem = new URLSearchParams(window.location.search).get("problem");
    const matchedProblem = CODING_PROBLEMS.find((p) => p.id === requestedProblem);
    if (matchedProblem) {
        activeProblem = matchedProblem;
    }
    pythonCodeEditor.value = activeProblem.starterCode;
    syncProblemView();

    const runInCompiler = async (withTests) => {
        runPythonBtn.disabled = true;
        runTestsBtn.disabled = true;
        compilerStatus.dataset.state = "ok";
        compilerStatus.textContent = "Loading Python 3 runtime and running code...";

        try {
            const { ok, stdout, stderr } = await executePythonSnippet(
                pythonCodeEditor.value,
                withTests ? activeProblem.testRunner : ""
            );
            const combined = [stdout.trimEnd(), stderr.trimEnd()].filter(Boolean).join("\n");
            pythonOutput.textContent = combined || "(Program finished with no output)";

            if (ok) {
                compilerStatus.dataset.state = "ok";
                if (withTests) {
                    const progress = loadProgress();
                    progress.coding[activeProblem.id] = {
                        solved: true,
                        solvedAt: new Date().toISOString()
                    };
                    saveProgress(progress);
                    syncProblemView();
                    compilerStatus.textContent = `✓ All tests passed for ${activeProblem.title}! Progress saved to Dashboard.`;
                } else {
                    compilerStatus.textContent = "✓ Python code executed successfully.";
                }
            } else {
                compilerStatus.dataset.state = "error";
                compilerStatus.textContent = "✕ Python reported an error or failed assertion. Check the output below.";
            }
        } catch (err) {
            compilerStatus.dataset.state = "error";
            compilerStatus.textContent = `✕ ${err.message}`;
            pythonOutput.textContent = String(err);
        } finally {
            runPythonBtn.disabled = false;
            runTestsBtn.disabled = false;
        }
    };

    runPythonBtn.addEventListener("click", () => runInCompiler(false));
    runTestsBtn.addEventListener("click", () => runInCompiler(true));
    resetCodeBtn.addEventListener("click", () => {
        pythonCodeEditor.value = activeProblem.starterCode;
        compilerStatus.dataset.state = "ok";
        compilerStatus.textContent = "Starter code restored.";
        pythonOutput.textContent = `Starter code reset for "${activeProblem.title}".`;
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
        quizFeedback.textContent = "";
        delete quizFeedback.dataset.state;

        quizProgressLabel.textContent = `Question ${currentIndex + 1} of ${practiceQuestions.length}`;
        quizProgress.value = currentIndex;
        quizProgress.textContent = `${Math.round((currentIndex / practiceQuestions.length) * 100)}%`;
        quizScoreLabel.textContent = `Score: ${score} / ${practiceQuestions.length}`;

        const optionNodes = q.options.map((optionText, idx) => {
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
            return wrapper;
        });

        quizOptions.replaceChildren(...optionNodes);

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
    const statCoding = document.getElementById("stat-coding");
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
        const totalCoding = CODING_PROBLEMS.length;
        const solvedCoding = CODING_PROBLEMS.filter((problem) => progress.coding[problem.id]?.solved).length;
        const totalQuestions = progress.quiz.totalQuestions;
        const bestScore = progress.quiz.bestScore;

        const totalUnits = totalLessons + totalCoding + totalQuestions;
        const earnedUnits = completedLessons + solvedCoding + bestScore;
        const overallPct = Math.round((earnedUnits / totalUnits) * 100);
        const bestPct = Math.round((bestScore / totalQuestions) * 100);

        if (progress.studentEmail) {
            studentGreeting.textContent = `Signed in as ${progress.studentEmail}. Track your YouTube lessons, Python challenges, and quiz scores.`;
        } else {
            studentGreeting.textContent = "Guest session. Sign in on the Log in page or start watching and coding to track progress.";
        }

        overallProgress.value = overallPct;
        overallProgress.textContent = `${overallPct}%`;
        overallProgressPercent.textContent = `${overallPct}%`;
        overallProgressSummary.textContent = `${completedLessons} of ${totalLessons} video lessons · ${solvedCoding} of ${totalCoding} coding challenges · Best quiz ${bestScore} of ${totalQuestions}.`;

        statLessons.textContent = `${completedLessons} / ${totalLessons}`;
        if (statCoding) {
            statCoding.textContent = `${solvedCoding} / ${totalCoding}`;
        }
        statBestScore.textContent = `${bestScore} / ${totalQuestions}`;
        statBestPercent.textContent = `${bestPct}% accuracy`;
        statLastScore.textContent = progress.quiz.lastScore === null ? "Not started" : `${progress.quiz.lastScore} / ${totalQuestions}`;
        statLastUpdated.textContent = progress.quiz.lastUpdated
            ? `Last completed ${formatDateLabel(progress.quiz.lastUpdated)}`
            : "Complete the practice quiz to log a score.";
        statAttempts.textContent = String(progress.quiz.attempts);

        const rows = [];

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
                : "Video link ready";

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
            watchLink.href = `https://www.youtube.com/watch?v=${lesson.id}`;
            watchLink.target = "_blank";
            watchLink.rel = "noopener noreferrer";
            watchLink.setAttribute("aria-label", `Watch on YouTube: ${lesson.title}`);
            watchLink.textContent = "Watch";

            actionsWrap.append(toggleBtn, watchLink);
            actionCell.appendChild(actionsWrap);

            row.append(titleCell, catCell, statusCell, detailCell, actionCell);
            rows.push(row);
        });

        CODING_PROBLEMS.forEach((problem) => {
            const entry = progress.coding[problem.id];
            const row = document.createElement("tr");

            const titleCell = document.createElement("th");
            titleCell.scope = "row";
            titleCell.textContent = problem.title;

            const catCell = document.createElement("td");
            catCell.textContent = `Python (${problem.difficulty})`;

            const statusCell = document.createElement("td");
            const badge = document.createElement("span");
            badge.className = "status-badge";
            badge.dataset.state = entry.solved ? "done" : "pending";
            badge.textContent = entry.solved ? "✓ Solved" : "○ Unsolved";
            statusCell.appendChild(badge);

            const detailCell = document.createElement("td");
            detailCell.textContent = entry.solved
                ? `Solved ${formatDateLabel(entry.solvedAt)}`
                : `${problem.platformName} practice`;

            const actionCell = document.createElement("td");
            const solveLink = document.createElement("a");
            solveLink.className = "inline-link";
            solveLink.href = `index.html?problem=${encodeURIComponent(problem.id)}#coding`;
            solveLink.setAttribute("aria-label", `Solve in Python Lab: ${problem.title}`);
            solveLink.textContent = "Solve in Python Lab";
            actionCell.appendChild(solveLink);

            row.append(titleCell, catCell, statusCell, detailCell, actionCell);
            rows.push(row);
        });

        const quizRow = document.createElement("tr");
        const quizTitle = document.createElement("th");
        quizTitle.scope = "row";
        quizTitle.textContent = "Web Foundations Practice Quiz";

        const quizCat = document.createElement("td");
        quizCat.textContent = "Interactive Quiz";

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
        practiceLink.textContent = "Start quiz";
        quizActionCell.appendChild(practiceLink);

        quizRow.append(quizTitle, quizCat, quizStatusCell, quizDetail, quizActionCell);
        rows.push(quizRow);

        tableBody.replaceChildren(...rows);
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
                dashboardStatus.textContent = "✓ All lesson, Python challenge, and quiz progress has been reset.";
                renderDashboard();
            }
        });
    }

    renderDashboard();
}
