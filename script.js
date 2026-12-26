
const vocabulary = [
    {word:"economy", meaning:"perekonomian", pronunciation:"i-ko-no-mi", example:"The economy is growing.", translation:"Perekonomian sedang berkembang."},
    {word:"money", meaning:"uang", pronunciation:"ma-ni", example:"Money is used to buy goods.", translation:"Uang digunakan untuk membeli barang."},
    {word:"goods", meaning:"barang", pronunciation:"gudz", example:"People buy goods every day.", translation:"Orang membeli barang setiap hari."},
    {word:"services", meaning:"jasa atau layanan", pronunciation:"ser-vi-siz", example:"Doctors provide services.", translation:"Dokter menyediakan layanan."},
    {word:"market", meaning:"pasar", pronunciation:"mar-ket", example:"The market sells many products.", translation:"Pasar menjual banyak produk."},
    {word:"price", meaning:"harga", pronunciation:"prais", example:"The price is high.", translation:"Harganya mahal."},
    {word:"cost", meaning:"biaya", pronunciation:"kost", example:"The cost of food is rising.", translation:"Biaya makanan sedang meningkat."},
    {word:"value", meaning:"nilai", pronunciation:"val-yu", example:"This product has great value.", translation:"Produk ini memiliki nilai yang tinggi."},
    {word:"income", meaning:"pendapatan", pronunciation:"in-kam", example:"Her income is increasing.", translation:"Pendapatannya sedang meningkat."},
    {word:"wealth", meaning:"kekayaan", pronunciation:"welth", example:"Wealth can grow over time.", translation:"Kekayaan dapat bertambah seiring waktu."},
    {word:"business", meaning:"bisnis atau usaha", pronunciation:"biz-nes", example:"He owns a small business.", translation:"Dia memiliki usaha kecil."},
    {word:"profit", meaning:"keuntungan", pronunciation:"pro-fit", example:"The company made a profit.", translation:"Perusahaan memperoleh keuntungan."},
    {word:"loss", meaning:"kerugian", pronunciation:"los", example:"The business had a loss.", translation:"Bisnis tersebut mengalami kerugian."},
    {word:"demand", meaning:"permintaan", pronunciation:"di-mand", example:"Demand for rice is high.", translation:"Permintaan beras tinggi."},
    {word:"supply", meaning:"penawaran atau pasokan", pronunciation:"se-plai", example:"The supply of food is limited.", translation:"Pasokan makanan terbatas."},
    {word:"consumer", meaning:"konsumen", pronunciation:"ken-su-mer", example:"A consumer buys products.", translation:"Konsumen membeli produk."},
    {word:"producer", meaning:"produsen", pronunciation:"pro-du-ser", example:"A producer makes goods.", translation:"Produsen membuat barang."},
    {word:"resources", meaning:"sumber daya", pronunciation:"ri-sor-siz", example:"Resources are limited.", translation:"Sumber daya terbatas."},
    {word:"choice", meaning:"pilihan", pronunciation:"chois", example:"People must make a choice.", translation:"Orang harus membuat pilihan."},
    {word:"scarcity", meaning:"kelangkaan", pronunciation:"sker-si-ti", example:"Scarcity affects the economy.", translation:"Kelangkaan memengaruhi perekonomian."}
];

const pages = {
    listening: {
        title: "🎧 Listening",
        description: "Latihan mendengarkan akan segera dikembangkan.",
        content: "Materi listening akan ditambahkan setelah Vocabulary."
    },
    quiz: {
        title: "🧩 Word Quiz",
        description: "Uji kemampuan kosakatamu.",
        content: "Word Quiz akan dikembangkan setelah Vocabulary."
    },
    grammar: {
        title: "📝 Grammar",
        description: "Belajar tata bahasa dari dasar.",
        content: "Materi Grammar akan segera ditambahkan."
    },
    reading: {
        title: "📖 Reading",
        description: "Latihan membaca bahasa Inggris.",
        content: "Materi Reading akan segera ditambahkan."
    }
};

let currentWord = 0;

let learnedWords = JSON.parse(
    localStorage.getItem("englishMasterLearnedWords") || "[]"
);

