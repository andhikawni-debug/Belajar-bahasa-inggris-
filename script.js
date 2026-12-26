// ==============================
// DATA (80 kata, 10 per kategori)
// ==============================
const vocabulary = [
    // Basic English (10)
    ["hello","halo","he-lo","Hello, my name is John.","Halo, nama saya John.","Basic English"],
    ["goodbye","selamat tinggal","gud-bai","Goodbye, see you tomorrow.","Selamat tinggal, sampai besok.","Basic English"],
    ["please","tolong atau silakan","pliz","Please help me.","Tolong bantu saya.","Basic English"],
    ["thank","berterima kasih","thengk","Thank you for your help.","Terima kasih atas bantuanmu.","Basic English"],
    ["sorry","maaf","so-ri","I am sorry.","Saya minta maaf.","Basic English"],
    ["yes","ya","yes","Yes, I understand.","Ya, saya mengerti.","Basic English"],
    ["no","tidak","no","No, thank you.","Tidak, terima kasih.","Basic English"],
    ["excuse","permisi","eks-kyus","Excuse me, where is the bathroom?","Permisi, di mana kamar mandi?","Basic English"],
    ["welcome","selamat datang","wel-kam","Welcome to my home.","Selamat datang di rumah saya.","Basic English"],
    ["name","nama","neim","My name is Sarah.","Nama saya Sarah.","Basic English"],

    // Daily Life (10)
    ["wake","bangun","weik","I wake up early.","Saya bangun lebih awal.","Daily Life"],
    ["sleep","tidur","slip","I sleep at night.","Saya tidur pada malam hari.","Daily Life"],
    ["eat","makan","it","I eat breakfast.","Saya makan sarapan.","Daily Life"],
    ["drink","minum","dringk","I drink water.","Saya minum air.","Daily Life"],
    ["work","bekerja","werk","I work every day.","Saya bekerja setiap hari.","Daily Life"],
    ["walk","berjalan","wok","I walk to school.","Saya berjalan ke sekolah.","Daily Life"],
    ["run","berlari","ran","She runs every morning.","Dia berlari setiap pagi.","Daily Life"],
    ["read","membaca","rid","I read a book every night.","Saya membaca buku setiap malam.","Daily Life"],
    ["write","menulis","rait","He writes a letter.","Dia menulis surat.","Daily Life"],
    ["buy","membeli","bai","I buy food at the market.","Saya membeli makanan di pasar.","Daily Life"],

    // People & Family (10)
    ["person","orang","per-sen","She is a kind person.","Dia orang yang baik.","People & Family"],
    ["family","keluarga","fe-mi-li","My family is happy.","Keluarga saya bahagia.","People & Family"],
    ["father","ayah","fa-dher","My father is working.","Ayah saya sedang bekerja.","People & Family"],
    ["mother","ibu","ma-dher","My mother is cooking.","Ibu saya sedang memasak.","People & Family"],
    ["friend","teman","frend","He is my friend.","Dia teman saya.","People & Family"],
    ["brother","saudara laki-laki","bra-dher","My brother plays football.","Saudara laki-laki saya bermain sepak bola.","People & Family"],
    ["sister","saudara perempuan","sis-ter","My sister is a teacher.","Saudara perempuan saya seorang guru.","People & Family"],
    ["child","anak","chaild","The child is playing.","Anak itu sedang bermain.","People & Family"],
    ["man","laki-laki","men","That man is tall.","Laki-laki itu tinggi.","People & Family"],
    ["woman","perempuan","wo-men","That woman is kind.","Perempuan itu baik.","People & Family"],

    // Food & Health (10)
    ["food","makanan","fud","This food is delicious.","Makanan ini lezat.","Food & Health"],
    ["water","air","wo-ter","Water is important.","Air itu penting.","Food & Health"],
    ["rice","beras atau nasi","rais","I eat rice every day.","Saya makan nasi setiap hari.","Food & Health"],
    ["fruit","buah","frut","Fruit is healthy.","Buah itu menyehatkan.","Food & Health"],
    ["healthy","sehat","hel-thi","Healthy food is important.","Makanan sehat itu penting.","Food & Health"],
    ["meat","daging","mit","I eat meat for dinner.","Saya makan daging untuk makan malam.","Food & Health"],
    ["bread","roti","bred","She buys bread every morning.","Dia membeli roti setiap pagi.","Food & Health"],
    ["milk","susu","milk","I drink milk every morning.","Saya minum susu setiap pagi.","Food & Health"],
    ["sick","sakit","sik","I am sick today.","Saya sakit hari ini.","Food & Health"],
    ["medicine","obat","me-di-sin","Take your medicine.","Minum obatmu.","Food & Health"],

    // Education (10)
    ["book","buku","buk","I read a book.","Saya membaca buku.","Education"],
    ["learn","belajar","lern","I learn English.","Saya belajar bahasa Inggris.","Education"],
    ["study","belajar atau mempelajari","sta-di","I study every day.","Saya belajar setiap hari.","Education"],
    ["teacher","guru","ti-cher","The teacher is kind.","Guru itu baik.","Education"],
    ["student","murid atau siswa","stu-dent","The student reads a book.","Murid itu membaca buku.","Education"],
    ["school","sekolah","skul","My school is big.","Sekolah saya besar.","Education"],
    ["class","kelas","klas","The class starts at 8.","Kelas dimulai jam 8.","Education"],
    ["lesson","pelajaran","le-sen","The lesson is interesting.","Pelajaran itu menarik.","Education"],
    ["homework","pekerjaan rumah","hom-werk","I do my homework.","Saya mengerjakan PR.","Education"],
    ["test","ujian","test","We have a test today.","Kami ada ujian hari ini.","Education"],

    // Economics (10)
    ["economy","perekonomian","i-ko-no-mi","The economy is growing.","Perekonomian sedang berkembang.","Economics"],
    ["money","uang","ma-ni","Money is used to buy goods.","Uang digunakan untuk membeli barang.","Economics"],
    ["goods","barang","gudz","People buy goods every day.","Orang membeli barang setiap hari.","Economics"],
    ["services","jasa atau layanan","ser-vi-siz","Doctors provide services.","Dokter menyediakan layanan.","Economics"],
    ["market","pasar","mar-ket","The market sells many products.","Pasar menjual banyak produk.","Economics"],
    ["price","harga","prais","The price is high.","Harganya mahal.","Economics"],
    ["cost","biaya","kost","The cost of food is rising.","Biaya makanan sedang meningkat.","Economics"],
    ["value","nilai","val-yu","This product has great value.","Produk ini memiliki nilai yang tinggi.","Economics"],
    ["income","pendapatan","in-kam","Her income is increasing.","Pendapatannya sedang meningkat.","Economics"],
    ["wealth","kekayaan","welth","Wealth can grow over time.","Kekayaan dapat bertambah seiring waktu.","Economics"],

    // Business (10)
    ["company","perusahaan","kam-pe-ni","The company is growing.","Perusahaan itu berkembang.","Business"],
    ["customer","pelanggan","kas-te-mer","The customer buys a product.","Pelanggan membeli produk.","Business"],
    ["product","produk","pro-dakt","This product is useful.","Produk ini berguna.","Business"],
    ["sales","penjualan","seils","Sales are increasing.","Penjualan sedang meningkat.","Business"],
    ["manager","manajer","me-ne-jer","The manager leads the team.","Manajer memimpin tim.","Business"],
    ["employee","karyawan","em-plo-yi","The employee works hard.","Karyawan itu bekerja keras.","Business"],
    ["office","kantor","o-fis","I work in an office.","Saya bekerja di kantor.","Business"],
    ["meeting","rapat","mi-ting","The meeting starts at 9.","Rapat dimulai jam 9.","Business"],
    ["team","tim","tim","Our team is strong.","Tim kami kuat.","Business"],
    ["client","klien","klai-en","The client is happy.","Klien itu senang.","Business"],

    // Finance & Investing (10)
    ["invest","berinvestasi","in-vest","I invest for the future.","Saya berinvestasi untuk masa depan.","Finance & Investing"],
    ["stock","saham","stok","He buys company stock.","Dia membeli saham perusahaan.","Finance & Investing"],
    ["dividend","dividen","di-vi-den","The company pays a dividend.","Perusahaan membayar dividen.","Finance & Investing"],
    ["risk","risiko","risk","Every investment has risk.","Setiap investasi memiliki risiko.","Finance & Investing"],
    ["return","imbal hasil","ri-tern","The investment has a good return.","Investasi itu memiliki imbal hasil yang baik.","Finance & Investing"],
    ["bank","bank","benk","I save money in the bank.","Saya menabung di bank.","Finance & Investing"],
    ["save","menabung","seiv","I save money every month.","Saya menabung setiap bulan.","Finance & Investing"],
    ["loan","pinjaman","loun","He takes a loan from the bank.","Dia mengambil pinjaman dari bank.","Finance & Investing"],
    ["interest","bunga","in-trest","The bank gives interest.","Bank memberikan bunga.","Finance & Investing"],
    ["debt","utang","det","He has a lot of debt.","Dia punya banyak utang.","Finance & Investing"]
];

