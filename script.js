
const vocabulary = [
    // BASIC ENGLISH
    ["hello","halo","he-lo","Hello, my name is John.","Halo, nama saya John.","Basic English"],
    ["goodbye","selamat tinggal","gud-bai","Goodbye, see you tomorrow.","Selamat tinggal, sampai besok.","Basic English"],
    ["please","tolong atau silakan","pliz","Please help me.","Tolong bantu saya.","Basic English"],
    ["thank","berterima kasih","thengk","Thank you for your help.","Terima kasih atas bantuanmu.","Basic English"],
    ["sorry","maaf","so-ri","I am sorry.","Saya minta maaf.","Basic English"],

    // DAILY LIFE
    ["wake","bangun","weik","I wake up early.","Saya bangun lebih awal.","Daily Life"],
    ["sleep","tidur","slip","I sleep at night.","Saya tidur pada malam hari.","Daily Life"],
    ["eat","makan","it","I eat breakfast.","Saya makan sarapan.","Daily Life"],
    ["drink","minum","dringk","I drink water.","Saya minum air.","Daily Life"],
    ["work","bekerja","werk","I work every day.","Saya bekerja setiap hari.","Daily Life"],

    // PEOPLE & FAMILY
    ["person","orang","per-sen","She is a kind person.","Dia orang yang baik.","People & Family"],
    ["family","keluarga","fe-mi-li","My family is happy.","Keluarga saya bahagia.","People & Family"],
    ["father","ayah","fa-dher","My father is working.","Ayah saya sedang bekerja.","People & Family"],
    ["mother","ibu","ma-dher","My mother is cooking.","Ibu saya sedang memasak.","People & Family"],
    ["friend","teman","frend","He is my friend.","Dia teman saya.","People & Family"],

    // FOOD & HEALTH
    ["food","makanan","fud","This food is delicious.","Makanan ini lezat.","Food & Health"],
    ["water","air","wo-ter","Water is important.","Air itu penting.","Food & Health"],
    ["rice","beras atau nasi","rais","I eat rice every day.","Saya makan nasi setiap hari.","Food & Health"],
    ["fruit","buah","frut","Fruit is healthy.","Buah itu menyehatkan.","Food & Health"],
    ["healthy","sehat","hel-thi","Healthy food is important.","Makanan sehat itu penting.","Food & Health"],

    // EDUCATION
    ["book","buku","buk","I read a book.","Saya membaca buku.","Education"],
    ["learn","belajar","lern","I learn English.","Saya belajar bahasa Inggris.","Education"],
    ["study","belajar atau mempelajari","sta-di","I study every day.","Saya belajar setiap hari.","Education"],
    ["teacher","guru","ti-cher","The teacher is kind.","Guru itu baik.","Education"],
    ["student","murid atau siswa","stu-dent","The student reads a book.","Murid itu membaca buku.","Education"],

    // ECONOMICS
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
    ["business","bisnis atau usaha","biz-nes","He owns a small business.","Dia memiliki usaha kecil.","Economics"],
    ["profit","keuntungan","pro-fit","The company made a profit.","Perusahaan memperoleh keuntungan.","Economics"],
    ["loss","kerugian","los","The business had a loss.","Bisnis tersebut mengalami kerugian.","Economics"],
    ["demand","permintaan","di-mand","Demand for rice is high.","Permintaan beras tinggi.","Economics"],
    ["supply","penawaran atau pasokan","se-plai","The supply of food is limited.","Pasokan makanan terbatas.","Economics"],
    ["consumer","konsumen","ken-su-mer","A consumer buys products.","Konsumen membeli produk.","Economics"],
    ["producer","produsen","pro-du-ser","A producer makes goods.","Produsen membuat barang.","Economics"],
    ["resources","sumber daya","ri-sor-siz","Resources are limited.","Sumber daya terbatas.","Economics"],
    ["choice","pilihan","chois","People must make a choice.","Orang harus membuat pilihan.","Economics"],
    ["scarcity","kelangkaan","sker-si-ti","Scarcity affects the economy.","Kelangkaan memengaruhi perekonomian.","Economics"],

    // BUSINESS
    ["company","perusahaan","kam-pe-ni","The company is growing.","Perusahaan itu berkembang.","Business"],
    ["customer","pelanggan","kas-te-mer","The customer buys a product.","Pelanggan membeli produk.","Business"],
    ["product","produk","pro-dakt","This product is useful.","Produk ini berguna.","Business"],
    ["sales","penjualan","seils","Sales are increasing.","Penjualan sedang meningkat.","Business"],
    ["manager","manajer","me-ne-jer","The manager leads the team.","Manajer memimpin tim.","Business"],

    // FINANCE & INVESTING
    ["invest","berinvestasi","in-vest","I invest for the future.","Saya berinvestasi untuk masa depan.","Finance & Investing"],
    ["stock","saham","stok","He buys company stock.","Dia membeli saham perusahaan.","Finance & Investing"],
    ["dividend","dividen","di-vi-den","The company pays a dividend.","Perusahaan membayar dividen.","Finance & Investing"],
    ["risk","risiko","risk","Every investment has risk.","Setiap investasi memiliki risiko.","Finance & Investing"],
    ["return","imbal hasil","ri-tern","The investment has a good return.","Investasi itu memiliki imbal hasil yang baik.","Finance & Investing"]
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

let currentCategory = "";
let currentWord = 0;

let learnedWords = [];

try {
    learnedWords = JSON.parse(
        localStorage.getItem("englishMasterLearnedWords") || "[]"
    );
} catch (error) {
    learnedWords = [];
}

if (!Array.isArray(learnedWords)) learnedWords = [];

// ==============================
// DATA KOSAKATA
// ==============================

function getWords() {
    return vocabulary
        .filter(item => item[5] === currentCategory)
        .map(item => ({
            word:item[0],
            meaning:item[1],
            pronunciation:item[2],
            example:item[3],
            translation:item[4],
            category:item[5]
        }));
}

function setPage(title, description, content) {
    document.getElementById("page-title").textContent = title;
    document.getElementById("page-description").textContent = description;
    document.getElementById("page-content").innerHTML = content;
}

// ==============================
// NAVIGASI
// ==============================

function openPage(pageName) {
    document.querySelector(".welcome").hidden = true;
    document.querySelector(".daily-progress").hidden = true;
    document.querySelector(".learning-menu").hidden = true;

    document.getElementById("learning-page").hidden = false;

    if (pageName === "vocabulary") {
        showCategories();
    } else if (pageName === "progress") {
        showProgress();
    } else if (pageName === "quiz") {
        showQuizMenu();
    } else {
        const pages = {
            listening:["🎧 Listening","Latihan mendengarkan."],
            grammar:["📝 Grammar","Belajar tata bahasa."],
            reading:["📖 Reading","Latihan membaca."]
        };

        if (!pages[pageName]) return;

        setPage(
            pages[pageName][0],
            pages[pageName][1],
            "<p>Fitur ini sedang dalam pengembangan.</p>"
        );
    }

    window.scrollTo(0,0);
}

// ==============================
// VOCABULARY
// ==============================

function showCategories() {
    let html = `<div style="display:grid;gap:12px;margin-top:15px;">`;

    Object.keys(categories).forEach(category => {
        const words = vocabulary.filter(item => item[5] === category);
        const learned = words.filter(item => learnedWords.includes(item[0])).length;
        const percent = words.length
            ? Math.round(learned / words.length * 100)
            : 0;

        html += `
            <button onclick="selectCategory('${category}')"
                style="padding:17px;text-align:left;background:#f1f5ff;border:0;border-radius:14px;color:#202b45;">
                <strong>${category}</strong>
                <p style="margin-top:6px;font-size:12px;">${categories[category]}</p>
                <p style="margin-top:8px;font-size:12px;">${learned}/${words.length} kata dipelajari (${percent}%)</p>
                <div style="height:7px;background:#dce5f5;border-radius:10px;margin-top:8px;">
                    <div style="height:7px;width:${percent}%;background:#3978f6;border-radius:10px;"></div>
                </div>
            </button>`;
    });

    html += "</div>";

    setPage(
        "📚 Vocabulary",
        "Pilih kategori kosakata yang ingin dipelajari.",
        html
    );
}

function selectCategory(category) {
    currentCategory = category;
    currentWord = 0;
    showVocabulary();
}

function showVocabulary() {
    const words = getWords();

    if (!words.length) {
        showCategories();
        return;
    }

    if (currentWord >= words.length) currentWord = 0;

    const item = words[currentWord];
    const learned = learnedWords.includes(item.word);

    const html = `
        <button onclick="showCategories()" style="margin-bottom:15px;">
            ← Kembali ke kategori
        </button>

        <div style="margin:15px 0;">
            <input id="word-search"
                type="search"
                placeholder="Cari kata Inggris atau artinya..."
                oninput="renderWordList()"
                style="width:100%;padding:13px;border:1px solid #ccd5e5;border-radius:10px;font-size:15px;">
        </div>

        <select id="word-filter"
            onchange="renderWordList()"
            style="width:100%;padding:12px;border:1px solid #ccd5e5;border-radius:10px;margin-bottom:15px;">
            <option value="all">Semua kosakata</option>
            <option value="learned">Sudah dipelajari</option>
            <option value="unlearned">Belum dipelajari</option>
        </select>

        <p style="color:#718096;margin-bottom:10px;">
            ${currentCategory} | Kata ${currentWord + 1} dari ${words.length}
        </p>

        <div style="background:#f1f5ff;padding:22px;border-radius:16px;">
            <p style="color:#718096;">KOSAKATA INGGRIS</p>
            <h1 style="font-size:34px;color:#2878e5;margin:12px 0;">${item.word}</h1>
            <h2>${item.meaning}</h2>
            <p style="margin-top:12px;">Cara baca: ${item.pronunciation}</p>
            <button onclick="playWord()" style="margin-top:15px;">🔊 Dengarkan</button>
        </div>

        <div style="margin-top:20px;padding:15px;background:#f8f9fc;border-radius:14px;">
            <h3>Contoh kalimat</h3>
            <p style="margin-top:10px;">${item.example}</p>
            <p style="margin-top:8px;color:#718096;">${item.translation}</p>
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
            <p style="font-size:12px;color:#718096;margin:6px 0 12px;">
                Tekan kata untuk membukanya.
            </p>
            <div id="word-list"></div>
        </div>
    `;

    setPage(
        "📚 " + currentCategory,
        "Belajar dan cari kosakata.",
        html
    );

    renderWordList();
}

function renderWordList() {
    const list = document.getElementById("word-list");
    if (!list) return;

    const searchInput = document.getElementById("word-search");
    const filterInput = document.getElementById("word-filter");

    const query = searchInput.value.trim().toLowerCase();
    const filter = filterInput.value;

    const results = getWords().filter(item => {
        const matchesSearch =
            item.word.toLowerCase().includes(query) ||
            item.meaning.toLowerCase().includes(query);

        const isLearned = learnedWords.includes(item.word);

        const matchesFilter =
            filter === "all" ||
            (filter === "learned" && isLearned) ||
            (filter === "unlearned" && !isLearned);

        return matchesSearch && matchesFilter;
    });

    let html = `
        <p style="font-size:12px;color:#718096;margin-bottom:10px;">
            ${results.length} kosakata ditemukan
        </p>
    `;

    if (!results.length) {
        html += `
            <p style="padding:15px;background:#f1f5ff;border-radius:10px;">
                Kosakata tidak ditemukan.
            </p>`;
    } else {
        html += results.map(item => `
            <button onclick="openWordByName('${item.word}')"
                style="width:100%;display:flex;justify-content:space-between;align-items:center;text-align:left;padding:13px;margin-bottom:8px;border:0;border-radius:10px;background:#f1f5ff;color:#202b45;">
                <span>
                    <strong>${item.word}</strong>
                    <br>
                    <small>${item.meaning}</small>
                </span>
                <span>${learnedWords.includes(item.word) ? "✓" : "○"}</span>
            </button>
        `).join("");
    }

    list.innerHTML = html;
}

function openWordByName(word) {
    const words = getWords();
    const index = words.findIndex(item => item.word === word);

    if (index !== -1) {
        currentWord = index;
        showVocabulary();
    }
}

function playWord() {
    if (!("speechSynthesis" in window)) {
        alert("Audio tidak didukung browser ini.");
        return;
    }

    const words = getWords();
    const speech = new SpeechSynthesisUtterance(words[currentWord].word);

    speech.lang = "en-US";
    speech.rate = 0.8;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
}

function nextWord() {
    const words = getWords();

    if (currentWord < words.length - 1) {
        currentWord++;
        showVocabulary();
    } else {
        alert("Kamu sudah sampai di akhir kategori!");
    }
}

function previousWord() {
    if (currentWord > 0) {
        currentWord--;
        showVocabulary();
    }
}

function toggleLearned() {
    const word = getWords()[currentWord].word;

    if (learnedWords.includes(word)) {
        learnedWords = learnedWords.filter(item => item !== word);
    } else {
        learnedWords.push(word);
    }

    localStorage.setItem(
        "englishMasterLearnedWords",
        JSON.stringify(learnedWords)
    );

    showVocabulary();
    updateProgress();
}

// ==============================
// WORD QUIZ
// ==============================

let quizQuestions = [];
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;
let quizCorrectCount = 0;
let quizDirection = "mixed";
let quizPool = [];

function showQuizMenu() {
    let categoryOptions = `
        <option value="all">Semua kategori</option>
    `;

    Object.keys(categories).forEach(category => {
        categoryOptions += `
            <option value="${category}">${category}</option>
        `;
    });

    const html = `
        <div style="background:#f1f5ff;padding:20px;border-radius:15px;">
            <h3 style="margin-bottom:10px;">🧩 Siap menguji kemampuanmu?</h3>
            <p style="color:#64748b;font-size:14px;">
                Jawab pertanyaan berdasarkan kosakata yang sudah tersedia.
            </p>
        </div>

        <div style="margin-top:20px;">
            <label><strong>Pilih kategori</strong></label>
            <select id="quiz-category"
                style="width:100%;padding:13px;margin-top:8px;border:1px solid #ccd5e5;border-radius:10px;">
                ${categoryOptions}
            </select>
        </div>

        <div style="margin-top:18px;">
            <label><strong>Tingkat kesulitan</strong></label>
            <select id="quiz-level"
                style="width:100%;padding:13px;margin-top:8px;border:1px solid #ccd5e5;border-radius:10px;">
                <option value="5">Mudah - 5 soal</option>
                <option value="10" selected>Normal - 10 soal</option>
                <option value="15">Sulit - 15 soal</option>
            </select>
        </div>

        <div style="margin-top:18px;">
            <label><strong>Jenis pertanyaan</strong></label>
            <select id="quiz-direction"
                style="width:100%;padding:13px;margin-top:8px;border:1px solid #ccd5e5;border-radius:10px;">
                <option value="mixed">Campuran</option>
                <option value="english">Inggris ke Indonesia</option>
                <option value="indonesia">Indonesia ke Inggris</option>
            </select>
        </div>

        <button onclick="startQuiz()"
            style="width:100%;padding:15px;margin-top:25px;background:#2878e5;color:white;border:0;border-radius:12px;font-weight:bold;">
            Mulai Kuis →
        </button>

        <button onclick="goHome()"
            style="width:100%;padding:12px;margin-top:10px;">
            ← Kembali ke Menu
        </button>

        <p style="font-size:12px;color:#718096;margin-top:15px;">
            Catatan: jumlah soal akan disesuaikan jika kategori memiliki kosakata lebih sedikit.
        </p>
    `;

    setPage(
        "🧩 Word Quiz",
        "Pilih pengaturan kuis sebelum mulai.",
        html
    );
}

function shuffleArray(array) {
    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}

function startQuiz() {
    const category = document.getElementById("quiz-category").value;
    const level = Number(document.getElementById("quiz-level").value);
    quizDirection = document.getElementById("quiz-direction").value;

    quizPool = category === "all"
        ? vocabulary.map(item => ({
            word:item[0],
            meaning:item[1]
        }))
        : vocabulary
            .filter(item => item[5] === category)
            .map(item => ({
                word:item[0],
                meaning:item[1]
            }));

    if (quizPool.length < 4) {
        alert("Kategori ini belum memiliki cukup kosakata untuk kuis.");
        return;
    }

    const selectedWords = shuffleArray(quizPool)
        .slice(0, Math.min(level, quizPool.length));

    quizQuestions = selectedWords.map(item => {
        let direction = quizDirection;

        if (direction === "mixed") {
            direction = Math.random() < 0.5
                ? "english"
                : "indonesia";
        }

        const correctAnswer = direction === "english"
            ? item.meaning
            : i