function openPage(pageName) {
    document.querySelector(".welcome").hidden = true;
    document.querySelector(".daily-progress").hidden = true;
    document.querySelector(".learning-menu").hidden = true;

    const section = document.getElementById("learning-page");
    section.hidden = false;

    if (pageName === "vocabulary") {
        currentWord = 0;
        showVocabulary();
    } else if (pageName === "progress") {
        document.getElementById("page-title").textContent = "📊 Progress";
        document.getElementById("page-description").textContent =
            "Perkembangan kosakatamu.";
        document.getElementById("page-content").textContent =
            learnedWords.length + " kata sudah dipelajari dari " +
            vocabulary.length + " kata percobaan.";
    } else {
        const page = pages[pageName];
        if (!page) return;

        document.getElementById("page-title").textContent = page.title;
        document.getElementById("page-description").textContent = page.description;
        document.getElementById("page-content").textContent = page.content;
    }

    window.scrollTo(0, 0);
}

function showVocabulary() {
    const item = vocabulary[currentWord];
    const learned = learnedWords.includes(item.word);

    document.getElementById("page-title").textContent = "📚 Vocabulary";
    document.getElementById("page-description").textContent =
        "Kata " + (currentWord + 1) + " dari " + vocabulary.length;

    document.getElementById("page-content").innerHTML = `
        <div style="background:#f1f5ff;padding:22px;border-radius:16px;margin-top:15px;">
            <p style="color:#718096;">KOSAKATA INGGRIS</p>
            <h1 style="font-size:34px;color:#2878e5;margin:12px 0;">
                ${item.word}
            </h1>
            <h2>${item.meaning}</h2>

            <p style="margin-top:12px;">
                Cara baca: ${item.pronunciation}
            </p>

            <button type="button" onclick="playWord()"
                style="margin-top:15px;padding:12px;background:#2878e5;color:white;border:0;border-radius:10px;">
                🔊 Dengarkan
            </button>
        </div>

        <div style="margin-top:20px;padding:15px;background:white;border-radius:14px;">
            <h3>Contoh kalimat</h3>
            <p style="margin-top:10px;">${item.example}</p>
            <p style="margin-top:8px;color:#718096;">${item.translation}</p>
        </div>

        <button type="button" onclick="toggleLearned()"
            style="width:100%;padding:14px;margin-top:18px;border:0;border-radius:12px;background:${learned ? '#16a36a' : '#2878e5'};color:white;">
            ${learned ? "✓ Sudah dipelajari" : "Tandai sudah dipelajari"}
        </button>

        <div style="display:flex;gap:10px;margin-top:15px;">
            <button type="button" onclick="previousWord()"
                style="flex:1;padding:12px;border:0;border-radius:10px;">
                ← Sebelumnya
            </button>
            <button type="button" onclick="nextWord()"
                style="flex:1;padding:12px;border:0;border-radius:10px;background:#2878e5;color:white;">
                Berikutnya →
            </button>
        </div>
    `;

    updateProgress(learnedWords.length);
}

function playWord() {
    if (!("speechSynthesis" in window)) {
        alert("Fitur audio tidak didukung browser ini.");
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(
        vocabulary[currentWord].word
    );

    speech.lang = "en-US";
    speech.rate = 0.8;

    window.speechSynthesis.speak(speech);
}

function nextWord() {
    if (currentWord < vocabulary.length - 1) {
        currentWord++;
        showVocabulary();
    } else {
        alert("Kamu sudah sampai di akhir daftar percobaan!");
    }
}

function previousWord() {
    if (currentWord > 0) {
        currentWord--;
        showVocabulary();
    }
}

function toggleLearned() {
    const word = vocabulary[currentWord].word;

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
}

function updateProgress(totalLearned) {
    const totalWords = 1000;
    const percentage = Math.min(100, (totalLearned / totalWords) * 100);

    document.getElementById("progress-fill").style.width =
        percentage + "%";

    document.getElementById("progress-text").textContent =
        totalLearned + " kata dipelajari";
}

function goHome() {
    document.querySelector(".welcome").hidden = false;
    document.querySelector(".daily-progress").hidden = false;
    document.querySelector(".learning-menu").hidden = false;

    document.getElementById("learning-page").hidden = true;

    window.scrollTo(0, 0);
}

updateProgress(learnedWords.length);

console.log("English Master aktif!");
