// ==============================
// GABUNGKAN SEMUA BATCH (1-11) + ANTI DUPLIKAT
// ==============================
let vocabulary = [];
let seenWords = new Set();
for (let i = 1; i <= 11; i++) {
    const batch = window["VOCAB_BATCH_" + i];
    if (Array.isArray(batch)) {
        batch.forEach(item => {
            const key = String(item[0]).toLowerCase() + "|" + String(item[5]);
            if (!seenWords.has(key)) {
                seenWords.add(key);
                vocabulary.push(item);
            }
        });
    }
}

const categories = {
    "Basic English":"Kosakata dasar bahasa Inggris.",
    "Daily Life":"Kosakata aktivitas sehari-hari.",
    "People & Family":"Kosakata orang dan keluarga.",
    "Food & Health":"Kosakata makanan dan kesehatan.",
    "Education":"Kosakata pendidikan.",
    "Economics":"Kosakata ekonomi.",
    "Business":"Kosakata bisnis.",
    "Finance & Investing":"Kosakata keuangan dan investasi.",
    "Travel & Places":"Kosakata perjalanan dan tempat.",
    "General":"Kata kerja & sifat umum."
};

if (vocabulary.length === 0) {
    document.addEventListener("DOMContentLoaded", () => {
        const el = document.getElementById("app-status");
        if (el) el.textContent = "⚠️ Gagal memuat data batch.";
    });
    throw new Error("Data batch tidak termuat.");
}

// ==============================
// SUARA
// ==============================
let audioCtx = null;
function getAudioCtx() {
    if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        audioCtx = new AC();
    }
    return audioCtx;
}
function playClickSound() {
    try {
        const ctx = getAudioCtx(); if (!ctx) return;
        const osc = ctx.createOscillator(), gain = ctx.createGain();
        osc.type = "sine"; osc.frequency.value = 800; gain.gain.value = 0.08;
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(); osc.stop(ctx.currentTime + 0.06);
    } catch (e) {}
}
function playSuccessSound() {
    try {
        const ctx = getAudioCtx(); if (!ctx) return;
        [523, 659, 784].forEach((freq, i) => {
            const osc = ctx.createOscillator(), gain = ctx.createGain();
            osc.type = "sine"; osc.frequency.value = freq;
            gain.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.08);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.08 + 0.15);
            osc.connect(gain); gain.connect(ctx.destination);
            osc.start(ctx.currentTime + i * 0.08);
            osc.stop(ctx.currentTime + i * 0.08 + 0.15);
        });
    } catch (e) {}
}
document.addEventListener("click", e => {
    const btn = e.target.closest("button");
    if (btn && !btn.disabled) playClickSound();
});

// ==============================
// STATE
// ==============================
let currentCategory = "", currentWord = 0, learnedWords = [];
let searchQuery = "", searchFilter = "all";
let quizQuestions = [], quizIndex = 0, quizScore = 0, quizAnswered = false, quizDirection = "mixed", quizPool = [];
let typingQuestions = [], typingIndex = 0, typingScore = 0, typingAnswered = false;
let flashcardPool = [], flashcardIndex = 0, flashcardRevealed = false;
let listeningQuestions = [], listeningIndex = 0, listeningScore = 0, listeningAnswered = false;
let matchingLeft = [], matchingRight = [], matchingSelected = null, matchingMatchedCount = 0, matchingAttempts = 0, matchingTotalPairs = 5;
let srsData = {}, dailyStats = { date: "", count: 0 }, streakData = { streak: 0, lastDate: "" };

// ==============================
// INIT
// ==============================
try {
    const s = localStorage.getItem("englishMasterLearnedWords");
    learnedWords = s ? JSON.parse(s) : [];
    if (!Array.isArray(learnedWords)) learnedWords = [];
} catch (e) { learnedWords = []; }

try {
    const s = localStorage.getItem("englishMasterSRS");
    const raw = s ? JSON.parse(s) : {};
    srsData = {};
    if (raw && typeof raw === "object") {
        const maxF = Date.now() + 90 * 86400000;
        Object.keys(raw).forEach(w => {
            const it = raw[w];
            if (it && typeof it === "object" && typeof it.box === "number" && typeof it.due === "number" && typeof it.correct === "number" && typeof it.wrong === "number") {
                if (it.due > maxF) it.due = Date.now();
                if (it.due < 0) it.due = 0;
                srsData[w] = it;
            }
        });
    }
} catch (e) { srsData = {}; }

try {
    const s = localStorage.getItem("englishMasterDaily");
    dailyStats = s ? JSON.parse(s) : { date: "", count: 0 };
} catch (e) { dailyStats = { date: "", count: 0 }; }

try {
    const s = localStorage.getItem("englishMasterStreak");
    streakData = s ? JSON.parse(s) : { streak: 0, lastDate: "" };
} catch (e) { streakData = { streak: 0, lastDate: "" }; }

try {
    if (localStorage.getItem("englishMasterTheme") === "dark") {
        document.body.classList.add("dark");
        const b = document.getElementById("theme-toggle");
        if (b) b.textContent = "☀️";
    }
} catch (e) {}

// ==============================
// UTILITAS
// ==============================
function getWords() {
    return vocabulary.filter(it => it[5] === currentCategory).map(it => ({
        word: it[0], meaning: it[1], pronunciation: it[2],
        example: it[3], translation: it[4], category: it[5]
    }));
}
function setPage(t, d, c) {
    document.getElementById("page-title").textContent = t;
    document.getElementById("page-description").textContent = d;
    document.getElementById("page-content").innerHTML = c;
}
function saveLearnedWords() {
    try { localStorage.setItem("englishMasterLearnedWords", JSON.stringify(learnedWords)); return true; }
    catch (e) { showToast("⚠️ Gagal menyimpan progres"); return false; }
}
function saveSRS() { try { localStorage.setItem("englishMasterSRS", JSON.stringify(srsData)); } catch (e) {} }
function saveDaily() { try { localStorage.setItem("englishMasterDaily", JSON.stringify(dailyStats)); } catch (e) {} }
function saveStreak() { try { localStorage.setItem("englishMasterStreak", JSON.stringify(streakData)); } catch (e) {} }
function showToast(m) {
    const t = document.getElementById("toast"); if (!t) return;
    t.textContent = m; t.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.remove("show"), 2200);
}
function shuffle(a) {
    const arr = [...a];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}
