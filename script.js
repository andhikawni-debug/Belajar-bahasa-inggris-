// ==============================
// CEK DATA
// ==============================
if (typeof vocabulary === "undefined" || typeof categories === "undefined") {
    document.addEventListener("DOMContentLoaded", () => {
        const el = document.getElementById("app-status");
        if (el) el.textContent = "⚠️ Gagal memuat vocabulary.js.";
    });
    throw new Error("vocabulary.js tidak termuat.");
}

if (vocabulary.length < 200) {
    setTimeout(() => {
        showToast("⚠️ Data masih " + vocabulary.length + " kata. Pastikan vocabulary.js sudah 200 kata.");
    }, 500);
}

// ==============================
// SUARA KLIK (Web Audio API)
// ==============================
let audioCtx = null;

function playClickSound() {
    try {
        if (!audioCtx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;
            audioCtx = new AudioContext();
        }
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.value = 800;
        gain.gain.value = 0.08;
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.06);
    } catch (e) {}
}

function playSuccessSound() {
    try {
        if (!audioCtx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;
            audioCtx = new AudioContext();
        }
        [523, 659, 784].forEach((freq, i) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = "sine";
            osc.frequency.value = freq;
            gain.gain.setValueAtTime(0.08, audioCtx.currentTime + i * 0.08);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + i * 0.08 + 0.15);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(audioCtx.currentTime + i * 0.08);
            osc.stop(audioCtx.currentTime + i * 0.08 + 0.15);
        });
    } catch (e) {}
}

// Pasang suara klik ke semua button
document.addEventListener("click", function(e) {
    const btn = e.target.closest("button");
    if (btn && !btn.disabled) playClickSound();
});

// ==============================
// STATE
// ==============================
let currentCategory = "";
let currentWord = 0;
let learnedWords = [];
let searchQuery = "";
let searchFilter = "all";

let quizQuestions = [];
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;
let quizDirection = "mixed";
let quizPool = [];

let typingQuestions = [];
let typingIndex = 0;
let typingScore = 0;
let typingAnswered = false;

let flashcardPool = [];
let flashcardIndex = 0;
let flashcardRevealed = false;

let listeningQuestions = [];
let listeningIndex = 0;
let listeningScore = 0;
let listeningAnswered = false;

let matchingPairs = [];
let matchingLeft = [];
let matchingRight = [];
let matchingSelected = null;
let matchingMatchedCount = 0;
let matchingAttempts = 0;

let srsData = {};
let dailyStats = { date: "", count: 0 };
let streakData = { streak: 0, lastDate: "" };

// ==============================
// INIT
// ==============================
try {
    const stored = localStorage.getItem("englishMasterLearnedWords");
    learnedWords = stored ? JSON.parse(stored) : [];
    if (!Array.isArray(learnedWords)) learnedWords = [];
} catch (e) { learnedWords = []; }

try {
    const storedSrs = localStorage.getItem("englishMasterSRS");
    const raw = storedSrs ? JSON.parse(storedSrs) : {};
    srsData = {};
    if (raw && typeof raw === "object") {
        const maxFuture = Date.now() + 90 * 86400000;
        Object.keys(raw).forEach(word => {
            const item = raw[word];
            if (item && typeof item === "object" &&
                typeof item.box === "number" &&
                typeof item.due === "number" &&
                typeof item.correct === "number" &&
                typeof item.wrong === "number") {
                if (item.due > maxFuture) item.due = Date.now();
                if (item.due < 0) item.due = 0;
                srsData[word] = item;
            }
        });
    }
} catch (e) { srsData = {}; }

try {
    const storedDaily = localStorage.getItem("englishMasterDaily");
    dailyStats = storedDaily ? JSON.parse(storedDaily) : { date: "", count: 0 };
} catch (e) { dailyStats = { date: "", count: 0 }; }

try {
    const storedStreak = localStorage.getItem("englishMasterStreak");
    streakData = storedStreak ? JSON.parse(storedStreak) : { streak: 0, lastDate: "" };
} catch (e) { streakData = { streak: 0, lastDate: "" }; }

try {
    const storedTheme = localStorage.getItem("englishMasterTheme");
    if (storedTheme === "dark") {
        document.body.classList.add("dark");
        const btn = document.getElementById("theme-toggle");
        if (btn) btn.textContent = "☀️";
    }
} catch (e) {}

// ==============================
// UTILITAS
// ==============================
function getWords() {
    return vocabulary
        .filter(item => item[5] === currentCategory)
        .map(item => ({
            word: item[0], meaning: item[1], pronunciation: item[2],
            example: item[3], translation: item[4], category: item[5]
        }));
}

function setPage(title, description, content) {
    document.getElementById("page-title").textContent = title;
    document.getElementById("page-description").textContent = description;
    document.getElementById("page-content").innerHTML = content;
}

function saveLearnedWords() {
    try {
        localStorage.setItem("englishMasterLearnedWords", JSON.stringify(learnedWords));
        return true;
    } catch (e) {
        console.error("Gagal menyimpan:", e);
        showToast("⚠️ Gagal menyimpan progres");
        return false;
    }
}

function saveSRS() { try { localStorage.setItem("englishMasterSRS", JSON.stringify(srsData)); } catch (e) {} }
function saveDaily() { try { localStorage.setItem("englishMasterDaily", JSON.stringify(dailyStats)); } catch (e) {} }
function saveStreak() { try { localStorage.setItem("englishMasterStreak", JSON.stringify(streakData)); } catch (e) {} }