const categories = {
    "Basic English":"Kosakata dasar bahasa Inggris.",
    "Daily Life":"Kosakata aktivitas sehari-hari.",
    "People & Family":"Kosakata orang dan keluarga.",
    "Food & Health":"Kosakata makanan dan kesehatan.",
    "Education":"Kosakata pendidikan.",
    "Economics":"Kosakata ekonomi.",
    "Business":"Kosakata bisnis.",
    "Finance & Investing":"Kosakata keuangan dan investasi."
};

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
        Object.keys(raw).forEach(word => {
            const item = raw[word];
            if (item && typeof item === "object" &&
                typeof item.box === "number" &&
                typeof item.due === "number" &&
                typeof item.correct === "number" &&
                typeof item.wrong === "number") {
                const maxFuture = Date.now() + 365 * 86400000;
                if (item.due > maxFuture) item.due = Date.now();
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

function saveSRS() {
    try { localStorage.setItem("englishMasterSRS", JSON.stringify(srsData)); } catch (e) {}
}

function saveDaily() {
    try { localStorage.setItem("englishMasterDaily", JSON.stringify(dailyStats)); } catch (e) {}
}

function saveStreak() {
    try { localStorage.setItem("englishMasterStreak", JSON.stringify(streakData)); } catch (e) {}
}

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
    else if (pageName === "review") showReviewPage();
    else if (pageName === "grammar") setPage("📝 Grammar", "Belajar tata bahasa.", "<p>Fitur ini sedang dalam pengembangan.</p>");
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
                style="padding:17px;text-align:left;background:#f1f5ff;border:0;border-radius:14px;color:#202b45;">
                <strong>${escapeHtml(category)}</strong>
                <p style="margin-top:6px;font-size:12px;">${escapeHtml(categories[category])}</p>
                <p style="margin-top:8px;font-size:12px;">${learned}/${words.length} kata dipelajari (${percent}%)</p>
                <div style="height:7px;background:#dce5f5;border-radius:10px;margin-top:8px;">
                    <div style="height:7px;width:${percent}%;background:#3978f6;border-radius:10px;"></div>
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
                style="width:100%;padding:13px;border:1px solid #ccd5e5;border-radius:10px;font-size:15px;">
        </div>
        <select id="word-filter" onchange="renderWordList()"
            style="width:100%;padding:12px;border:1px solid #ccd5e5;border-radius:10px;margin-bottom:15px;">
            <option value="all" ${searchFilter === "all" ? "selected" : ""}>Semua kosakata</option>
            <option value="learned" ${searchFilter === "learned" ? "selected" : ""}>Sudah dipelajari</option>
            <option value="unlearned" ${searchFilter === "unlearned" ? "selected" : ""}>Belum dipelajari</option>
        </select>
        <p style="color:#718096;margin-bottom:10px;">${escapeHtml(currentCategory)} | Kata ${currentWord + 1} dari ${words.length}</p>
        <div style="background:#f1f5ff;padding:22px;border-radius:16px;">
            <p style="color:#718096;">KOSAKATA INGGRIS</p>
            <h1 style="font-size:34px;color:#2878e5;margin:12px 0;">${escapeHtml(item.word)}</h1>
            <h2>${escapeHtml(item.meaning)}</h2>
            <p style="margin-top:12px;">Cara baca: ${escapeHtml(item.pronunciation)}</p>
            <button onclick="playWord()" style="margin-top:15px;">🔊 Dengarkan</button>
        </div>
        <div style="margin-top:20px;padding:15px;background:#f8f9fc;border-radius:14px;">
            <h3>Contoh kalimat</h3>
            <p style="margin-top:10px;">${escapeHtml(item.example)}</p>
            <p style="margin-top:8px;color:#718096;">${escapeHtml(item.translation)}</p>
        </div>
        <button onclick="toggleLearned()"
            style="width:100%;padding:14px;margin-top:18px;background:${learned ? '#16a36a' : '#2878e5'};color:white;border:0;border-radius:12px;">
            ${learned ? "✓ Sudah dipelajari" : "Tandai sudah dipelajari"}
        </button>
        <div style="display:flex;gap:10px;margin-top:15px;">
            <button onclick="previousWord()" style="flex:1;padding:12px;">← Sebelumnya</button>
            <button onclick="nextWord()" style="flex:1;padding:12px;">Berikutnya →</button>
        </div>
        <div style="margin-top:25px;">
            <h3>Daftar kosakata kategori ini</h3>
            <p style="font-size:12px;color:#718096;margin:6px 0 12px;">Tekan kata untuk membukanya.</p>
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

    let html = `<p style="font-size:12px;color:#718096;margin-bottom:10px;">${results.length} kosakata ditemukan</p>`;

    if (!results.length) {
        html += `<p style="padding:15px;background:#f1f5ff;border-radius:10px;">Kosakata tidak ditemukan.</p>`;
    } else {
        html += results.map(item => `
            <button onclick="openWordByName('${escapeAttr(item.word)}')"
                style="width:100%;display:flex;justify-content:space-between;align-items:center;text-align:left;padding:13px;margin-bottom:8px;border:0;border-radius:10px;background:#f1f5ff;color:#202b45;">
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
        <div style="background:#f1f5ff;padding:20px;border-radius:15px;">
            <h2>${percent}%</h2>
            <p>Progress keseluruhan</p>
            <div style="height:10px;background:#dce5f5;border-radius:10px;margin-top:12px;">
                <div style="height:10px;width:${percent}%;background:#3978f6;border-radius:10px;"></div>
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
                    <div style="background:#f8f9fc;padding:14px;border-radius:12px;">
                        <strong>${escapeHtml(category)}</strong>
                        <p style="font-size:12px;margin:5px 0;">${count}/${words.length} kata (${pct}%)</p>
                        <div style="height:7px;background:#dce5f5;border-radius:10px;">
                            <div style="height:7px;width:${pct}%;background:#3978f6;border-radius:10px;"></div>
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
    if (srs.wrong > 0 && srs.wrong >= srs.correct) return true;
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
        <div style="background:#f1f5ff;padding:18px;border-radius:14px;">
            <label style="display:block;margin-bottom:6px;font-weight:600;">Kategori</label>
            <select id="quiz-category" style="width:100%;padding:12px;border:1px solid #ccd5e5;border-radius:10px;margin-bottom:14px;">${categoryOptions}</select>
            <label style="display:block;margin-bottom:6px;font-weight:600;">Arah</label>
            <select id="quiz-direction" style="width:100%;padding:12px;border:1px solid #ccd5e5;border-radius:10px;margin-bottom:14px;">
                <option value="mixed">Campuran</option>
                <option value="en-id">Inggris → Indonesia</option>
                <option value="id-en">Indonesia → Inggris</option>
            </select>
            <label style="display:block;margin-bottom:6px;font-weight:600;">Jumlah soal</label>
            <select id="quiz-count" style="width:100%;padding:12px;border:1px solid #ccd5e5;border-radius:10px;">
                <option value="5">5 soal</option><option value="10">10 soal</option><option value="20">20 soal</option>
            </select>
            <button onclick="startQuiz()" style="width:100%;padding:14px;margin-top:16px;background:#2878e5;color:white;border:0;border-radius:12px;font-weight:600;">🚀 Mulai Kuis</button>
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
        let bg = "#f1f5ff";
        if (isCorrect) bg = "#c8f0d8";
        if (isWrong) bg = "#fde0e0";
        return `<button onclick="answerQuiz(${idx})" ${quizAnswered ? "disabled" : ""}
            style="width:100%;padding:14px;margin-bottom:10px;background:${bg};border:0;border-radius:10px;text-align:left;color:#202b45;font-size:14px;${quizAnswered ? 'cursor:default;' : ''}">
            ${escapeHtml(opt)}</button>`;
    }).join("");

    const speakText = q.isEnToId ? q.question : q.correctAnswer;
    const speakEncoded = encodeURIComponent(speakText);

    setPage("🧩 Word Quiz", "Jawab soal dengan benar.", `
        <button onclick="showQuizMenu()" style="margin-bottom:15px;">← Kembali ke pengaturan</button>
        <div style="background:#f8f9fc;padding:12px;border-radius:10px;margin-bottom:15px;">
            <p style="font-size:12px;color:#718096;">Soal ${progress} • ${directionLabel}</p>
            <p style="font-size:12px;color:#718096;">Skor: ${quizScore}</p>
        </div>
        <div style="background:#f1f5ff;padding:22px;border-radius:16px;margin-bottom:15px;">
            <p style="color:#718096;font-size:12px;">${q.isEnToId ? "Apa arti kata berikut?" : "Apa bahasa Inggris dari kata berikut?"}</p>
            <h2 style="margin-top:10px;font-size:24px;color:#2878e5;">${escapeHtml(q.question)}</h2>
            <button onclick="speakWord(decodeURIComponent('${speakEncoded}'))"
                style="margin-top:10px;padding:8px 14px;font-size:13px;">🔊 Dengarkan</button>
        </div>
        <div>${optionsHtml}</div>
        ${quizAnswered ? `<button onclick="nextQuestion()" style="width:100%;padding:14px;margin-top:10px;background:#2878e5;color:white;border:0;border-radius:12px;font-weight:600;">
            ${quizIndex + 1 < quizQuestions.length ? "Soal Berikutnya →" : "Lihat Hasil →"}</button>` : ""}
    `);
}

function answerQuiz(selectedIndex) {
    if (quizAnswered) return;
    const q = quizQuestions[quizIndex];
    const selected = q.options[selectedIndex];
    quizAnswered = true;
    const isCorrect = selected === q.correctAnswer;
    if (isCorrect) quizScore++;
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
        <div style="background:#f1f5ff;padding:25px;border-radius:16px;text-align:center;">
            <p style="font-size:14px;color:#718096;">Skor Kamu</p>
            <h1 style="font-size:52px;color:#2878e5;margin:10px 0;">${quizScore}/${total}</h1>
            <p style="font-size:18px;font-weight:600;">${percent}%</p>
            <p style="margin-top:14px;font-size:15px;">${message}</p>
        </div>
        <div style="display:grid;gap:10px;margin-top:20px;">
            <button onclick="startQuiz()" style="width:100%;padding:14px;background:#2878e5;color:white;border:0;border-radius:12px;font-weight:600;">🔁 Ulangi Kuis</button>
            <button onclick="showQuizMenu()" style="width:100%;padding:14px;">⚙️ Ubah Pengaturan</button>
            <button onclick="goHome()" style="width:100%;padding:14px;">🏠 Kembali ke Menu</button>
        </div>
    `);
}

// ==============================
// TYPING QUIZ (BARU)
// ==============================
function showTypingMenu() {
    let categoryOptions = `<option value="all">Semua kategori</option>`;
    Object.keys(categories).forEach(c => {
        categoryOptions += `<option value="${escapeAttr(c)}">${escapeHtml(c)}</option>`;
    });

    setPage("✍️ Typing Quiz", "Ketik jawaban yang benar.", `
        <div style="background:#f1f5ff;padding:18px;border-radius:14px;">
            <label style="display:block;margin-bottom:6px;font-weight:600;">Kategori</label>
            <select id="typing-category" style="width:100%;padding:12px;border:1px solid #ccd5e5;border-radius:10px;margin-bottom:14px;">${categoryOptions}</select>
            <label style="display:block;margin-bottom:6px;font-weight:600;">Arah</label>
            <select id="typing-direction" style="width:100%;padding:12px;border:1px solid #ccd5e5;border-radius:10px;margin-bottom:14px;">
                <option value="mixed">Campuran</option>
                <option value="en-id">Inggris → Indonesia</option>
                <option value="id-en">Indonesia → Inggris</option>
            </select>
            <label style="display:block;margin-bottom:6px;font-weight:600;">Jumlah soal</label>
            <select id="typing-count" style="width:100%;padding:12px;border:1px solid #ccd5e5;border-radius:10px;">
                <option value="5">5 soal</option><option value="10">10 soal</option>
            </select>
            <button onclick="startTyping()" style="width:100%;padding:14px;margin-top:16px;background:#2878e5;color:white;border:0;border-radius:12px;font-weight:600;">🚀 Mulai Typing</button>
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
        <div style="background:#f8f9fc;padding:12px;border-radius:10px;margin-bottom:15px;">
            <p style="font-size:12px;color:#718096;">Soal ${progress}</p>
            <p style="font-size:12px;color:#718096;">Skor: ${typingScore}</p>
        </div>
        <div style="background:#f1f5ff;padding:22px;border-radius:16px;margin-bottom:15px;">
            <p style="color:#718096;font-size:12px;">${q.isEnToId ? "Ketik arti kata berikut:" : "Ketik bahasa Inggris dari kata berikut:"}</p>
            <h2 style="margin-top:10px;font-size:26px;color:#2878e5;">${escapeHtml(q.question)}</h2>
        </div>
        <input id="typing-input" class="typing-input"
            type="text" placeholder="Ketik jawaban di sini..."
            autocomplete="off" autocapitalize="off" spellcheck="false"
            ${typingAnswered ? "disabled" : ""}
            onkeydown="if(event.key==='Enter'){submitTyping();}">
        ${typingAnswered ? `
            <div style="margin-top:15px;padding:16px;border-radius:12px;background:${typingScore > 0 ? '#f0fdf4' : '#fef2f2'};">
                <p style="font-size:13px;color:#718096;">Jawaban benar:</p>
                <p style="font-size:18px;font-weight:700;color:#202b45;margin-top:4px;">${escapeHtml(q.correctAnswer)}</p>
            </div>
            <button onclick="nextTyping()" style="width:100%;padding:14px;margin-top:14px;background:#2878e5;color:white;border:0;border-radius:12px;font-weight:600;">
                ${typingIndex + 1 < typingQuestions.length ? "Soal Berikutnya →" : "Lihat Hasil →"}
            </button>
        ` : `
            <button onclick="submitTyping()" style="width:100%;padding:14px;margin-top:15px;background:#2878e5;color:white;border:0;border-radius:12px;font-weight:600;">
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
    if (isCorrect) typingScore++;

    input.classList.add(isCorrect ? "correct" : "wrong");
    input.disabled = true;

    updateSRS(q.correctWord, isCorrect);
    incrementDailyCount();

    // Render ulang untuk tampilkan jawaban benar + tombol next
    renderTyping();
}

function nextTyping() {
    typingAnswered = false;
    typingIndex++;
    renderTyping();
}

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
        <div style="background:#f1f5ff;padding:25px;border-radius:16px;text-align:center;">
            <p style="font-size:14px;color:#718096;">Skor Kamu</p>
            <h1 style="font-size:52px;color:#2878e5;margin:10px 0;">${typingScore}/${total}</h1>
            <p style="font-size:18px;font-weight:600;">${percent}%</p>
            <p style="margin-top:14px;font-size:15px;">${message}</p>
        </div>
        <div style="display:grid;gap:10px;margin-top:20px;">
            <button onclick="startTyping()" style="width:100%;padding:14px;background:#2878e5;color:white;border:0;border-radius:12px;font-weight:600;">🔁 Ulangi</button>
            <button onclick="showTypingMenu()" style="width:100%;padding:14px;">⚙️ Ubah Pengaturan</button>
            <button onclick="goHome()" style="width:100%;padding:14px;">🏠 Kembali ke Menu</button>
        </div>
    `);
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
        <div style="background:#f1f5ff;padding:18px;border-radius:14px;">
            <label style="display:block;margin-bottom:6px;font-weight:600;">Kategori</label>
            <select id="fc-category" style="width:100%;padding:12px;border:1px solid #ccd5e5;border-radius:10px;margin-bottom:14px;">${categoryOptions}</select>
            <button onclick="startFlashcard()" style="width:100%;padding:14px;background:#2878e5;color:white;border:0;border-radius:12px;font-weight:600;">🚀 Mulai Flashcard</button>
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
            <div style="background:#f1f5ff;padding:25px;border-radius:16px;text-align:center;">
                <h1 style="font-size:48px;margin-bottom:10px;">🎉</h1>
                <p style="font-size:16px;">Kamu sudah review ${flashcardPool.length} kartu!</p>
            </div>
            <div style="display:grid;gap:10px;margin-top:20px;">
                <button onclick="startFlashcard()" style="width:100%;padding:14px;background:#2878e5;color:white;border:0;border-radius:12px;font-weight:600;">🔁 Ulangi</button>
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
        <p style="color:#718096;margin-bottom:10px;font-size:13px;">Kartu ${progress}</p>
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
            <button onclick="revealFlashcard()" style="width:100%;padding:14px;margin-top:15px;background:#2878e5;color:white;border:0;border-radius:12px;font-weight:600;">👁 Lihat Arti</button>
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
        <div style="background:#f1f5ff;padding:18px;border-radius:14px;">
            <label style="display:block;margin-bottom:6px;font-weight:600;">Kategori</label>
            <select id="lst-category" style="width:100%;padding:12px;border:1px solid #ccd5e5;border-radius:10px;margin-bottom:14px;">${categoryOptions}</select>
            <label style="display:block;margin-bottom:6px;font-weight:600;">Jumlah soal</label>
            <select id="lst-count" style="width:100%;padding:12px;border:1px solid #ccd5e5;border-radius:10px;">
                <option value="5">5 soal</option><option value="10">10 soal</option>
            </select>
            <button onclick="startListening()" style="width:100%;padding:14px;margin-top:16px;background:#2878e5;color:white;border:0;border-radius:12px;font-weight:600;">🚀 Mulai Listening</button>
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
        let bg = "#f1f5ff";
        if (isCorrect) bg = "#c8f0d8";
        if (isWrong) bg = "#fde0e0";
        return `<button onclick="answerListening(${idx})" ${listeningAnswered ? "disabled" : ""}
            style="width:100%;padding:14px;margin-bottom:10px;background:${bg};border:0;border-radius:10px;text-align:left;color:#202b45;font-size:14px;">
            ${escapeHtml(opt)}</button>`;
    }).join("");

    const speakEncoded = encodeURIComponent(q.word);

    setPage("🎧 Listening", "Dengar, lalu jawab.", `
        <button onclick="showListeningMenu()" style="margin-bottom:15px;">← Kembali ke pengaturan</button>
        <div style="background:#f8f9fc;padding:12px;border-radius:10px;margin-bottom:15px;">
            <p style="font-size:12px;color:#718096;">Soal ${progress}</p>
            <p style="font-size:12px;color:#718096;">Skor: ${listeningScore}</p>
        </div>
        <div style="background:#f1f5ff;padding:22px;border-radius:16px;margin-bottom:15px;text-align:center;">
            <p style="color:#718096;font-size:12px;margin-bottom:14px;">Dengarkan kata berikut, lalu pilih artinya:</p>
            <button onclick="speakWord(decodeURIComponent('${speakEncoded}'))"
                style="padding:16px 28px;background:#2878e5;color:white;border:0;border-radius:12px;font-size:16px;font-weight:600;">
                🔊 Putar Audio</button>
        </div>
        <div>${optionsHtml}</div>
        ${listeningAnswered ? `<button onclick="nextListening()" style="width:100%;padding:14px;margin-top:10px;background:#2878e5;color:white;border:0;border-radius:12px;font-weight:600;">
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
    if (isCorrect) listeningScore++;
    updateSRS(q.word, isCorrect);
    renderListening();
}

function nextListening() { listeningAnswered = false; listeningIndex++; renderListening(); }

function showListeningResult() {
    const total = listeningQuestions.length;
    const percent = total ? Math.round(listeningScore / total * 100) : 0;
    setPage("🎧 Hasil Listening", "Berikut hasil latihan mendengarkan kamu.", `
        <div style="background:#f1f5ff;padding:25px;border-radius:16px;text-align:center;">
            <p style="font-size:14px;color:#718096;">Skor Kamu</p>
            <h1 style="font-size:52px;color:#2878e5;margin:10px 0;">${listeningScore}/${total}</h1>
            <p style="font-size:18px;font-weight:600;">${percent}%</p>
        </div>
        <div style="display:grid;gap:10px;margin-top:20px;">
            <button onclick="startListening()" style="width:100%;padding:14px;background:#2878e5;color:white;border:0;border-radius:12px;font-weight:600;">🔁 Ulangi</button>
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
            <div style="background:#f1f5ff;padding:25px;border-radius:16px;text-align:center;">
                <h1 style="font-size:48px;margin-bottom:10px;">📭</h1>
                <p>Belum ada kata yang perlu diulang.</p>
                <p style="font-size:13px;color:#718096;margin-top:10px;">Main quiz atau flashcard dulu — kata yang salah akan masuk antrian review.</p>
            </div>
            <button onclick="goHome()" style="width:100%;padding:13px;margin-top:15px;">← Kembali ke Menu</button>
        `);
        return;
    }

    if (!dueWords.length) {
        setPage("🔁 Review", "Kata yang perlu diulang hari ini.", `
            <div style="background:#f1f5ff;padding:25px;border-radius:16px;text-align:center;">
                <h1 style="font-size:48px;margin-bottom:10px;">✅</h1>
                <p>Tidak ada review yang perlu diulang.</p>
                <p style="font-size:13px;color:#718096;margin-top:10px;">Total kata di sistem SRS: ${totalTracked}</p>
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
        <button onclick="startReviewQuiz()" style="width:100%;padding:14px;background:#2878e5;color:white;border:0;border-radius:12px;font-weight:600;">🚀 Mulai Review (${dueWords.length} kata)</button>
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
// START
// ==============================
updateStreakOnOpen();
updateProgress();