function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function escapeAttr(s) {
    return String(s).replace(/\\/g, "\\\\").replace(/'/g, "\\'")
        .replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function getDateString(d) { return d.toISOString().slice(0, 10); }
function getTodayString() { return getDateString(new Date()); }
function updateStreakOnOpen() {
    const today = getTodayString(); if (streakData.lastDate === today) return;
    const y = getDateString(new Date(Date.now() - 86400000));
    streakData.streak = streakData.lastDate === y ? streakData.streak + 1 : 1;
    streakData.lastDate = today; saveStreak();
}
function incrementDailyCount() {
    const today = getTodayString();
    if (dailyStats.date !== today) dailyStats = { date: today, count: 0 };
    dailyStats.count++; saveDaily();
}
function speakWord(w) {
    if (!("speechSynthesis" in window)) { showToast("Audio tidak didukung."); return; }
    const sp = new SpeechSynthesisUtterance(w);
    sp.lang = "en-US"; sp.rate = 0.8;
    window.speechSynthesis.cancel(); window.speechSynthesis.speak(sp);
}
function normalizeText(t) {
    return String(t).toLowerCase().trim().replace(/[.,!?;:]/g, "").replace(/\s+/g, " ");
}
function toggleTheme() {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    const b = document.getElementById("theme-toggle");
    if (b) b.textContent = isDark ? "☀️" : "🌙";
    try { localStorage.setItem("englishMasterTheme", isDark ? "dark" : "light"); } catch (e) {}
}
function readCountInput(id, min, max, fallback) {
    const el = document.getElementById(id); if (!el) return fallback;
    let n = parseInt(el.value, 10);
    if (isNaN(n)) n = fallback;
    if (n < min) n = min; if (n > max) n = max;
    return n;
}

// ==============================
// NAVIGASI
// ==============================
function openPage(p) {
    document.querySelector(".welcome").hidden = true;
    document.querySelector(".daily-progress").hidden = true;
    document.querySelector(".learning-menu").hidden = true;
    document.getElementById("learning-page").hidden = false;
    if (p === "vocabulary") showCategories();
    else if (p === "progress") showProgress();
    else if (p === "quiz") showQuizMenu();
    else if (p === "typing") showTypingMenu();
    else if (p === "flashcard") showFlashcardMenu();
    else if (p === "listening") showListeningMenu();
    else if (p === "matching") showMatchingMenu();
    else if (p === "review") showReviewPage();
    else if (p === "grammar") showGrammarPage();
    else { goHome(); return; }
    window.scrollTo(0, 0);
}
function goHome() {
    document.getElementById("learning-page").hidden = true;
    document.querySelector(".welcome").hidden = false;
    document.querySelector(".daily-progress").hidden = false;
    document.querySelector(".learning-menu").hidden = false;
    updateProgress(); window.scrollTo(0, 0);
}

// ==============================
// VOCABULARY
// ==============================
function showCategories() {
    searchQuery = ""; searchFilter = "all";
    let html = `<div style="display:grid;gap:12px;margin-top:15px;">`;
    Object.keys(categories).forEach(cat => {
        const words = vocabulary.filter(it => it[5] === cat);
        const learned = words.filter(it => learnedWords.includes(it[0])).length;
        const pct = words.length ? Math.round(learned / words.length * 100) : 0;
        html += `<button onclick="selectCategory('${escapeAttr(cat)}')" style="padding:17px;text-align:left;background:var(--card-soft);border:0;border-radius:14px;color:var(--dark);">
            <strong>${escapeHtml(cat)}</strong>
            <p style="margin-top:6px;font-size:12px;">${escapeHtml(categories[cat])}</p>
            <p style="margin-top:8px;font-size:12px;">${learned}/${words.length} kata (${pct}%)</p>
            <div style="height:7px;background:var(--border);border-radius:10px;margin-top:8px;">
                <div style="height:7px;width:${pct}%;background:var(--blue);border-radius:10px;"></div>
            </div></button>`;
    });
    html += "</div>";
    setPage("📚 Vocabulary", "Pilih kategori kosakata.", html);
}
function selectCategory(cat) {
    currentCategory = cat; currentWord = 0; searchQuery = ""; searchFilter = "all";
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
            <input id="word-search" type="search" placeholder="Cari kata..." oninput="renderWordList()" value="${escapeHtml(searchQuery)}"
                style="width:100%;padding:13px;border:1px solid var(--border);border-radius:10px;font-size:15px;background:var(--card-bg);color:var(--dark);">
        </div>
        <select id="word-filter" onchange="renderWordList()" style="width:100%;padding:12px;border:1px solid var(--border);border-radius:10px;margin-bottom:15px;background:var(--card-bg);color:var(--dark);">
            <option value="all" ${searchFilter === "all" ? "selected" : ""}>Semua</option>
            <option value="learned" ${searchFilter === "learned" ? "selected" : ""}>Sudah dipelajari</option>
            <option value="unlearned" ${searchFilter === "unlearned" ? "selected" : ""}>Belum dipelajari</option>
        </select>
        <p style="color:var(--muted);margin-bottom:10px;">${escapeHtml(currentCategory)} | ${currentWord + 1}/${words.length}</p>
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
        <button onclick="toggleLearned()" style="width:100%;padding:14px;margin-top:18px;background:${learned ? 'var(--green)' : 'var(--blue)'};color:white;border:0;border-radius:12px;">
            ${learned ? "✓ Sudah dipelajari" : "Tandai sudah dipelajari"}
        </button>
        <div style="display:flex;gap:10px;margin-top:15px;">
            <button onclick="previousWord()" style="flex:1;padding:12px;">← Sebelumnya</button>
            <button onclick="nextWord()" style="flex:1;padding:12px;">Berikutnya →</button>
        </div>
        <div style="margin-top:25px;">
            <h3>Daftar kosakata</h3>
            <div id="word-list"></div>
        </div>`;
    setPage("📚 " + currentCategory, "Belajar dan cari kosakata.", html);
    renderWordList();
}
function renderWordList() {
    const list = document.getElementById("word-list"); if (!list) return;
    const s = document.getElementById("word-search"), f = document.getElementById("word-filter");
    if (!s || !f) return;
    searchQuery = s.value.trim(); searchFilter = f.value;
    const q = searchQuery.toLowerCase();
    const res = getWords().filter(it => {
        const ms = it.word.toLowerCase().includes(q) || it.meaning.toLowerCase().includes(q);
        const il = learnedWords.includes(it.word);
        const mf = searchFilter === "all" || (searchFilter === "learned" && il) || (searchFilter === "unlearned" && !il);
        return ms && mf;
    });
    let html = `<p style="font-size:12px;color:var(--muted);margin-bottom:10px;">${res.length} ditemukan</p>`;
    if (!res.length) html += `<p style="padding:15px;background:var(--card-soft);border-radius:10px;">Tidak ditemukan.</p>`;
    else html += res.map(it => `<button onclick="openWordByName('${escapeAttr(it.word)}')" style="width:100%;display:flex;justify-content:space-between;align-items:center;text-align:left;padding:13px;margin-bottom:8px;border:0;border-radius:10px;background:var(--card-soft);color:var(--dark);">
        <span><strong>${escapeHtml(it.word)}</strong><br><small>${escapeHtml(it.meaning)}</small></span>
        <span>${learnedWords.includes(it.word) ? "✓" : "○"}</span></button>`).join("");
    list.innerHTML = html;
}
function openWordByName(w) {
    const words = getWords(); const i = words.findIndex(it => it.word === w);
    if (i !== -1) { currentWord = i; showVocabulary(); }
}
function playWord() { const w = getWords(); if (w[currentWord]) speakWord(w[currentWord].word); }
function nextWord() { const w = getWords(); if (currentWord < w.length - 1) { currentWord++; showVocabulary(); } else showToast("Akhir kategori!"); }
function previousWord() { if (currentWord > 0) { currentWord--; showVocabulary(); } }
function toggleLearned() {
    const w = getWords(); if (!w[currentWord]) return;
    const word = w[currentWord].word;
    if (learnedWords.includes(word)) learnedWords = learnedWords.filter(i => i !== word);
    else { learnedWords.push(word); incrementDailyCount(); }
    saveLearnedWords(); showVocabulary(); updateProgress();
}

// ==============================
// PROGRESS & SRS
// ==============================
function updateProgress() {
    const total = vocabulary.length;
    const learned = learnedWords.filter(w => vocabulary.some(it => it[0] === w)).length;
    const pct = total ? Math.round(learned / total * 100) : 0;
    const t = document.getElementById("progress-text"), f = document.getElementById("progress-fill");
    if (t) t.textContent = learned + " dari " + total + " kata dipelajari";
    if (f) f.style.width = pct + "%";
    const s = document.getElementById("streak-count"), h = document.getElementById("today-count");
    if (s) s.textContent = streakData.streak;
    if (h) h.textContent = dailyStats.date === getTodayString() ? dailyStats.count : 0;
    const info = document.getElementById("total-vocab-info");
    if (info) info.textContent = total;
}
function showProgress() {
    const total = vocabulary.length;
    const learned = vocabulary.filter(it => learnedWords.includes(it[0])).length;
    const pct = total ? Math.round(learned / total * 100) : 0;
    const mastered = Object.values(srsData).filter(s => s.box >= 3).length;
    const tc = Object.values(srsData).reduce((a, s) => a + (s.correct || 0), 0);
    const tw = Object.values(srsData).reduce((a, s) => a + (s.wrong || 0), 0);
    const acc = (tc + tw) > 0 ? Math.round(tc / (tc + tw) * 100) : 0;
    setPage("📊 Progress", "Lihat perkembangan.", `
        <div style="background:var(--card-soft);padding:20px;border-radius:15px;">
            <h2>${pct}%</h2><p>Progress keseluruhan</p>
            <div style="height:10px;background:var(--border);border-radius:10px;margin-top:12px;">
                <div style="height:10px;width:${pct}%;background:var(--blue);border-radius:10px;"></div>
            </div></div>
        <div class="stat-grid">
            <div class="stat-card"><h2>${learned}</h2><p>Dipelajari</p></div>
            <div class="stat-card"><h2>${total - learned}</h2><p>Belum</p></div>
            <div class="stat-card"><h2>${mastered}</h2><p>Dikuasai</p></div>
            <div class="stat-card"><h2>${acc}%</h2><p>Akurasi</p></div>
        </div>
        <h3 style="margin-top:22px;">Per kategori</h3>
        <div style="display:grid;gap:12px;margin-top:12px;">
            ${Object.keys(categories).map(cat => {
                const w = vocabulary.filter(it => it[5] === cat);
                const c = w.filter(it => learnedWords.includes(it[0])).length;
                const p = w.length ? Math.round(c / w.length * 100) : 0;
                return `<div style="background:var(--card-soft);padding:14px;border-radius:12px;">
                    <strong>${escapeHtml(cat)}</strong><p style="font-size:12px;margin:5px 0;">${c}/${w.length} (${p}%)</p>
                    <div style="height:7px;background:var(--border);border-radius:10px;">
                        <div style="height:7px;width:${p}%;background:var(--blue);border-radius:10px;"></div></div></div>`;
            }).join("")}
        </div>
        <button onclick="goHome()" style="width:100%;padding:13px;margin-top:20px;">← Kembali ke Menu</button>`);
}
function updateSRS(word, isCorrect) {
    if (!srsData[word]) srsData[word] = { box: 1, due: 0, correct: 0, wrong: 0 };
    const e = srsData[word];
    if (isCorrect) {
        e.correct++; e.box = Math.min(5, e.box + 1);
        const ints = { 1: 1, 2: 3, 3: 7, 4: 14, 5: 30 };
        e.due = Date.now() + (ints[e.box] || 1) * 86400000;
    } else { e.wrong++; e.box = 1; e.due = Date.now(); }
    saveSRS();
    if (e.box >= 3 && !learnedWords.includes(word)) { learnedWords.push(word); saveLearnedWords(); updateProgress(); }
}
function isWordDueForReview(w) {
    const s = srsData[w]; if (!s) return false;
    return s.due <= Date.now();
}

// ==============================
// PENGATURAN JUMLAH SOAL
// ==============================
function countPickerHTML(inputId, sliderId, total, currentValue, maxLimit) {
    const max = Math.min(maxLimit, total);
    const val = Math.min(currentValue, max);
    return `
        <div class="count-box">
            <div><div class="num" id="${inputId}-display">${val}</div><div class="label">soal acak</div></div>
            <div style="font-size:11px;color:var(--muted);text-align:right;">Geser ke kanan<br>untuk menambah soal</div>
        </div>
        <input type="range" id="${sliderId}" class="range-slider" min="1" max="${max}" value="${val}"
            oninput="document.getElementById('${inputId}').value=this.value;document.getElementById('${inputId}-display').textContent=this.value;">
        <div class="slider-info"><span>1</span><span>${max}</span></div>
        <div class="count-box">
            <div class="label">Jumlah custom</div>
            <div style="display:flex;align-items:center;gap:8px;">
                <input id="${inputId}" class="number-input" type="number" min="1" max="${max}" value="${val}"
                    style="width:100px;text-align:center;font-weight:700;"
                    oninput="if(this.value>${max})this.value=${max};if(this.value<1)this.value=1;document.getElementById('${sliderId}').value=this.value;document.getElementById('${inputId}-display').textContent=this.value;">
                <span style="font-size:12px;color:var(--muted);">/ ${max}</span>
            </div>
        </div>
        <p style="font-size:11px;color:var(--muted);margin-bottom:14px;">Tersedia: ${total} kata • Maksimal: ${max}</p>
    `;
}

// ==============================
// WORD QUIZ
// ==============================
function showQuizMenu() {
    let opts = `<option value="all">Semua kategori</option>`;
    Object.keys(categories).forEach(c => opts += `<option value="${escapeAttr(c)}">${escapeHtml(c)}</option>`);
    setPage("🧩 Word Quiz", "Pilih pengaturan.", `
        <div style="background:var(--card-soft);padding:18px;border-radius:14px;">
            <label style="display:block;margin-bottom:6px;font-weight:600;">Kategori</label>
            <select id="quiz-category" style="width:100%;padding:12px;border:1px solid var(--border);border-radius:10px;margin-bottom:14px;background:var(--card-bg);color:var(--dark);">${opts}</select>
            <label style="display:block;margin-bottom:6px;font-weight:600;">Arah</label>
            <select id="quiz-direction" style="width:100%;padding:12px;border:1px solid var(--border);border-radius:10px;margin-bottom:14px;background:var(--card-bg);color:var(--dark);">
                <option value="mixed">Campuran</option><option value="en-id">Inggris → Indonesia</option><option value="id-en">Indonesia → Inggris</option>
            </select>
            <label style="display:block;margin-bottom:6px;font-weight:600;">Jumlah soal</label>
            ${countPickerHTML("quiz-count", "quiz-count-slider", vocabulary.length, 10, vocabulary.length)}
            <button onclick="startQuiz()" style="width:100%;padding:14px;margin-top:16px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">🚀 Mulai Kuis</button>
        </div>
        <button onclick="goHome()" style="width:100%;padding:13px;margin-top:15px;">← Kembali ke Menu</button>`);
}
function startQuiz() {
    const cat = document.getElementById("quiz-category").value;
    quizDirection = document.getElementById("quiz-direction").value;
    const count = readCountInput("quiz-count", 1, vocabulary.length, 10);
    quizPool = vocabulary.filter(it => cat === "all" || it[5] === cat).map(it => ({ word: it[0], meaning: it[1], category: it[5] }));
    if (quizPool.length < 4) { showToast("Butuh minimal 4 kata."); return; }
    const total = Math.min(count, quizPool.length);
    quizQuestions = [];
    const sh = shuffle(quizPool);
    for (let i = 0; i < total; i++) {
        const ci = sh[i];
        const en2id = quizDirection === "en-id" ? true : quizDirection === "id-en" ? false : Math.random() < 0.5;
        const qT = en2id ? ci.word : ci.meaning;
        const cA = en2id ? ci.meaning : ci.word;
        const ds = shuffle(quizPool.filter(it => it.word !== ci.word)).slice(0, 3);
        const ops = shuffle([cA, ...ds.map(d => en2id ? d.meaning : d.word)]);
        quizQuestions.push({ question: qT, correctAnswer: cA, options: ops, isEnToId: en2id, correctWord: ci.word });
    }
    quizIndex = 0; quizScore = 0; quizAnswered = false; renderQuiz();
}
function renderQuiz() {
    if (quizIndex >= quizQuestions.length) { showQuizResult(); return; }
    const q = quizQuestions[quizIndex];
    const prog = `${quizIndex + 1} / ${quizQuestions.length}`;
    const dir = q.isEnToId ? "Inggris → Indonesia" : "Indonesia → Inggris";
    const ops = q.options.map((opt, idx) => {
        const ic = quizAnswered && opt === q.correctAnswer;
        const iw = quizAnswered && opt !== q.correctAnswer;
        let bg = "var(--card-soft)"; if (ic) bg = "#c8f0d8"; if (iw) bg = "#fde0e0";
        return `<button onclick="answerQuiz(${idx})" ${quizAnswered ? "disabled" : ""} style="width:100%;padding:14px;margin-bottom:10px;background:${bg};border:0;border-radius:10px;text-align:left;color:var(--dark);font-size:14px;${quizAnswered ? 'cursor:default;' : ''}">${escapeHtml(opt)}</button>`;
    }).join("");
    const enc = encodeURIComponent(q.isEnToId ? q.question : q.correctAnswer);
    setPage("🧩 Word Quiz", "Jawab soal.", `
        <button onclick="showQuizMenu()" style="margin-bottom:15px;">← Kembali</button>
        <div style="background:var(--card-soft);padding:12px;border-radius:10px;margin-bottom:15px;">
            <p style="font-size:12px;color:var(--muted);">Soal ${prog} • ${dir}</p>
            <p style="font-size:12px;color:var(--muted);">Skor: ${quizScore}</p>
        </div>
        <div style="background:var(--card-soft);padding:22px;border-radius:16px;margin-bottom:15px;">
            <p style="color:var(--muted);font-size:12px;">${q.isEnToId ? "Arti kata:" : "Bahasa Inggris dari:"}</p>
            <h2 style="margin-top:10px;font-size:24px;color:var(--blue);">${escapeHtml(q.question)}</h2>
            <button onclick="speakWord(decodeURIComponent('${enc}'))" style="margin-top:10px;padding:8px 14px;font-size:13px;">🔊 Dengarkan</button>
        </div>
        <div>${ops}</div>
        ${quizAnswered ? `<button onclick="nextQuestion()" style="width:100%;padding:14px;margin-top:10px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">${quizIndex + 1 < quizQuestions.length ? "Soal Berikutnya →" : "Lihat Hasil →"}</button>` : ""}`);
}
function answerQuiz(i) {
    if (quizAnswered) return;
    const q = quizQuestions[quizIndex];
    quizAnswered = true;
    const ic = q.options[i] === q.correctAnswer;
    if (ic) { quizScore++; playSuccessSound(); }
    updateSRS(q.correctWord, ic); renderQuiz();
}
function nextQuestion() { quizAnswered = false; quizIndex++; renderQuiz(); }
function showQuizResult() {
    const t = quizQuestions.length; const p = t ? Math.round(quizScore / t * 100) : 0;
    const msg = p === 100 ? "🏆 Sempurna!" : p >= 80 ? "🎉 Bagus!" : p >= 60 ? "👍 Lumayan!" : p >= 40 ? "💪 Semangat!" : "📚 Belajar lagi!";
    setPage("🏁 Hasil Kuis", "Skor kamu.", `
        <div style="background:var(--card-soft);padding:25px;border-radius:16px;text-align:center;">
            <h1 style="font-size:52px;color:var(--blue);margin:10px 0;">${quizScore}/${t}</h1>
            <p style="font-size:18px;font-weight:600;">${p}%</p>
            <p style="margin-top:14px;">${msg}</p>
        </div>
        <div style="display:grid;gap:10px;margin-top:20px;">
            <button onclick="startQuiz()" style="width:100%;padding:14px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">🔁 Ulangi</button>
            <button onclick="showQuizMenu()" style="width:100%;padding:14px;">⚙️ Ubah</button>
            <button onclick="goHome()" style="width:100%;padding:14px;">🏠 Menu</button>
        </div>`);
}

// ==============================
// TYPING QUIZ
// ==============================
function showTypingMenu() {
    let opts = `<option value="all">Semua kategori</option>`;
    Object.keys(categories).forEach(c => opts += `<option value="${escapeAttr(c)}">${escapeHtml(c)}</option>`);
    setPage("✍️ Typing Quiz", "Ketik jawaban.", `
        <div style="background:var(--card-soft);padding:18px;border-radius:14px;">
            <label style="display:block;margin-bottom:6px;font-weight:600;">Kategori</label>
            <select id="typing-category" style="width:100%;padding:12px;border:1px solid var(--border);border-radius:10px;margin-bottom:14px;background:var(--card-bg);color:var(--dark);">${opts}</select>
            <label style="display:block;margin-bottom:6px;font-weight:600;">Arah</label>
            <select id="typing-direction" style="width:100%;padding:12px;border:1px solid var(--border);border-radius:10px;margin-bottom:14px;background:var(--card-bg);color:var(--dark);">
                <option value="mixed">Campuran</option><option value="en-id">Inggris → Indonesia</option><option value="id-en">Indonesia → Inggris</option>
            </select>
            <label style="display:block;margin-bottom:6px;font-weight:600;">Jumlah soal</label>
            ${countPickerHTML("typing-count", "typing-count-slider", vocabulary.length, 10, vocabulary.length)}
            <button onclick="startTyping()" style="width:100%;padding:14px;margin-top:16px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">🚀 Mulai</button>
        </div>
        <button onclick="goHome()" style="width:100%;padding:13px;margin-top:15px;">← Menu</button>`);
}
function startTyping() {
    const cat = document.getElementById("typing-category").value;
    const dir = document.getElementById("typing-direction").value;
    const count = readCountInput("typing-count", 1, vocabulary.length, 10);
    const pool = vocabulary.filter(it => cat === "all" || it[5] === cat).map(it => ({ word: it[0], meaning: it[1], category: it[5] }));
    if (!pool.length) { showToast("Tidak ada kata."); return; }
    const total = Math.min(count, pool.length);
    typingQuestions = [];
    const sh = shuffle(pool);
    for (let i = 0; i < total; i++) {
        const it = sh[i];
        const en2id = dir === "en-id" ? true : dir === "id-en" ? false : Math.random() < 0.5;
        typingQuestions.push({ question: en2id ? it.word : it.meaning, correctAnswer: en2id ? it.meaning : it.word, isEnToId: en2id, correctWord: it.word });
    }
    typingIndex = 0; typingScore = 0; typingAnswered = false; renderTyping();
}
function renderTyping() {
    if (typingIndex >= typingQuestions.length) { showTypingResult(); return; }
    const q = typingQuestions[typingIndex];
    const prog = `${typingIndex + 1} / ${typingQuestions.length}`;
    setPage("✍️ Typing", "Ketik jawaban.", `
        <button onclick="showTypingMenu()" style="margin-bottom:15px;">← Kembali</button>
        <div style="background:var(--card-soft);padding:12px;border-radius:10px;margin-bottom:15px;">
            <p style="font-size:12px;color:var(--muted);">Soal ${prog}</p>
            <p style="font-size:12px;color:var(--muted);">Skor: ${typingScore}</p>
        </div>
        <div style="background:var(--card-soft);padding:22px;border-radius:16px;margin-bottom:15px;">
            <p style="color:var(--muted);font-size:12px;">${q.isEnToId ? "Arti dari:" : "Bahasa Inggris dari:"}</p>
            <h2 style="margin-top:10px;font-size:26px;color:var(--blue);">${escapeHtml(q.question)}</h2>
        </div>
        <input id="typing-input" class="typing-input" type="text" placeholder="Ketik di sini..." autocomplete="off" ${typingAnswered ? "disabled" : ""} onkeydown="if(event.key==='Enter'){submitTyping();}">
        ${typingAnswered ? `
            <div style="margin-top:15px;padding:16px;border-radius:12px;background:#f0fdf4;color:#14532d;">
                <p style="font-size:13px;color:#166534;">Jawaban benar:</p>
                <p style="font-size:18px;font-weight:700;margin-top:4px;">${escapeHtml(q.correctAnswer)}</p>
            </div>
            <button onclick="nextTyping()" style="width:100%;padding:14px;margin-top:14px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">${typingIndex + 1 < typingQuestions.length ? "Berikutnya →" : "Lihat Hasil →"}</button>
        ` : `<button onclick="submitTyping()" style="width:100%;padding:15px;margin-top:15px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">✓ Cek</button>`}`);
    if (!typingAnswered) setTimeout(() => { const i = document.getElementById("typing-input"); if (i) i.focus(); }, 100);
}
function submitTyping() {
    if (typingAnswered) return;
    const inp = document.getElementById("typing-input"); if (!inp) return;
    if (!inp.value.trim()) { showToast("Ketik dulu!"); return; }
    const q = typingQuestions[typingIndex]; typingAnswered = true;
    const ic = normalizeText(inp.value) === normalizeText(q.correctAnswer);
    if (ic) { typingScore++; playSuccessSound(); }
    updateSRS(q.correctWord, ic); renderTyping();
}
function nextTyping() { typingAnswered = false; typingIndex++; renderTyping(); }
function showTypingResult() {
    const t = typingQuestions.length; const p = t ? Math.round(typingScore / t * 100) : 0;
    setPage("🏁 Hasil Typing", "Skor kamu.", `
        <div style="background:var(--card-soft);padding:25px;border-radius:16px;text-align:center;">
            <h1 style="font-size:52px;color:var(--blue);margin:10px 0;">${typingScore}/${t}</h1>
            <p style="font-size:18px;font-weight:600;">${p}%</p>
        </div>
        <div style="display:grid;gap:10px;margin-top:20px;">
            <button onclick="startTyping()" style="width:100%;padding:14px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">🔁 Ulangi</button>
            <button onclick="showTypingMenu()" style="width:100%;padding:14px;">⚙️ Ubah</button>
            <button onclick="goHome()" style="width:100%;padding:14px;">🏠 Menu</button>
        </div>`);
}

// ==============================
// MATCHING (MAX 15)
// ==============================
function showMatchingMenu() {
    let opts = `<option value="all">Semua kategori</option>`;
    Object.keys(categories).forEach(c => opts += `<option value="${escapeAttr(c)}">${escapeHtml(c)}</option>`);
    const MAX = 15;
    setPage("🎮 Matching Game", "Cocokkan kata kiri dengan arti kanan.", `
        <div style="background:var(--card-soft);padding:18px;border-radius:14px;">
            <label style="display:block;margin-bottom:6px;font-weight:600;">Kategori</label>
            <select id="match-category" style="width:100%;padding:12px;border:1px solid var(--border);border-radius:10px;margin-bottom:14px;background:var(--card-bg);color:var(--dark);">${opts}</select>
            <label style="display:block;margin-bottom:6px;font-weight:600;">Jumlah pasangan</label>
            ${countPickerHTML("match-count", "match-count-slider", Math.min(vocabulary.length, MAX), 5, MAX)}
            <p style="font-size:11px;color:var(--muted);margin-bottom:14px;">Maksimal 15 pasang.</p>
            <button onclick="startMatching()" style="width:100%;padding:14px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">🚀 Mulai</button>
        </div>
        <button onclick="goHome()" style="width:100%;padding:13px;margin-top:15px;">← Menu</button>`);
}
function startMatching() {
    const cat = document.getElementById("match-category").value;
    const MAX = 15;
    const count = readCountInput("match-count", 3, MAX, 5);
    matchingTotalPairs = count;
    const pool = vocabulary.filter(it => cat === "all" || it[5] === cat).map(it => ({ word: it[0], meaning: it[1] }));
    if (pool.length < count) { showToast("Kata kurang. Maks " + pool.length); return; }
    const sel = shuffle(pool).slice(0, count);
    matchingLeft = shuffle(sel.map(s => ({ pairId: s.word, text: s.word, done: false })));
    matchingRight = shuffle(sel.map(s => ({ pairId: s.word, text: s.meaning, done: false })));
    matchingSelected = null; matchingMatchedCount = 0; matchingAttempts = 0;
    renderMatching();
}
function renderMatching() {
    if (matchingMatchedCount >= matchingTotalPairs) {
        const acc = matchingAttempts > 0 ? Math.round(matchingTotalPairs / matchingAttempts * 100) : 100;
        playSuccessSound();
        setPage("🎮 Selesai", "Semua cocok.", `
            <div style="background:var(--card-soft);padding:25px;border-radius:16px;text-align:center;">
                <h1 style="font-size:48px;margin-bottom:10px;">🎉</h1>
                <p>Semua pasangan cocok!</p>
                <p style="margin-top:12px;font-size:14px;color:var(--muted);">Percobaan: ${matchingAttempts} • Akurasi: ${acc}%</p>
            </div>
            <div style="display:grid;gap:10px;margin-top:20px;">
                <button onclick="startMatching()" style="width:100%;padding:14px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">🔁 Main Lagi</button>
                <button onclick="showMatchingMenu()" style="width:100%;padding:14px;">⚙️ Ubah</button>
                <button onclick="goHome()" style="width:100%;padding:14px;">🏠 Menu</button>
            </div>`);
        return;
    }
    const lHtml = matchingLeft.map((p, i) => {
        const picked = matchingSelected && matchingSelected.side === "left" && matchingSelected.pairId === p.pairId;
        let cls = "match-card"; if (p.done) cls += " done"; if (picked) cls += " picked";
        return `<button class="${cls}" data-side="left" data-pair="${escapeAttr(p.pairId)}" data-idx="${i}" onclick="selectMatching('left', ${i})" ${p.done ? "disabled" : ""}>${escapeHtml(p.text)}</button>`;
    }).join("");
    const rHtml = matchingRight.map((p, i) => {
        const picked = matchingSelected && matchingSelected.side === "right" && matchingSelected.pairId === p.pairId;
        let cls = "match-card"; if (p.done) cls += " done"; if (picked) cls += " picked";
        return `<button class="${cls}" data-side="right" data-pair="${escapeAttr(p.pairId)}" data-idx="${i}" onclick="selectMatching('right', ${i})" ${p.done ? "disabled" : ""}>${escapeHtml(p.text)}</button>`;
    }).join("");
    setPage("🎮 Matching", "Klik kiri, lalu klik kanan.", `
        <button onclick="showMatchingMenu()" style="margin-bottom:15px;">← Kembali</button>
        <div style="background:var(--card-soft);padding:12px;border-radius:10px;margin-bottom:15px;">
            <p style="font-size:12px;color:var(--muted);">Cocok: ${matchingMatchedCount} / ${matchingTotalPairs}</p>
            <p style="font-size:12px;color:var(--muted);">Percobaan: ${matchingAttempts}</p>
        </div>
        <div class="match-board" id="match-board">
            <div class="match-col">${lHtml}</div>
            <div class="match-col">${rHtml}</div>
        </div>`);
}
function selectMatching(side, idx) {
    const item = side === "left" ? matchingLeft[idx] : matchingRight[idx];
    if (!item || item.done) return;
    if (!matchingSelected) { matchingSelected = { side, idx, pairId: item.pairId }; renderMatching(); return; }
    if (matchingSelected.side === side && matchingSelected.idx === idx) { matchingSelected = null; renderMatching(); return; }
    if (matchingSelected.side === side) { matchingSelected = { side, idx, pairId: item.pairId }; renderMatching(); return; }
    const first = matchingSelected.side === "left" ? matchingLeft[matchingSelected.idx] : matchingRight[matchingSelected.idx];
    matchingAttempts++;
    if (first.pairId === item.pairId) {
        first.done = true; item.done = true; matchingMatchedCount++;
        matchingSelected = null; playSuccessSound(); updateSRS(first.pairId, true); renderMatching();
    } else {
        const fb = document.querySelector(`button[data-side="${matchingSelected.side}"][data-idx="${matchingSelected.idx}"]`);
        const sb = document.querySelector(`button[data-side="${side}"][data-idx="${idx}"]`);
        if (fb) fb.classList.add("bad"); if (sb) sb.classList.add("bad");
        setTimeout(() => { matchingSelected = null; renderMatching(); }, 400);
        showToast("❌ Belum cocok!");
    }
}

// ==============================
// FLASHCARD
// ==============================
function showFlashcardMenu() {
    let opts = `<option value="all">Semua kategori</option>`;
    Object.keys(categories).forEach(c => opts += `<option value="${escapeAttr(c)}">${escapeHtml(c)}</option>`);
    setPage("🃏 Flashcard", "Belajar kartu balik.", `
        <div style="background:var(--card-soft);padding:18px;border-radius:14px;">
            <label style="display:block;margin-bottom:6px;font-weight:600;">Kategori</label>
            <select id="fc-category" style="width:100%;padding:12px;border:1px solid var(--border);border-radius:10px;margin-bottom:14px;background:var(--card-bg);color:var(--dark);">${opts}</select>
            <label style="display:block;margin-bottom:6px;font-weight:600;">Jumlah kartu</label>
            ${countPickerHTML("fc-count", "fc-count-slider", vocabulary.length, 10, vocabulary.length)}
            <button onclick="startFlashcard()" style="width:100%;padding:14px;margin-top:16px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">🚀 Mulai</button>
        </div>
        <button onclick="goHome()" style="width:100%;padding:13px;margin-top:15px;">← Menu</button>`);
}
function startFlashcard() {
    const cat = document.getElementById("fc-category").value;
    const count = readCountInput("fc-count", 1, vocabulary.length, 10);
    const pool = vocabulary.filter(it => cat === "all" || it[5] === cat).map(it => ({
        word: it[0], meaning: it[1], pronunciation: it[2], example: it[3], translation: it[4], category: it[5]
    }));
    if (!pool.length) { showToast("Tidak ada kata."); return; }
    flashcardPool = shuffle(pool).slice(0, Math.min(count, pool.length));
    flashcardIndex = 0; flashcardRevealed = false; renderFlashcard();
}
function renderFlashcard() {
    if (flashcardIndex >= flashcardPool.length) {
        setPage("🃏 Selesai", "Semua kartu selesai.", `
            <div style="background:var(--card-soft);padding:25px;border-radius:16px;text-align:center;">
                <h1 style="font-size:48px;margin-bottom:10px;">🎉</h1>
                <p>Review ${flashcardPool.length} kartu selesai!</p>
            </div>
            <div style="display:grid;gap:10px;margin-top:20px;">
                <button onclick="startFlashcard()" style="width:100%;padding:14px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">🔁 Ulangi</button>
                <button onclick="showFlashcardMenu()" style="width:100%;padding:14px;">⚙️ Ubah</button>
                <button onclick="goHome()" style="width:100%;padding:14px;">🏠 Menu</button>
            </div>`);
        return;
    }
    const item = flashcardPool[flashcardIndex];
    const prog = `${flashcardIndex + 1} / ${flashcardPool.length}`;
    setPage("🃏 Flashcard", "Tap kartu.", `
        <button onclick="showFlashcardMenu()" style="margin-bottom:15px;">← Kembali</button>
        <p style="color:var(--muted);margin-bottom:10px;font-size:13px;">Kartu ${prog}</p>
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
                <button class="fc-wrong" onclick="flashcardAnswer(false)">✗ Belum</button>
                <button class="fc-right" onclick="flashcardAnswer(true)">✓ Tahu</button>
            </div>
        ` : `<button onclick="revealFlashcard()" style="width:100%;padding:14px;margin-top:15px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">👁 Lihat Arti</button>`}`);
}
function revealFlashcard() { if (flashcardRevealed) return; flashcardRevealed = true; renderFlashcard(); }
function flashcardAnswer(ik) {
    const item = flashcardPool[flashcardIndex];
    updateSRS(item.word, ik); incrementDailyCount();
    if (ik) playSuccessSound();
    flashcardRevealed = false; flashcardIndex++; renderFlashcard();
}

// ==============================
// LISTENING
// ==============================
function showListeningMenu() {
    let opts = `<option value="all">Semua kategori</option>`;
    Object.keys(categories).forEach(c => opts += `<option value="${escapeAttr(c)}">${escapeHtml(c)}</option>`);
    setPage("🎧 Listening", "Dengar lalu jawab.", `
        <div style="background:var(--card-soft);padding:18px;border-radius:14px;">
            <label style="display:block;margin-bottom:6px;font-weight:600;">Kategori</label>
            <select id="lst-category" style="width:100%;padding:12px;border:1px solid var(--border);border-radius:10px;margin-bottom:14px;background:var(--card-bg);color:var(--dark);">${opts}</select>
            <label style="display:block;margin-bottom:6px;font-weight:600;">Jumlah soal</label>
            ${countPickerHTML("lst-count", "lst-count-slider", vocabulary.length, 10, vocabulary.length)}
            <button onclick="startListening()" style="width:100%;padding:14px;margin-top:16px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">🚀 Mulai</button>
        </div>
        <button onclick="goHome()" style="width:100%;padding:13px;margin-top:15px;">← Menu</button>`);
}
function startListening() {
    if (!("speechSynthesis" in window)) { showToast("Audio tidak didukung."); return; }
    const cat = document.getElementById("lst-category").value;
    const count = readCountInput("lst-count", 1, vocabulary.length, 10);
    const pool = vocabulary.filter(it => cat === "all" || it[5] === cat).map(it => ({ word: it[0], meaning: it[1] }));
    if (pool.length < 4) { showToast("Butuh minimal 4 kata."); return; }
    const total = Math.min(count, pool.length);
    listeningQuestions = [];
    const sh = shuffle(pool);
    for (let i = 0; i < total; i++) {
        const c = sh[i];
        const ds = shuffle(pool.filter(p => p.word !== c.word)).slice(0, 3);
        listeningQuestions.push({ word: c.word, correctAnswer: c.meaning, options: shuffle([c.meaning, ...ds.map(d => d.meaning)]) });
    }
    listeningIndex = 0; listeningScore = 0; listeningAnswered = false; renderListening();
}
function renderListening() {
    if (listeningIndex >= listeningQuestions.length) { showListeningResult(); return; }
    const q = listeningQuestions[listeningIndex];
    const prog = `${listeningIndex + 1} / ${listeningQuestions.length}`;
    const ops = q.options.map((opt, i) => {
        const ic = listeningAnswered && opt === q.correctAnswer;
        const iw = listeningAnswered && opt !== q.correctAnswer;
        let bg = "var(--card-soft)"; if (ic) bg = "#c8f0d8"; if (iw) bg = "#fde0e0";
        return `<button onclick="answerListening(${i})" ${listeningAnswered ? "disabled" : ""} style="width:100%;padding:14px;margin-bottom:10px;background:${bg};border:0;border-radius:10px;text-align:left;color:var(--dark);font-size:14px;">${escapeHtml(opt)}</button>`;
    }).join("");
    const enc = encodeURIComponent(q.word);
    setPage("🎧 Listening", "Dengar lalu jawab.", `
        <button onclick="showListeningMenu()" style="margin-bottom:15px;">← Kembali</button>
        <div style="background:var(--card-soft);padding:12px;border-radius:10px;margin-bottom:15px;">
            <p style="font-size:12px;color:var(--muted);">Soal ${prog}</p>
            <p style="font-size:12px;color:var(--muted);">Skor: ${listeningScore}</p>
        </div>
        <div style="background:var(--card-soft);padding:22px;border-radius:16px;margin-bottom:15px;text-align:center;">
            <p style="color:var(--muted);font-size:12px;margin-bottom:14px;">Dengar lalu pilih artinya:</p>
            <button onclick="speakWord(decodeURIComponent('${enc}'))" style="padding:16px 28px;background:var(--blue);color:white;border:0;border-radius:12px;font-size:16px;font-weight:600;">🔊 Putar Audio</button>
        </div>
        <div>${ops}</div>
        ${listeningAnswered ? `<button onclick="nextListening()" style="width:100%;padding:14px;margin-top:10px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">${listeningIndex + 1 < listeningQuestions.length ? "Berikutnya →" : "Lihat Hasil →"}</button>` : ""}`);
    setTimeout(() => speakWord(q.word), 400);
}
function answerListening(i) {
    if (listeningAnswered) return;
    const q = listeningQuestions[listeningIndex];
    listeningAnswered = true;
    const ic = q.options[i] === q.correctAnswer;
    if (ic) { listeningScore++; playSuccessSound(); }
    updateSRS(q.word, ic); renderListening();
}
function nextListening() { listeningAnswered = false; listeningIndex++; renderListening(); }
function showListeningResult() {
    const t = listeningQuestions.length; const p = t ? Math.round(listeningScore / t * 100) : 0;
    setPage("🎧 Hasil Listening", "Skor kamu.", `
        <div style="background:var(--card-soft);padding:25px;border-radius:16px;text-align:center;">
            <h1 style="font-size:52px;color:var(--blue);margin:10px 0;">${listeningScore}/${t}</h1>
            <p style="font-size:18px;font-weight:600;">${p}%</p>
        </div>
        <div style="display:grid;gap:10px;margin-top:20px;">
            <button onclick="startListening()" style="width:100%;padding:14px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">🔁 Ulangi</button>
            <button onclick="showListeningMenu()" style="width:100%;padding:14px;">⚙️ Ubah</button>
            <button onclick="goHome()" style="width:100%;padding:14px;">🏠 Menu</button>
        </div>`);
}

// ==============================
// REVIEW
// ==============================
function showReviewPage() {
    const due = vocabulary.filter(it => isWordDueForReview(it[0])).map(it => ({ word: it[0], meaning: it[1], srs: srsData[it[0]] }));
    const total = Object.keys(srsData).length;
    if (!total) {
        setPage("🔁 Review", "Kata untuk diulang.", `
            <div style="background:var(--card-soft);padding:25px;border-radius:16px;text-align:center;">
                <h1 style="font-size:48px;margin-bottom:10px;">📭</h1>
                <p>Belum ada yang perlu diulang.</p>
            </div>
            <button onclick="goHome()" style="width:100%;padding:13px;margin-top:15px;">← Menu</button>`);
        return;
    }
    if (!due.length) {
        setPage("🔁 Review", "Kata untuk diulang.", `
            <div style="background:var(--card-soft);padding:25px;border-radius:16px;text-align:center;">
                <h1 style="font-size:48px;margin-bottom:10px;">✅</h1>
                <p>Tidak ada yang perlu diulang.</p>
                <p style="font-size:13px;color:var(--muted);margin-top:10px;">Total di SRS: ${total}</p>
            </div>
            <button onclick="goHome()" style="width:100%;padding:13px;margin-top:15px;">← Menu</button>`);
        return;
    }
    const list = due.map(it => `<div class="review-item">
        <div><div class="review-word">${escapeHtml(it.word)}</div><div class="review-meta">${escapeHtml(it.meaning)}</div></div>
        <span class="box-badge box-${it.srs.box}">Box ${it.srs.box}</span></div>`).join("");
    setPage("🔁 Review", `${due.length} kata perlu diulang.`, `
        <div style="background:#fef3c7;padding:14px;border-radius:12px;margin-bottom:15px
        ;">
            <h3 style="margin-bottom:8px;">Kata yang perlu diulang</h3>
            <p style="font-size:13px;color:#92400e;">Jawab kartu satu per satu untuk memperkuat ingatan.</p>
        </div>
        <div style="display:grid;gap:10px;">
            ${list}
        </div>
        <button onclick="startReview()" style="width:100%;padding:15px;margin-top:18px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">
            🚀 Mulai Review
        </button>
        <button onclick="goHome()" style="width:100%;padding:13px;margin-top:10px;">
            ← Kembali ke Menu
        </button>
    `);
}

// ==============================
// REVIEW / SRS
// ==============================
let reviewPool = [];
let reviewIndex = 0;
let reviewRevealed = false;

function startReview() {
    reviewPool = shuffle(
        vocabulary
            .filter(it => isWordDueForReview(it[0]))
            .map(it => ({
                word: it[0],
                meaning: it[1],
                pronunciation: it[2],
                example: it[3],
                translation: it[4]
            }))
    );

    if (!reviewPool.length) {
        showToast("Tidak ada kata untuk diulang.");
        showReviewPage();
        return;
    }

    reviewIndex = 0;
    reviewRevealed = false;
    renderReview();
}

function renderReview() {
    if (reviewIndex >= reviewPool.length) {
        setPage("🎉 Review Selesai", "Semua kartu sudah diperiksa.", `
            <div style="background:var(--card-soft);padding:25px;border-radius:16px;text-align:center;">
                <h1 style="font-size:48px;">🏆</h1>
                <h2 style="margin-top:10px;">Review selesai!</h2>
                <p style="margin-top:10px;">${reviewPool.length} kata sudah diulang.</p>
            </div>
            <button onclick="showReviewPage()" style="width:100%;padding:14px;margin-top:15px;">
                🔁 Kembali ke Review
            </button>
            <button onclick="goHome()" style="width:100%;padding:14px;margin-top:10px;">
                🏠 Menu Utama
            </button>
        `);
        return;
    }

    const item = reviewPool[reviewIndex];

    setPage("🔁 Review", "Ulangi kata agar lebih mudah diingat.", `
        <button onclick="showReviewPage()" style="margin-bottom:15px;">← Kembali</button>

        <p style="font-size:13px;color:var(--muted);margin-bottom:12px;">
            Kartu ${reviewIndex + 1} / ${reviewPool.length}
        </p>

        <div class="flashcard ${reviewRevealed ? "revealed" : ""}"
             onclick="revealReview()">

            ${reviewRevealed ? `
                <div class="fc-label">ARTI</div>
                <div class="fc-word">${escapeHtml(item.meaning)}</div>
                <div class="fc-sub">${escapeHtml(item.pronunciation)}</div>
                <div class="fc-sub" style="margin-top:12px;font-size:13px;">
                    ${escapeHtml(item.example)}
                </div>
                <div class="fc-sub" style="margin-top:6px;font-size:12px;">
                    ${escapeHtml(item.translation)}
                </div>
            ` : `
                <div class="fc-label">INGAT ARTINYA?</div>
                <div class="fc-word">${escapeHtml(item.word)}</div>
                <div class="fc-sub">Pikirkan artinya sebelum membuka kartu.</div>
            `}
        </div>

        ${reviewRevealed ? `
            <div class="flashcard-actions">
                <button class="fc-wrong" onclick="answerReview(false)">
                    ✗ Belum Tahu
                </button>
                <button class="fc-right" onclick="answerReview(true)">
                    ✓ Sudah Tahu
                </button>
            </div>
        ` : `
            <button onclick="revealReview()" style="width:100%;padding:14px;margin-top:15px;background:var(--blue);color:white;border:0;border-radius:12px;font-weight:600;">
                👁 Lihat Arti
            </button>
        `}
    `);
}

function revealReview() {
    if (reviewRevealed) return;
    reviewRevealed = true;
    renderReview();
}

function answerReview(correct) {
    const item = reviewPool[reviewIndex];

    updateSRS(item.word, correct);
    incrementDailyCount();

    if (correct) playSuccessSound();

    reviewIndex++;
    reviewRevealed = false;
    renderReview();
}

// ==============================
// GRAMMAR
// ==============================
function showGrammarPage() {
    const grammar = [
        {
            name: "Noun",
            meaning: "Kata benda",
            description: "Nama orang, tempat, benda, atau sesuatu.",
            examples: [
                ["Book", "Buku"],
                ["Money", "Uang"],
                ["Company", "Perusahaan"]
            ]
        },
        {
            name: "Pronoun",
            meaning: "Kata ganti",
            description: "Kata yang menggantikan nama orang atau benda.",
            examples: [
                ["I", "Saya"],
                ["You", "Kamu"],
                ["They", "Mereka"]
            ]
        },
        {
            name: "Verb",
            meaning: "Kata kerja",
            description: "Kata yang menunjukkan tindakan atau keadaan.",
            examples: [
                ["Read", "Membaca"],
                ["Buy", "Membeli"],
                ["Learn", "Belajar"]
            ]
        },
        {
            name: "Adjective",
            meaning: "Kata sifat",
            description: "Kata yang menjelaskan sifat suatu benda atau orang.",
            examples: [
                ["Good", "Bagus"],
                ["Big", "Besar"],
                ["Expensive", "Mahal"]
            ]
        },
        {
            name: "Adverb",
            meaning: "Kata keterangan",
            description: "Kata yang menjelaskan bagaimana atau kapan sesuatu dilakukan.",
            examples: [
                ["Quickly", "Dengan cepat"],
                ["Slowly", "Dengan lambat"],
                ["Always", "Selalu"]
            ]
        },
        {
            name: "Preposition",
            meaning: "Kata depan",
            description: "Menunjukkan hubungan tempat, waktu, atau posisi.",
            examples: [
                ["In", "Di dalam"],
                ["On", "Di atas"],
                ["Under", "Di bawah"]
            ]
        },
        {
            name: "Conjunction",
            meaning: "Kata penghubung",
            description: "Menghubungkan kata atau kalimat.",
            examples: [
                ["And", "Dan"],
                ["But", "Tetapi"],
                ["Because", "Karena"]
            ]
        },
        {
            name: "Interjection",
            meaning: "Kata seru",
            description: "Kata untuk menunjukkan perasaan atau reaksi.",
            examples: [
                ["Wow", "Wah"],
                ["Oh", "Oh"],
                ["Ouch", "Aduh"]
            ]
        }
    ];

    const html = `
        <button onclick="goHome()" style="margin-bottom:15px;">
            ← Kembali ke Menu
        </button>

        <div style="background:var(--card-soft);padding:16px;border-radius:14px;margin-bottom:15px;">
            <h3>📖 Apa itu Parts of Speech?</h3>
            <p style="margin-top:8px;">
                Parts of Speech adalah 8 kelompok kata dalam bahasa Inggris.
                Setiap kelompok mempunyai tugas berbeda dalam kalimat.
            </p>
        </div>

        <div style="display:grid;gap:12px;">
            ${grammar.map((item, index) => `
                <div style="background:var(--card-soft);padding:16px;border-radius:14px;">
                    <h3 style="color:var(--blue);">
                        ${index + 1}. ${item.name}
                    </h3>

                    <p style="font-weight:600;margin-top:5px;">
                        ${item.meaning}
                    </p>

                    <p style="font-size:13px;color:var(--muted);margin-top:8px;">
                        ${item.description}
                    </p>

                    <div style="margin-top:12px;display:grid;gap:8px;">
                        ${item.examples.map(ex => `
                            <div style="display:flex;justify-content:space-between;align-items:center;background:var(--card-bg);padding:10px;border-radius:8px;">
                                <div>
                                    <strong>${ex[0]}</strong>
                                    <span style="color:var(--muted);font-size:13px;">
                                        = ${ex[1]}
                                    </span>
                                </div>
                                <button onclick="speakWord('${ex[0]}')" style="padding:6px 10px;">
                                    🔊
                                </button>
                            </div>
                        `).join("")}
                    </div>
                </div>
            `).join("")}
        </div>
    `;

    setPage("📖 Grammar", "Belajar 8 Parts of Speech.", html);
}

// ==============================
// INISIALISASI APLIKASI
// ==============================
document.addEventListener("DOMContentLoaded", function() {
    updateStreakOnOpen();
    updateProgress();

    const status = document.getElementById("app-status");

    if (status) {
        status.textContent =
            "Aplikasi siap digunakan • " +
            vocabulary.length +
            " kosakata tersedia.";
    }
});