function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function shuffle(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function escapeAttr(str) {
    return String(str)
        .replace(/\\/g, "\\\\").replace(/'/g, "\\'")
        .replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function getDateString(date) { return date.toISOString().slice(0, 10); }
function getTodayString() { return getDateString(new Date()); }

function updateStreakOnOpen() {
    const today = getTodayString();
    if (streakData.lastDate === today) return;

    const yesterday = getDateString(new Date(Date.now() - 86400000));
    if (streakData.lastDate === yesterday) streakData.streak += 1;
    else streakData.streak = 1;

    streakData.lastDate = today;
    saveStreak();
}

function incrementDailyCount() {
    const today = getTodayString();
    if (dailyStats.date !== today) dailyStats = { date: today, count: 0 };
    dailyStats.count++;
    saveDaily();
}

function speakWord(word) {
    if (!("speechSynthesis" in window)) { showToast("Audio tidak didukung."); return; }
    const speech = new SpeechSynthesisUtterance(word);
    speech.lang = "en-US";
    speech.rate = 0.8;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
}

function normalizeText(text) {
    return String(text).toLowerCase().trim()
        .replace(/[.,!?;:]/g, "")
        .replace(/\s+/g, " ");
}

function toggleTheme() {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    const btn = document.getElementById("theme-toggle");
    if (btn) btn.textContent = isDark ? "☀️" : "🌙";
    try { localStorage.setItem("englishMasterTheme", isDark ? "dark" : "light"); } catch (e) {}
}

// ==============================
// NAVIGASI
// ==============================
function openPage(pageName) {
    document.querySelector(".welcome").hidden = true;
    document.querySelector(".daily-progress").hidden = true;
    document.querySelector(".learning-menu").hidden = true;
    document.getElementById("learning-page").hidden = false;

    if (pageName === "vocabulary") showCategories();
    else if (pageName === "progress") showProgress();
    else if (pageName === "quiz") showQuizMenu();
    else if (pageName === "typing") showTypingMenu();
    else if (pageName === "flashcard") showFlashcardMenu();
    else if (pageName === "listening") showListeningMenu();
    else if (pageName === "matching") showMatchingMenu();
    else if (pageName === "review") showReviewPage();
    else if (pageName === "grammar") showGrammarPage();
    else { goHome(); return; }

    window.scrollTo(0, 0);
}

function goHome() {
    document.getElementById("learning-page").hidden = true;
    document.querySelector(".welcome").hidden = false;
    document.querySelector(".daily-progress").hidden = false;
    document.querySelector(".learning-menu").hidden = false;
    updateProgress();
    window.scrollTo(0, 0);
}

// ==============================
// VOCABULARY
// ==============================
function showCategories() {
    searchQuery = "";
    searchFilter = "all";
    let html = `<div style="display:grid;gap:12px;margin-top:15px;">`;

    Object.keys(categories).forEach(category => {
        const words = vocabulary.filter(item => item[5] === category);
        const learned = words.filter(item => learnedWords.includes(item[0])).length;
        const percent = words.length ? Math.round(learned / words.length * 100) : 0;

        html += `
            <button onclick="selectCategory('${escapeAttr(category)}')"
                style="padding:17px;text-align:left;background:var(--card-soft);border:0;border-radius:14px;color:var(--dark);">
                <strong>${escapeHtml(category)}</strong>
                <p style="margin-top:6px;font-size:12px;">${escapeHtml(categories[category])}</p>
                <p style="margin-top:8px;font-size:12px;">${learned}/${words.length} kata dipelajari (${percent}%)</p>
                <div style="height:7px;background:var(--border);border-radius:10px;margin-top:8px;">
                    <div style="height:7px;width:${percent}%;background:var(--blue);border-radius:10px;"></div>
                </div>
            </button>`;
    });

    html += "</div>";
    setPage("📚 Vocabulary", "Pilih kategori kosakata yang ingin dipelajari.", html);
}

function selectCategory(category) {
    currentCategory = category;
    currentWord = 0;
    searchQuery = "";
    searchFilter = "all";
    showVocabulary();
}

function showVocabulary() {
    const words = getWords();
    if (!words.length) { showCategories(); return; }
    if (currentWord >= words.length) currentWord = 0;

    const item = words[currentWord];
    const learned = learnedWords.includes(item.word);

    const html = `
        <button onclick="showCategories()" style="margin-bottom:15px;">← Kembali ke kategori</button>
        <div style="margin:15px 0;">
            <input id="word-search" type="search" placeholder="Cari kata Inggris atau artinya..."
                oninput="renderWordList()" value="${escapeHtml(searchQuery)}"
                style="width:100%;padding:13px;border:1px solid var(--border);border-radius:10px;font-size:15px;background:var(--card-bg);color:var(--dark);">
        </div>
        <select id="word-filter" onchange="renderWordList()"
            style="width:100%;padding:12px;border:1px solid var(--border);border-radius:10px;margin-bottom:15px;background:var(--card-bg);color:var(--dark);">
            <option value="all" ${searchFilter === "all" ? "selected" : ""}>Semua kosakata</option>
            <option value="learned" ${searchFilter === "learned" ? "selected" : ""}>Sudah dipelajari</option>
            <option value="unlearned" ${searchFilter === "unlearned" ? "selected" : ""}>Belum dipelajari</option>
        </select>
        <p style="color:var(--muted);margin-bottom:10px;">${escapeHtml(currentCategory)} | Kata ${currentWord + 1} dari ${words.length}</p>
        <div style="background:var(--card-soft);padding:22px;border-radius:16px;">
            <p style="color:var(--muted);">KOSAKATA INGGRIS</p>
            <h1 style="font-size:34px;color:var(--blue);margin:12px 0;">${escapeHtml(item.word)}</h1>
            <h2>${escapeHtml(item.meaning)}</h2>
            <p style="margin-top:12px;">Cara baca: ${escapeHtml(item.pronunciation)}</p>
            <button onclick="playWord()" style="margin-top:15px;">🔊 Dengarkan</button>
        </div>
        <div style="margin-top:20px;padding:15px;background:var(--card-soft);border-radius:14px;">
            <h3>Contoh kalimat</h3>
            <p style="margin-top:10px;">${escapeHtml(item.example)}</p>
            <p style="margin-top:8px;color:var(--muted);">${escapeHtml(item.translation)}</p>
        </div>
        <button onclick="toggleLearned()"
            style="width:100%;padding:14px;margin-top:18px;background:${learned ? 'var(--green)' : 'var(--blue)'};color:white;border:0;border-radius:12px;">
            ${learned ? "✓ Sudah dipelajari" : "Tandai sudah dipelajari"}
        </button>
        <div style="display:flex;gap:10px;margin-top:15px;">
            <button onclick="previousWord()" style="flex:1;padding:12px;">← Sebelumnya</button>
            <button onclick="nextWord()" style="flex:1;padding:12px;">Berikutnya →</button>
        </div>
        <div style="margin-top:25px;">
            <h3>Daftar kosakata kategori ini</h3>
            <p style="font-size:12px;color:var(--muted);margin:6px 0 12px;">Tekan kata untuk membukanya.</p>
            <div id="word-list"></div>
        </div>
    `;

    setPage("📚 " + currentCategory, "Belajar dan cari kosakata.", html);
    renderWordList();
}

function renderWordList() {
    const list = document.getElementById("word-list");
    if (!list) return;
    const searchInput = document.getElementById("word-search");
    const filterInput = document.getElementById("word-filter");
    if (!searchInput || !filterInput) return;

    searchQuery = searchInput.value.trim();
    searchFilter = filterInput.value;
    const query = searchQuery.toLowerCase();

    const results = getWords().filter(item => {
        const matchesSearch = item.word.toLowerCase().includes(query) || item.meaning.toLowerCase().includes(query);
        const isLearned = learnedWords.includes(item.word);
        const matchesFilter = searchFilter === "all" ||
            (searchFilter === "learned" && isLearned) ||
            (searchFilter === "unlearned" && !isLearned);
        return matchesSearch && matchesFilter;
    });

    let html = `<p style="font-size:12px;color:var(--muted);margin-bottom:10px;">${results.length} kosakata ditemukan</p>`;

    if (!results.length) {
        html += `<p style="padding:15px;background:var(--card-soft);border-radius:10px;">Kosakata tidak ditemukan.</p>`;
    } else {
        html += results.map(item => `
            <button onclick="openWordByName('${escapeAttr(item.word)}')"
                style="width:100%;display:flex;justify-content:space-between;align-items:center;text-align:left;padding:13px;margin-bottom:8px;border:0;border-radius:10px;background:var(--card-soft);color:var(--dark);">
                <span><strong>${escapeHtml(item.word)}</strong><br><small>${escapeHtml(item.meaning)}</small></span>
                <span>${learnedWords.includes(item.word) ? "✓" : "○"}</span>
            </button>`).join("");
    }
    list.innerHTML = html;
}

function openWordByName(word) {
    const words = getWords();
    const index = words.findIndex(item => item.word === word);
    if (index !== -1) { currentWord = index; showVocabulary(); }
}

function playWord() {
    const words = getWords();
    if (!words[currentWord]) return;
    speakWord(words[currentWord].word);
}

function nextWord() {
    const words = getWords();
    if (currentWord < words.length - 1) { currentWord++; showVocabulary(); }
    else showToast("Kamu sudah sampai di akhir kategori!");
}

function previousWord() {
    if (currentWord > 0) { currentWord--; showVocabulary(); }
}

function toggleLearned() {
    const words = getWords();
    if (!words[currentWord]) return;
    const word = words[currentWord].word;

    if (learnedWords.includes(word)) {
        learnedWords = learnedWords.filter(item => item !== word);
    } else {
        learnedWords.push(word);
        incrementDailyCount();
    }
    saveLearnedWords();
    showVocabulary();
    updateProgress();
}

// ==============================
// PROGRESS
// ==============================
function updateProgress() {
    const total = vocabulary.length;
    const learned = learnedWords.filter(word => vocabulary.some(item => item[0] === word)).length;
    const percent = total ? Math.round(learned / total * 100) : 0;

    const text = document.getElementById("progress-text");
    const fill = document.getElementById("progress-fill");
    if (text) text.textContent = learned + " dari " + total + " kata dipelajari";
    if (fill) fill.style.width = percent + "%";

    const streakEl = document.getElementById("streak-count");
    const todayEl = document.getElementById("today-count");
    if (streakEl) streakEl.textContent = streakData.streak;
    if (todayEl) todayEl.textContent = dailyStats.date === getTodayString() ? dailyStats.count : 0;
}

function showProgress() {
    const total = vocabulary.length;
    const learned = vocabulary.filter(item => learnedWords.includes(item[0])).length;
    const remaining = total - learned;
    const percent = total ? Math.round(learned / total * 100) : 0;
    const mastered = Object.values(srsData).filter(s => s.box >= 3).length;
    const totalCorrect = Object.values(srsData).reduce((a, s) => a + (s.correct || 0), 0);
    const totalWrong = Object.values(srsData).reduce((a, s) => a + (s.wrong || 0), 0);
    const accuracy = (totalCorrect + totalWrong) > 0 ? Math.round(totalCorrect / (totalCorrect + totalWrong) * 100) : 0;

    setPage("📊 Progress Belajar", "Lihat perkembangan belajar kosakatamu.", `
        <div style="background:var(--card-soft);padding:20px;border-radius:15px;">
            <h2>${percent}%</h2>
            <p>Progress keseluruhan</p>
            <div style="height:10px;background:var(--border);border-radius:10px;margin-top:12px;">
                <div style="height:10px;width:${percent}%;background:var(--blue);border-radius:10px;"></div>
            </div>
        </div>
        <div class="stat-grid">
            <div class="stat-card"><h2>${learned}</h2><p>Sudah dipelajari</p></div>
            <div class="stat-card"><h2>${remaining}</h2><p>Belum dipelajari</p></div>
            <div class="stat-card"><h2>${mastered}</h2><p>Dikuasai (SRS ≥3)</p></div>
            <div class="stat-card"><h2>${accuracy}%</h2><p>Akurasi kuis</p></div>
        </div>
        <h3 style="margin-top:22px;">Progress per kategori</h3>
        <div style="display:grid;gap:12px;margin-top:12px;">
            ${Object.keys(categories).map(category => {
                const words = vocabulary.filter(item => item[5] === category);
                const count = words.filter(item => learnedWords.includes(item[0])).length;
                const pct = words.length ? Math.round(count / words.length * 100) : 0;
                return `
                    <div style="background:var(--card-soft);padding:14px;border-radius:12px;">
                        <strong>${escapeHtml(category)}</strong>
                        <p style="font-size:12px;margin:5px 0;">${count}/${words.length} kata (${pct}%)</p>
                        <div style="height:7px;background:var(--border);border-radius:10px;">
                            <div style="height:7px;width:${pct}%;background:var(--blue);border-radius:10px;"></div>
                        </div>
                    </div>`;
            }).join("")}
        </div>
        <button onclick="goHome()" style="width:100%;padding:13px;margin-top:20px;">← Kembali ke Menu</button>
    `);
}

// ==============================
// SRS
// ==============================
function updateSRS(word, isCorrect) {
    if (!srsData[word]) srsData[word] = { box: 1, due: 0, correct: 0, wrong: 0 };
    const entry = srsData[word];

    if (isCorrect) {
        entry.correct++;
        entry.box = Math.min(5, entry.box + 1);
        const intervals = { 1: 1, 2: 3, 3: 7, 4: 14, 5: 30 };
        const days = intervals[entry.box] || 1;
        entry.due = Date.now() + days * 86400000;
    } else {
        entry.wrong++;
        entry.box = 1;
        entry.due = Date.now();
    }
    saveSRS();

    if (entry.box >= 3 && !learnedWords.includes(word)) {
        learnedWords.push(word);
        saveLearnedWords();
        updateProgress();
    }
}

function isWordDueForReview(word) {
    const srs = srsData[word];
    if (!srs) return false;
    if (srs.due <= Date.now()) return true;
    return false;
}

// ==============================
// WORD QUIZ
// ==============================
function showQuizMenu() {
    let categoryOptions = `<option value="all">Semua kategori</option>`;
    Object.keys(categories).forEach(c => {
        categoryOptions += `<option value="${escapeAttr(c)}">${escapeHtml(c)}</option>`;
    });

    setPage("🧩 Word Quiz", "Pilih pengaturan kuis sebelum mulai.", `
        <div style="background:var(--card-soft);padding:18px;border-radius:14px;">
            <label style="display:block;margin-bottom:6px;font-weight:600;">Kategori</label>
            <select id="quiz-category" style="width:100%;padding:12px;border:1px solid var(--border);border-radius:10px;margin-bottom:14px;background:var(--card-bg);color:var(--dark);">${categoryOptions}</select>
            <label style="display:block;margin-bottom:6px;font-weight:600;">Arah</label>
            <select id="quiz-direction" style="width:100%;padding:12px;border:1px solid var(--border);border-radius:10px;margin-bottom:14px;background:var(--card-bg);color:var(--dark);">
                <option value="mixed">Campuran</option>
                <option value="en-id">Inggris → Indonesia</option>
                <option value="id-en">Indonesia → Inggris</option>
            </select>
            <label style="display:block;margin-bottom:6px;font-weight:600;">Jumlah soal</label>
            <select id="quiz-count" style="width:100%;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--card-bg);color:var(--dark);">
                <option value="5">5 soal</option><option value="10">10 soal</option><option value="20">20 soal</option>
            </select>
            <button onclick="startQuiz()" style="width:100%;padding:14px;margin-top:16px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">🚀 Mulai Kuis</button>
        </div>
        <button onclick="goHome()" style="width:100%;padding:13px;margin-top:15px;">← Kembali ke Menu</button>
    `);
}

function startQuiz() {
    const categoryEl = document.getElementById("quiz-category");
    const directionEl = document.getElementById("quiz-direction");
    const countEl = document.getElementById("quiz-count");
    const category = categoryEl ? categoryEl.value : "all";
    quizDirection = directionEl ? directionEl.value : "mixed";
    const count = parseInt(countEl ? countEl.value : "5", 10) || 5;

    quizPool = vocabulary
        .filter(item => category === "all" || item[5] === category)
        .map(item => ({ word: item[0], meaning: item[1], category: item[5] }));

    if (quizPool.length < 4) { showToast("Butuh minimal 4 kata."); return; }

    const totalQuestions = Math.min(count, quizPool.length);
    quizQuestions = [];
    const shuffledPool = shuffle(quizPool);

    for (let i = 0; i < totalQuestions; i++) {
        const correctItem = shuffledPool[i];
        const isEnToId = quizDirection === "en-id" ? true : quizDirection === "id-en" ? false : Math.random() < 0.5;
        const questionText = isEnToId ? correctItem.word : correctItem.meaning;
        const correctAnswer = isEnToId ? correctItem.meaning : correctItem.word;
        const distractors = shuffle(quizPool.filter(item => item.word !== correctItem.word)).slice(0, 3);
        const options = shuffle([correctAnswer, ...distractors.map(d => isEnToId ? d.meaning : d.word)]);
        quizQuestions.push({ question: questionText, correctAnswer, options, isEnToId, correctWord: correctItem.word });
    }

    quizIndex = 0; quizScore = 0; quizAnswered = false;
    renderQuiz();
}

function renderQuiz() {
    if (quizIndex >= quizQuestions.length) { showQuizResult(); return; }

    const q = quizQuestions[quizIndex];
    const progress = `${quizIndex + 1} / ${quizQuestions.length}`;
    const directionLabel = q.isEnToId ? "Inggris → Indonesia" : "Indonesia → Inggris";

    const optionsHtml = q.options.map((opt, idx) => {
        const isCorrect = quizAnswered && opt === q.correctAnswer;
        const isWrong = quizAnswered && opt !== q.correctAnswer;
        let bg = "var(--card-soft)";
        if (isCorrect) bg = "#c8f0d8";
        if (isWrong) bg = "#fde0e0";
        return `<button onclick="answerQuiz(${idx})" ${quizAnswered ? "disabled" : ""}
            style="width:100%;padding:14px;margin-bottom:10px;background:${bg};border:0;border-radius:10px;text-align:left;color:var(--dark);font-size:14px;${quizAnswered ? 'cursor:default;' : ''}">
            ${escapeHtml(opt)}</button>`;
    }).join("");

    const speakText = q.isEnToId ? q.question : q.correctAnswer;
    const speakEncoded = encodeURIComponent(speakText);

    setPage("🧩 Word Quiz", "Jawab soal dengan benar.", `
        <button onclick="showQuizMenu()" style="margin-bottom:15px;">← Kembali ke pengaturan</button>
        <div style="background:var(--card-soft);padding:12px;border-radius:10px;margin-bottom:15px;">
            <p style="font-size:12px;color:var(--muted);">Soal ${progress} • ${directionLabel}</p>
            <p style="font-size:12px;color:var(--muted);">Skor: ${quizScore}</p>
        </div>
        <div style="background:var(--card-soft);padding:22px;border-radius:16px;margin-bottom:15px;">
            <p style="color:var(--muted);font-size:12px;">${q.isEnToId ? "Apa arti kata berikut?" : "Apa bahasa Inggris dari kata berikut?"}</p>
            <h2 style="margin-top:10px;font-size:24px;color:var(--blue);">${escapeHtml(q.question)}</h2>
            <button onclick="speakWord(decodeURIComponent('${speakEncoded}'))"
                style="margin-top:10px;padding:8px 14px;font-size:13px;">🔊 Dengarkan</button>
        </div>
        <div>${optionsHtml}</div>
        ${quizAnswered ? `<button onclick="nextQuestion()" style="width:100%;padding:14px;margin-top:10px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">
            ${quizIndex + 1 < quizQuestions.length ? "Soal Berikutnya →" : "Lihat Hasil →"}</button>` : ""}
    `);
}

function answerQuiz(selectedIndex) {
    if (quizAnswered) return;
    const q = quizQuestions[quizIndex];
    const selected = q.options[selectedIndex];
    quizAnswered = true;
    const isCorrect = selected === q.correctAnswer;
    if (isCorrect) {
        quizScore++;
        playSuccessSound();
    }
    updateSRS(q.correctWord, isCorrect);
    renderQuiz();
}

function nextQuestion() { quizAnswered = false; quizIndex++; renderQuiz(); }

function showQuizResult() {
    const total = quizQuestions.length;
    const percent = total ? Math.round(quizScore / total * 100) : 0;
    let message;
    if (percent === 100) message = "🏆 Sempurna! Kamu hebat!";
    else if (percent >= 80) message = "🎉 Bagus sekali!";
    else if (percent >= 60) message = "👍 Lumayan, terus berlatih!";
    else if (percent >= 40) message = "💪 Jangan menyerah, coba lagi!";
    else message = "📚 Yuk pelajari lagi kosakatanya!";

    setPage("🏁 Hasil Kuis", "Berikut hasil kuis kamu.", `
        <div style="background:var(--card-soft);padding:25px;border-radius:16px;text-align:center;">
            <p style="font-size:14px;color:var(--muted);">Skor Kamu</p>
            <h1 style="font-size:52px;color:var(--blue);margin:10px 0;">${quizScore}/${total}</h1>
            <p style="font-size:18px;font-weight:600;">${percent}%</p>
            <p style="margin-top:14px;font-size:15px;">${message}</p>
        </div>
        <div style="display:grid;gap:10px;margin-top:20px;">
            <button onclick="startQuiz()" style="width:100%;padding:14px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">🔁 Ulangi Kuis</button>
            <button onclick="showQuizMenu()" style="width:100%;padding:14px;">⚙️ Ubah Pengaturan</button>
            <button onclick="goHome()" style="width:100%;padding:14px;">🏠 Kembali ke Menu</button>
        </div>
    `);
}

// ==============================
// TYPING QUIZ
// ==============================
function showTypingMenu() {
    let categoryOptions = `<option value="all">Semua kategori</option>`;
    Object.keys(categories).forEach(c => {
        categoryOptions += `<option value="${escapeAttr(c)}">${escapeHtml(c)}</option>`;
    });

    setPage("✍️ Typing Quiz", "Ketik jawaban yang benar.", `
        <div style="background:var(--card-soft);padding:18px;border-radius:14px;">
            <label style="display:block;margin-bottom:6px;font-weight:600;">Kategori</label>
            <select id="typing-category" style="width:100%;padding:12px;border:1px solid var(--border);border-radius:10px;margin-bottom:14px;background:var(--card-bg);color:var(--dark);">${categoryOptions}</select>
            <label style="display:block;margin-bottom:6px;font-weight:600;">Arah</label>
            <select id="typing-direction" style="width:100%;padding:12px;border:1px solid var(--border);border-radius:10px;margin-bottom:14px;background:var(--card-bg);color:var(--dark);">
                <option value="mixed">Campuran</option>
                <option value="en-id">Inggris → Indonesia</option>
                <option value="id-en">Indonesia → Inggris</option>
            </select>
            <label style="display:block;margin-bottom:6px;font-weight:600;">Jumlah soal</label>
            <select id="typing-count" style="width:100%;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--card-bg);color:var(--dark);">
                <option value="5">5 soal</option><option value="10">10 soal</option>
            </select>
            <button onclick="startTyping()" style="width:100%;padding:14px;margin-top:16px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">🚀 Mulai Typing</button>
        </div>
        <button onclick="goHome()" style="width:100%;padding:13px;margin-top:15px;">← Kembali ke Menu</button>
    `);
}

function startTyping() {
    const categoryEl = document.getElementById("typing-category");
    const directionEl = document.getElementById("typing-direction");
    const countEl = document.getElementById("typing-count");
    const category = categoryEl ? categoryEl.value : "all";
    const direction = directionEl ? directionEl.value : "mixed";
    const count = parseInt(countEl ? countEl.value : "5", 10) || 5;

    const pool = vocabulary
        .filter(item => category === "all" || item[5] === category)
        .map(item => ({ word: item[0], meaning: item[1], category: item[5] }));

    if (pool.length < 1) { showToast("Tidak ada kata."); return; }

    const total = Math.min(count, pool.length);
    typingQuestions = [];
    const shuffled = shuffle(pool);

    for (let i = 0; i < total; i++) {
        const item = shuffled[i];
        const isEnToId = direction === "en-id" ? true : direction === "id-en" ? false : Math.random() < 0.5;
        typingQuestions.push({
            question: isEnToId ? item.word : item.meaning,
            correctAnswer: isEnToId ? item.meaning : item.word,
            isEnToId,
            correctWord: item.word
        });
    }

    typingIndex = 0; typingScore = 0; typingAnswered = false;
    renderTyping();
}

function renderTyping() {
    if (typingIndex >= typingQuestions.length) { showTypingResult(); return; }

    const q = typingQuestions[typingIndex];
    const progress = `${typingIndex + 1} / ${typingQuestions.length}`;

    setPage("✍️ Typing Quiz", "Ketik jawaban yang benar.", `
        <button onclick="showTypingMenu()" style="margin-bottom:15px;">← Kembali ke pengaturan</button>
        <div style="background:var(--card-soft);padding:12px;border-radius:10px;margin-bottom:15px;">
            <p style="font-size:12px;color:var(--muted);">Soal ${progress}</p>
            <p style="font-size:12px;color:var(--muted);">Skor: ${typingScore}</p>
        </div>
        <div style="background:var(--card-soft);padding:22px;border-radius:16px;margin-bottom:15px;">
            <p style="color:var(--muted);font-size:12px;">${q.isEnToId ? "Ketik arti kata berikut:" : "Ketik bahasa Inggris dari kata berikut:"}</p>
            <h2 style="margin-top:10px;font-size:26px;color:var(--blue);">${escapeHtml(q.question)}</h2>
        </div>
        <input id="typing-input" class="typing-input"
            type="text" placeholder="Ketik jawaban di sini..."
            autocomplete="off" autocapitalize="off" spellcheck="false"
            ${typingAnswered ? "disabled" : ""}
            onkeydown="if(event.key==='Enter'){submitTyping();}">
        ${typingAnswered ? `
            <div style="margin-top:15px;padding:16px;border-radius:12px;background:#f0fdf4;color:#14532d;">
                <p style="font-size:13px;color:#166534;">Jawaban benar:</p>
                <p style="font-size:18px;font-weight:700;margin-top:4px;">${escapeHtml(q.correctAnswer)}</p>
            </div>
            <button onclick="nextTyping()" style="width:100%;padding:14px;margin-top:14px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">
                ${typingIndex + 1 < typingQuestions.length ? "Soal Berikutnya →" : "Lihat Hasil →"}
            </button>
        ` : `
            <button onclick="submitTyping()" style="width:100%;padding:14px;margin-top:15px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">
                ✓ Cek Jawaban
            </button>
        `}
    `);

    if (!typingAnswered) {
        setTimeout(() => {
            const inp = document.getElementById("typing-input");
            if (inp) inp.focus();
        }, 100);
    }
}

function submitTyping() {
    if (typingAnswered) return;
    const input = document.getElementById("typing-input");
    if (!input) return;

    const userAnswer = input.value;
    if (!userAnswer.trim()) { showToast("Ketik jawaban dulu!"); return; }

    const q = typingQuestions[typingIndex];
    typingAnswered = true;

    const isCorrect = normalizeText(userAnswer) === normalizeText(q.correctAnswer);
    if (isCorrect) {
        typingScore++;
        playSuccessSound();
    }

    updateSRS(q.correctWord, isCorrect);
    renderTyping();
}

function nextTyping() { typingAnswered = false; typingIndex++; renderTyping(); }

function showTypingResult() {
    const total = typingQuestions.length;
    const percent = total ? Math.round(typingScore / total * 100) : 0;
    let message;
    if (percent === 100) message = "🏆 Sempurna! Ejaanmu tepat semua!";
    else if (percent >= 80) message = "🎉 Bagus sekali!";
    else if (percent >= 60) message = "👍 Lumayan, terus berlatih!";
    else if (percent >= 40) message = "💪 Jangan menyerah, coba lagi!";
    else message = "📚 Yuk pelajari lagi kosakatanya!";

    setPage("🏁 Hasil Typing", "Berikut hasil kuis ketik kamu.", `
        <div style="background:var(--card-soft);padding:25px;border-radius:16px;text-align:center;">
            <p style="font-size:14px;color:var(--muted);">Skor Kamu</p>
            <h1 style="font-size:52px;color:var(--blue);margin:10px 0;">${typingScore}/${total}</h1>
            <p style="font-size:18px;font-weight:600;">${percent}%</p>
            <p style="margin-top:14px;font-size:15px;">${message}</p>
        </div>
        <div style="display:grid;gap:10px;margin-top:20px;">
            <button onclick="startTyping()" style="width:100%;padding:14px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">🔁 Ulangi</button>
            <button onclick="showTypingMenu()" style="width:100%;padding:14px;">⚙️ Ubah Pengaturan</button>
            <button onclick="goHome()" style="width:100%;padding:14px;">🏠 Kembali ke Menu</button>
        </div>
    `);
}

// ==============================
// MATCHING GAME (2 KOLOM + GARIS)
// ==============================
function showMatchingMenu() {
    let categoryOptions = `<option value="all">Semua kategori</option>`;
    Object.keys(categories).forEach(c => {
        categoryOptions += `<option value="${escapeAttr(c)}">${escapeHtml(c)}</option>`;
    });

    setPage("🎮 Matching Game", "Cocokkan 5 kata Inggris dengan 5 arti Indonesia.", `
        <div style="background:var(--card-soft);padding:18px;border-radius:14px;">
            <label style="display:block;margin-bottom:6px;font-weight:600;">Kategori</label>
            <select id="match-category" style="width:100%;padding:12px;border:1px solid var(--border);border-radius:10px;margin-bottom:14px;background:var(--card-bg);color:var(--dark);">${categoryOptions}</select>
            <button onclick="startMatching()" style="width:100%;padding:14px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">🚀 Mulai Matching</button>
        </div>
        <button onclick="goHome()" style="width:100%;padding:13px;margin-top:15px;">← Kembali ke Menu</button>
    `);
}

function startMatching() {
    const catEl = document.getElementById("match-category");
    const category = catEl ? catEl.value : "all";

    const pool = vocabulary
        .filter(item => category === "all" || item[5] === category)
        .map(item => ({ word: item[0], meaning: item[1] }));

    if (pool.length < 5) {
        showToast("Butuh minimal 5 kata untuk Matching.");
        return;
    }

    const selected = shuffle(pool).slice(0, 5);

    // Pisah tegas: KIRI = kata Inggris, KANAN = arti Indonesia
    matchingLeft = shuffle(selected.map(s => ({
        pairId: s.word,
        text: s.word,
        matched: false
    })));

    matchingRight = shuffle(selected.map(s => ({
        pairId: s.word,
        text: s.meaning,
        matched: false
    })));

    matchingSelected = null;
    matchingMatchedCount = 0;
    matchingAttempts = 0;

    renderMatching();
}

function renderMatching() {
    const totalPairs = 5;

    if (matchingMatchedCount >= totalPairs) {
        const accuracy = matchingAttempts > 0 ? Math.round(totalPairs / matchingAttempts * 100) : 100;
        playSuccessSound();
        setPage("🎮 Matching Selesai", "Hebat! Kamu berhasil mencocokkan semua.", `
            <div style="background:var(--card-soft);padding:25px;border-radius:16px;text-align:center;">
                <h1 style="font-size:48px;margin-bottom:10px;">🎉</h1>
                <p style="font-size:16px;">Semua pasangan cocok!</p>
                <p style="margin-top:12px;font-size:14px;color:var(--muted);">Percobaan: ${matchingAttempts} • Akurasi: ${accuracy}%</p>
            </div>
            <div style="display:grid;gap:10px;margin-top:20px;">
                <button onclick="startMatching()" style="width:100%;padding:14px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">🔁 Main Lagi</button>
                <button onclick="showMatchingMenu()" style="width:100%;padding:14px;">⚙️ Ubah Pengaturan</button>
                <button onclick="goHome()" style="width:100%;padding:14px;">🏠 Kembali ke Menu</button>
            </div>
        `);
        return;
    }

    const leftHtml = matchingLeft.map((p, idx) => {
        const isSelected = matchingSelected && matchingSelected.side === "left" && matchingSelected.pairId === p.pairId;
        let cls = "matching-btn";
        if (p.matched) cls += " matched";
        if (isSelected) cls += " selected";
        return `<button class="${cls}" data-side="left" data-pair="${escapeAttr(p.pairId)}" data-idx="${idx}" onclick="selectMatching('left', ${idx})" ${p.matched ? "disabled" : ""}>${escapeHtml(p.text)}</button>`;
    }).join("");

    const rightHtml = matchingRight.map((p, idx) => {
        const isSelected = matchingSelected && matchingSelected.side === "right" && matchingSelected.pairId === p.pairId;
        let cls = "matching-btn";
        if (p.matched) cls += " matched";
        if (isSelected) cls += " selected";
        return `<button class="${cls}" data-side="right" data-pair="${escapeAttr(p.pairId)}" data-idx="${idx}" onclick="selectMatching('right', ${idx})" ${p.matched ? "disabled" : ""}>${escapeHtml(p.text)}</button>`;
    }).join("");

    setPage("🎮 Matching Game", "Klik kata di kiri, lalu klik artinya di kanan.", `
        <button onclick="showMatchingMenu()" style="margin-bottom:15px;">← Kembali ke pengaturan</button>
        <div style="background:var(--card-soft);padding:12px;border-radius:10px;margin-bottom:15px;">
            <p style="font-size:12px;color:var(--muted);">Cocok: ${matchingMatchedCount} / ${totalPairs}</p>
            <p style="font-size:12px;color:var(--muted);">Percobaan: ${matchingAttempts}</p>
        </div>
        <div class="matching-container" id="matching-container">
            <svg class="matching-svg" id="matching-svg"></svg>
            <div class="matching-col" id="matching-left">${leftHtml}</div>
            <div class="matching-col" id="matching-right">${rightHtml}</div>
        </div>
    `);

    setTimeout(drawMatchingLines, 50);
}

function drawMatchingLines() {
    const svg = document.getElementById("matching-svg");
    const container = document.getElementById("matching-container");
    if (!svg || !container) return;

    const rect = container.getBoundingClientRect();
    svg.setAttribute("viewBox", `0 0 ${rect.width} ${rect.height}`);
    svg.innerHTML = "";

    // Gambar garis untuk pasangan yang sudah cocok
    matchingLeft.forEach((leftItem) => {
        if (!leftItem.matched) return;
        const rightItem = matchingRight.find(r => r.pairId === leftItem.pairId);
        if (!rightItem || !rightItem.matched) return;

        const leftBtn = document.querySelector(`button[data-side="left"][data-pair="${CSS.escape(leftItem.pairId)}"]`);
        const rightBtn = document.querySelector(`button[data-side="right"][data-pair="${CSS.escape(rightItem.pairId)}"]`);

        if (!leftBtn || !rightBtn) return;

        const lb = leftBtn.getBoundingClientRect();
        const rb = rightBtn.getBoundingClientRect();

        const x1 = lb.right - rect.left;
        const y1 = lb.top + lb.height / 2 - rect.top;
        const x2 = rb.left - rect.left;
        const y2 = rb.top + rb.height / 2 - rect.top;

        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        const midX = (x1 + x2) / 2;
        const d = `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
        path.setAttribute("d", d);
        path.setAttribute("class", "matching-line");
        svg.appendChild(path);
    });
}

function selectMatching(side, idx) {
    const item = side === "left" ? matchingLeft[idx] : matchingRight[idx];
    if (!item || item.matched) return;

    if (!matchingSelected) {
        matchingSelected = { side, idx, pairId: item.pairId };
        renderMatching();
        return;
    }

    // Klik item yang sama → batal pilih
    if (matchingSelected.side === side && matchingSelected.idx === idx) {
        matchingSelected = null;
        renderMatching();
        return;
    }

    // Kalau masih di sisi yang sama, pindah pilihan
    if (matchingSelected.side === side) {
        matchingSelected = { side, idx, pairId: item.pairId };
        renderMatching();
        return;
    }

    // Sudah beda sisi → cek pasangan
    const firstItem = matchingSelected.side === "left"
        ? matchingLeft[matchingSelected.idx]
        : matchingRight[matchingSelected.idx];

    matchingAttempts++;

    if (firstItem.pairId === item.pairId) {
        // Cocok!
        firstItem.matched = true;
        item.matched = true;
        matchingMatchedCount++;
        matchingSelected = null;
        playSuccessSound();
        updateSRS(firstItem.pairId, true);
        renderMatching();
    } else {
        // Salah → efek shake
        const firstBtn = document.querySelector(`button[data-side="${matchingSelected.side}"][data-idx="${matchingSelected.idx}"]`);
        const secondBtn = document.querySelector(`button[data-side="${side}"][data-idx="${idx}"]`);
        if (firstBtn) firstBtn.classList.add("wrong");
        if (secondBtn) secondBtn.classList.add("wrong");

        setTimeout(() => {
            matchingSelected = null;
            renderMatching();
        }, 400);

        showToast("❌ Belum cocok, coba lagi!");
    }
}

// ==============================
// FLASHCARD
// ==============================
function showFlashcardMenu() {
    let categoryOptions = `<option value="all">Semua kategori</option>`;
    Object.keys(categories).forEach(c => {
        categoryOptions += `<option value="${escapeAttr(c)}">${escapeHtml(c)}</option>`;
    });

    setPage("🃏 Flashcard", "Belajar cepat dengan kartu balik.", `
        <div style="background:var(--card-soft);padding:18px;border-radius:14px;">
            <label style="display:block;margin-bottom:6px;font-weight:600;">Kategori</label>
            <select id="fc-category" style="width:100%;padding:12px;border:1px solid var(--border);border-radius:10px;margin-bottom:14px;background:var(--card-bg);color:var(--dark);">${categoryOptions}</select>
            <button onclick="startFlashcard()" style="width:100%;padding:14px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">🚀 Mulai Flashcard</button>
        </div>
        <button onclick="goHome()" style="width:100%;padding:13px;margin-top:15px;">← Kembali ke Menu</button>
    `);
}

function startFlashcard() {
    const catEl = document.getElementById("fc-category");
    const category = catEl ? catEl.value : "all";
    flashcardPool = shuffle(vocabulary
        .filter(item => category === "all" || item[5] === category)
        .map(item => ({
            word: item[0], meaning: item[1], pronunciation: item[2],
            example: item[3], translation: item[4], category: item[5]
        })));

    if (!flashcardPool.length) { showToast("Tidak ada kata."); return; }
    flashcardIndex = 0; flashcardRevealed = false;
    renderFlashcard();
}

function renderFlashcard() {
    if (flashcardIndex >= flashcardPool.length) {
        setPage("🃏 Flashcard Selesai", "Kamu sudah menyelesaikan semua kartu.", `
            <div style="background:var(--card-soft);padding:25px;border-radius:16px;text-align:center;">
                <h1 style="font-size:48px;margin-bottom:10px;">🎉</h1>
                <p style="font-size:16px;">Kamu sudah review ${flashcardPool.length} kartu!</p>
            </div>
            <div style="display:grid;gap:10px;margin-top:20px;">
                <button onclick="startFlashcard()" style="width:100%;padding:14px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">🔁 Ulangi</button>
                <button onclick="showFlashcardMenu()" style="width:100%;padding:14px;">⚙️ Ubah Pengaturan</button>
                <button onclick="goHome()" style="width:100%;padding:14px;">🏠 Kembali ke Menu</button>
            </div>
        `);
        return;
    }

    const item = flashcardPool[flashcardIndex];
    const progress = `${flashcardIndex + 1} / ${flashcardPool.length}`;

    setPage("🃏 Flashcard", "Tap kartu untuk membalik.", `
        <button onclick="showFlashcardMenu()" style="margin-bottom:15px;">← Kembali ke pengaturan</button>
        <p style="color:var(--muted);margin-bottom:10px;font-size:13px;">Kartu ${progress}</p>
        <div class="flashcard ${flashcardRevealed ? 'revealed' : ''}" onclick="revealFlashcard()">
            ${flashcardRevealed ? `
                <div class="fc-label">ARTI</div>
                <div class="fc-word">${escapeHtml(item.meaning)}</div>
                <div class="fc-sub">${escapeHtml(item.pronunciation)}</div>
                <div class="fc-sub" style="margin-top:14px;font-size:13px;">${escapeHtml(item.example)}</div>
            ` : `
                <div class="fc-label">KATA INGGRIS</div>
                <div class="fc-word">${escapeHtml(item.word)}</div>
                <div class="fc-sub">Tap untuk lihat arti</div>
            `}
        </div>
        ${flashcardRevealed ? `
            <div class="flashcard-actions">
                <button class="fc-wrong" onclick="flashcardAnswer(false)">✗ Belum tahu</button>
                <button class="fc-right" onclick="flashcardAnswer(true)">✓ Tahu</button>
            </div>
        ` : `
            <button onclick="revealFlashcard()" style="width:100%;padding:14px;margin-top:15px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">👁 Lihat Arti</button>
        `}
    `);
}

function revealFlashcard() {
    if (flashcardRevealed) return;
    flashcardRevealed = true;
    renderFlashcard();
}

function flashcardAnswer(isKnown) {
    const item = flashcardPool[flashcardIndex];
    updateSRS(item.word, isKnown);
    incrementDailyCount();
    if (isKnown) playSuccessSound();
    flashcardRevealed = false;
    flashcardIndex++;
    renderFlashcard();
}

// ==============================
// LISTENING
// ==============================
function showListeningMenu() {
    let categoryOptions = `<option value="all">Semua kategori</option>`;
    Object.keys(categories).forEach(c => {
        categoryOptions += `<option value="${escapeAttr(c)}">${escapeHtml(c)}</option>`;
    });

    setPage("🎧 Listening", "Dengar audio, pilih arti yang benar.", `
        <div style="background:var(--card-soft);padding:18px;border-radius:14px;">
            <label style="display:block;margin-bottom:6px;font-weight:600;">Kategori</label>
            <select id="lst-category" style="width:100%;padding:12px;border:1px solid var(--border);border-radius:10px;margin-bottom:14px;background:var(--card-bg);color:var(--dark);">${categoryOptions}</select>
            <label style="display:block;margin-bottom:6px;font-weight:600;">Jumlah soal</label>
            <select id="lst-count" style="width:100%;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--card-bg);color:var(--dark);">
                <option value="5">5 soal</option><option value="10">10 soal</option>
            </select>
            <button onclick="startListening()" style="width:100%;padding:14px;margin-top:16px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">🚀 Mulai Listening</button>
        </div>
        <button onclick="goHome()" style="width:100%;padding:13px;margin-top:15px;">← Kembali ke Menu</button>
    `);
}

function startListening() {
    if (!("speechSynthesis" in window)) { showToast("Browser tidak mendukung audio."); return; }
    const catEl = document.getElementById("lst-category");
    const countEl = document.getElementById("lst-count");
    const category = catEl ? catEl.value : "all";
    const count = parseInt(countEl ? countEl.value : "5", 10) || 5;
    const pool = vocabulary
        .filter(item => category === "all" || item[5] === category)
        .map(item => ({ word: item[0], meaning: item[1] }));

    if (pool.length < 4) { showToast("Butuh minimal 4 kata."); return; }

    const total = Math.min(count, pool.length);
    listeningQuestions = [];
    const shuffled = shuffle(pool);

    for (let i = 0; i < total; i++) {
        const correct = shuffled[i];
        const distractors = shuffle(pool.filter(p => p.word !== correct.word)).slice(0, 3);
        listeningQuestions.push({
            word: correct.word,
            correctAnswer: correct.meaning,
            options: shuffle([correct.meaning, ...distractors.map(d => d.meaning)])
        });
    }

    listeningIndex = 0; listeningScore = 0; listeningAnswered = false;
    renderListening();
}

function renderListening() {
    if (listeningIndex >= listeningQuestions.length) { showListeningResult(); return; }

    const q = listeningQuestions[listeningIndex];
    const progress = `${listeningIndex + 1} / ${listeningQuestions.length}`;

    const optionsHtml = q.options.map((opt, idx) => {
        const isCorrect = listeningAnswered && opt === q.correctAnswer;
        const isWrong = listeningAnswered && opt !== q.correctAnswer;
        let bg = "var(--card-soft)";
        if (isCorrect) bg = "#c8f0d8";
        if (isWrong) bg = "#fde0e0";
        return `<button onclick="answerListening(${idx})" ${listeningAnswered ? "disabled" : ""}
            style="width:100%;padding:14px;margin-bottom:10px;background:${bg};border:0;border-radius:10px;text-align:left;color:var(--dark);font-size:14px;">
            ${escapeHtml(opt)}</button>`;
    }).join("");

    const speakEncoded = encodeURIComponent(q.word);

    setPage("🎧 Listening", "Dengar, lalu jawab.", `
        <button onclick="showListeningMenu()" style="margin-bottom:15px;">← Kembali ke pengaturan</button>
        <div style="background:var(--card-soft);padding:12px;border-radius:10px;margin-bottom:15px;">
            <p style="font-size:12px;color:var(--muted);">Soal ${progress}</p>
            <p style="font-size:12px;color:var(--muted);">Skor: ${listeningScore}</p>
        </div>
        <div style="background:var(--card-soft);padding:22px;border-radius:16px;margin-bottom:15px;text-align:center;">
            <p style="color:var(--muted);font-size:12px;margin-bottom:14px;">Dengarkan kata berikut, lalu pilih artinya:</p>
            <button onclick="speakWord(decodeURIComponent('${speakEncoded}'))"
                style="padding:16px 28px;background:var(--blue);color:white;border:0;border-radius:12px;font-size:16px;font-weight:600;">
                🔊 Putar Audio</button>
        </div>
        <div>${optionsHtml}</div>
        ${listeningAnswered ? `<button onclick="nextListening()" style="width:100%;padding:14px;margin-top:10px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">
            ${listeningIndex + 1 < listeningQuestions.length ? "Soal Berikutnya →" : "Lihat Hasil →"}</button>` : ""}
    `);

    setTimeout(() => speakWord(q.word), 400);
}

function answerListening(selectedIndex) {
    if (listeningAnswered) return;
    const q = listeningQuestions[listeningIndex];
    const selected = q.options[selectedIndex];
    listeningAnswered = true;
    const isCorrect = selected === q.correctAnswer;
    if (isCorrect) {
        listeningScore++;
        playSuccessSound();
    }
    updateSRS(q.word, isCorrect);
    renderListening();
}

function nextListening() { listeningAnswered = false; listeningIndex++; renderListening(); }

function showListeningResult() {
    const total = listeningQuestions.length;
    const percent = total ? Math.round(listeningScore / total * 100) : 0;
    setPage("🎧 Hasil Listening", "Berikut hasil latihan mendengarkan kamu.", `
        <div style="background:var(--card-soft);padding:25px;border-radius:16px;text-align:center;">
            <p style="font-size:14px;color:var(--muted);">Skor Kamu</p>
            <h1 style="font-size:52px;color:var(--blue);margin:10px 0;">${listeningScore}/${total}</h1>
            <p style="font-size:18px;font-weight:600;">${percent}%</p>
        </div>
        <div style="display:grid;gap:10px;margin-top:20px;">
            <button onclick="startListening()" style="width:100%;padding:14px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">🔁 Ulangi</button>
            <button onclick="showListeningMenu()" style="width:100%;padding:14px;">⚙️ Ubah Pengaturan</button>
            <button onclick="goHome()" style="width:100%;padding:14px;">🏠 Kembali ke Menu</button>
        </div>
    `);
}

// ==============================
// REVIEW
// ==============================
function showReviewPage() {
    const dueWords = vocabulary
        .filter(item => isWordDueForReview(item[0]))
        .map(item => ({ word: item[0], meaning: item[1], srs: srsData[item[0]] }));

    const totalTracked = Object.keys(srsData).length;

    if (!totalTracked) {
        setPage("🔁 Review", "Kata yang perlu diulang hari ini.", `
            <div style="background:var(--card-soft);padding:25px;border-radius:16px;text-align:center;">
                <h1 style="font-size:48px;margin-bottom:10px;">📭</h1>
                <p>Belum ada kata yang perlu diulang.</p>
                <p style="font-size:13px;color:var(--muted);margin-top:10px;">Main quiz atau flashcard dulu — kata yang salah akan masuk antrian review.</p>
            </div>
            <button onclick="goHome()" style="width:100%;padding:13px;margin-top:15px;">← Kembali ke Menu</button>
        `);
        return;
    }

    if (!dueWords.length) {
        setPage("🔁 Review", "Kata yang perlu diulang hari ini.", `
            <div style="background:var(--card-soft);padding:25px;border-radius:16px;text-align:center;">
                <h1 style="font-size:48px;margin-bottom:10px;">✅</h1>
                <p>Tidak ada review yang perlu diulang.</p>
                <p style="font-size:13px;color:var(--muted);margin-top:10px;">Total kata di sistem SRS: ${totalTracked}</p>
            </div>
            <button onclick="goHome()" style="width:100%;padding:13px;margin-top:15px;">← Kembali ke Menu</button>
        `);
        return;
    }

    const listHtml = dueWords.map(item => `
        <div class="review-item">
            <div>
                <div class="review-word">${escapeHtml(item.word)}</div>
                <div class="review-meta">${escapeHtml(item.meaning)}</div>
            </div>
            <span class="box-badge box-${item.srs.box}">Box ${item.srs.box}</span>
        </div>`).join("");

    setPage("🔁 Review", `${dueWords.length} kata perlu diulang.`, `
        <div style="background:#fef3c7;padding:14px;border-radius:12px;margin-bottom:15px;font-size:13px;color:#92400e;">
            <strong>${dueWords.length} kata</strong> masuk antrian review.
        </div>
        <div style="margin-bottom:15px;">${listHtml}</div>
        <button onclick="startReviewQuiz()" style="width:100%;padding:14px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">🚀 Mulai Review (${dueWords.length} kata)</button>
        <button onclick="goHome()" style="width:100%;padding:13px;margin-top:15px;">← Kembali ke Menu</button>
    `);
}

function startReviewQuiz() {
    const dueWords = vocabulary
        .filter(item => isWordDueForReview(item[0]))
        .map(item => ({ word: item[0], meaning: item[1], category: item[5] }));

    if (dueWords.length < 4) {
        showToast("Butuh minimal 4 kata. Main quiz dulu ya!");
        return;
    }

    quizPool = dueWords;
    quizQuestions = [];
    const shuffled = shuffle(dueWords);
    const total = Math.min(shuffled.length, 20);

    for (let i = 0; i < total; i++) {
        const correct = shuffled[i];
        const isEnToId = Math.random() < 0.5;
        const questionText = isEnToId ? correct.word : correct.meaning;
        const correctAnswer = isEnToId ? correct.meaning : correct.word;
        const distractors = shuffle(dueWords.filter(w => w.word !== correct.word)).slice(0, 3);
        if (distractors.length < 3) continue;

        quizQuestions.push({
            question: questionText,
            correctAnswer,
            options: shuffle([correctAnswer, ...distractors.map(d => isEnToId ? d.meaning : d.word)]),
            isEnToId,
            correctWord: correct.word
        });
    }

    if (!quizQuestions.length) { showToast("Tidak cukup kata untuk review."); return; }
    quizIndex = 0; quizScore = 0; quizAnswered = false;
    renderQuiz();
}

// ==============================
// GRAMMAR
// ==============================
const grammarLessons = [
    {
        title: "Verb 'to be' (am / is / are)",
        desc: "Kata kerja penghubung untuk menyatakan keadaan, identitas, atau profesi.",
        rules: ["I → am", "He / She / It → is", "You / We / They → are"],
        examples: [
            { en: "I am a student.", id: "Saya seorang murid." },
            { en: "She is my sister.", id: "Dia adalah saudara perempuanku." },
            { en: "They are at home.", id: "Mereka ada di rumah." }
        ]
    },
    {
        title: "Simple Present Tense",
        desc: "Dipakai untuk kebiasaan, fakta umum, atau jadwal tetap.",
        rules: ["I / You / We / They + verb (bentuk dasar)", "He / She / It + verb + s/es"],
        examples: [
            { en: "I eat breakfast every morning.", id: "Saya makan sarapan setiap pagi." },
            { en: "She works in a bank.", id: "Dia bekerja di bank." }
        ]
    },
    {
        title: "Present Continuous Tense",
        desc: "Dipakai untuk kegiatan yang sedang berlangsung sekarang.",
        rules: ["Subject + am/is/are + verb-ing", "I → am + verb-ing", "He/She/It → is + verb-ing", "You/We/They → are + verb-ing"],
        examples: [
            { en: "I am reading a book.", id: "Saya sedang membaca buku." },
            { en: "They are playing football.", id: "Mereka sedang bermain sepak bola." }
        ]
    },
    {
        title: "Simple Past Tense",
        desc: "Dipakai untuk kejadian yang selesai di masa lalu.",
        rules: ["Subject + verb-2 (bentuk lampau)", "Verb beraturan + ed (work → worked)", "Verb tak beraturan berubah sendiri (go → went, eat → ate)"],
        examples: [
            { en: "I worked yesterday.", id: "Saya bekerja kemarin." },
            { en: "She went to school.", id: "Dia pergi ke sekolah." }
        ]
    },
    {
        title: "Articles (a / an / the)",
        desc: "Kata sandang yang dipakai sebelum kata benda.",
        rules: ["a → sebelum huruf konsonan (a book)", "an → sebelum huruf vokal (an apple)", "the → benda spesifik / sudah disebut (the book on the table)"],
        examples: [
            { en: "I have a cat.", id: "Saya punya seekor kucing." },
            { en: "She ate an egg.", id: "Dia makan sebutir telur." },
            { en: "The book is on the table.", id: "Buku itu ada di atas meja." }
        ]
    },
    {
        title: "Plural Nouns",
        desc: "Cara mengubah kata benda menjadi bentuk jamak.",
        rules: ["Umumnya + s (book → books)", "Berakhiran s, x, ch, sh → + es (box → boxes)", "Berakhiran y setelah konsonan → ies (city → cities)", "Tidak beraturan: man → men, child → children"],
        examples: [
            { en: "I have two books.", id: "Saya punya dua buku." },
            { en: "There are many children.", id: "Ada banyak anak-anak." }
        ]
    },
    {
        title: "Pronouns (I, me, my, mine)",
        desc: "Kata ganti yang berubah tergantung perannya di kalimat.",
        rules: ["Subject: I, you, he, she, it, we, they", "Object: me, you, him, her, it, us, them", "Possessive adjective: my, your, his, her, its, our, their", "Possessive pronoun: mine, yours, his, hers, ours, theirs"],
        examples: [
            { en: "She gave me her book.", id: "Dia memberiku bukunya." },
            { en: "This pen is mine.", id: "Pulpen ini milikku." }
        ]
    },
    {
        title: "Prepositions of Place (in, on, at)",
        desc: "Kata depan untuk menyatakan posisi atau tempat.",
        rules: ["in → di dalam / area besar (in the room, in Jakarta)", "on → di atas permukaan (on the table, on the wall)", "at → di titik spesifik (at the door, at school)"],
        examples: [
            { en: "The cat is in the box.", id: "Kucing itu ada di dalam kotak." },
            { en: "My book is on the table.", id: "Buku saya ada di atas meja." },
            { en: "I am at home.", id: "Saya ada di rumah." }
        ]
    }
];

function showGrammarPage() {
    const html = grammarLessons.map((lesson, idx) => `
        <div class="grammar-card">
            <h3>${idx + 1}. ${escapeHtml(lesson.title)}</h3>
            <p>${escapeHtml(lesson.desc)}</p>
            <p style="font-weight:600;margin-top:8px;">Aturan:</p>
            <ul style="margin:6px 0 8px 18px;font-size:13px;line-height:1.6;">
                ${lesson.rules.map(r => `<li>${escapeHtml(r)}</li>`).join("")}
            </ul>
            ${lesson.examples.map(ex => `
                <div class="example-en">${escapeHtml(ex.en)}</div>
                <div class="example-id">${escapeHtml(ex.id)}</div>
            `).join("")}
        </div>
    `).join("");

    setPage("📝 Grammar", "Materi dasar tata bahasa Inggris.", html);
}

// ==============================
// START
// ==============================
updateStreakOnOpen();
updateProgress();
