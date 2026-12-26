
const vocabulary = [
    // ECONOMICS
    {word:"economy",meaning:"perekonomian",pronunciation:"i-ko-no-mi",example:"The economy is growing.",translation:"Perekonomian sedang berkembang.",category:"Economics"},
    {word:"money",meaning:"uang",pronunciation:"ma-ni",example:"Money is used to buy goods.",translation:"Uang digunakan untuk membeli barang.",category:"Economics"},
    {word:"goods",meaning:"barang",pronunciation:"gudz",example:"People buy goods every day.",translation:"Orang membeli barang setiap hari.",category:"Economics"},
    {word:"services",meaning:"jasa atau layanan",pronunciation:"ser-vi-siz",example:"Doctors provide services.",translation:"Dokter menyediakan layanan.",category:"Economics"},
    {word:"market",meaning:"pasar",pronunciation:"mar-ket",example:"The market sells many products.",translation:"Pasar menjual banyak produk.",category:"Economics"},
    {word:"price",meaning:"harga",pronunciation:"prais",example:"The price is high.",translation:"Harganya mahal.",category:"Economics"},
    {word:"cost",meaning:"biaya",pronunciation:"kost",example:"The cost of food is rising.",translation:"Biaya makanan sedang meningkat.",category:"Economics"},
    {word:"value",meaning:"nilai",pronunciation:"val-yu",example:"This product has great value.",translation:"Produk ini memiliki nilai yang tinggi.",category:"Economics"},
    {word:"income",meaning:"pendapatan",pronunciation:"in-kam",example:"Her income is increasing.",translation:"Pendapatannya sedang meningkat.",category:"Economics"},
    {word:"wealth",meaning:"kekayaan",pronunciation:"welth",example:"Wealth can grow over time.",translation:"Kekayaan dapat bertambah seiring waktu.",category:"Economics"},
    {word:"business",meaning:"bisnis atau usaha",pronunciation:"biz-nes",example:"He owns a small business.",translation:"Dia memiliki usaha kecil.",category:"Economics"},
    {word:"profit",meaning:"keuntungan",pronunciation:"pro-fit",example:"The company made a profit.",translation:"Perusahaan memperoleh keuntungan.",category:"Economics"},
    {word:"loss",meaning:"kerugian",pronunciation:"los",example:"The business had a loss.",translation:"Bisnis tersebut mengalami kerugian.",category:"Economics"},
    {word:"demand",meaning:"permintaan",pronunciation:"di-mand",example:"Demand for rice is high.",translation:"Permintaan beras tinggi.",category:"Economics"},
    {word:"supply",meaning:"penawaran atau pasokan",pronunciation:"se-plai",example:"The supply of food is limited.",translation:"Pasokan makanan terbatas.",category:"Economics"},
    {word:"consumer",meaning:"konsumen",pronunciation:"ken-su-mer",example:"A consumer buys products.",translation:"Konsumen membeli produk.",category:"Economics"},
    {word:"producer",meaning:"produsen",pronunciation:"pro-du-ser",example:"A producer makes goods.",translation:"Produsen membuat barang.",category:"Economics"},
    {word:"resources",meaning:"sumber daya",pronunciation:"ri-sor-siz",example:"Resources are limited.",translation:"Sumber daya terbatas.",category:"Economics"},
    {word:"choice",meaning:"pilihan",pronunciation:"chois",example:"People must make a choice.",translation:"Orang harus membuat pilihan.",category:"Economics"},
    {word:"scarcity",meaning:"kelangkaan",pronunciation:"sker-si-ti",example:"Scarcity affects the economy.",translation:"Kelangkaan memengaruhi perekonomian.",category:"Economics"},

    // BASIC ENGLISH
    {word:"hello",meaning:"halo",pronunciation:"he-lo",example:"Hello, my name is John.",translation:"Halo, nama saya John.",category:"Basic English"},
    {word:"goodbye",meaning:"selamat tinggal",pronunciation:"gud-bai",example:"Goodbye, see you tomorrow.",translation:"Selamat tinggal, sampai besok.",category:"Basic English"},
    {word:"please",meaning:"tolong atau silakan",pronunciation:"pliz",example:"Please help me.",translation:"Tolong bantu saya.",category:"Basic English"},
    {word:"thank",meaning:"berterima kasih",pronunciation:"thengk",example:"Thank you for your help.",translation:"Terima kasih atas bantuanmu.",category:"Basic English"},
    {word:"sorry",meaning:"maaf",pronunciation:"so-ri",example:"I am sorry.",translation:"Saya minta maaf.",category:"Basic English"},

    // DAILY LIFE
    {word:"wake",meaning:"bangun",pronunciation:"weik",example:"I wake up early.",translation:"Saya bangun lebih awal.",category:"Daily Life"},
    {word:"sleep",meaning:"tidur",pronunciation:"slip",example:"I sleep at night.",translation:"Saya tidur pada malam hari.",category:"Daily Life"},
    {word:"eat",meaning:"makan",pronunciation:"it",example:"I eat breakfast.",translation:"Saya makan sarapan.",category:"Daily Life"},
    {word:"drink",meaning:"minum",pronunciation:"dringk",example:"I drink water.",translation:"Saya minum air.",category:"Daily Life"},
    {word:"work",meaning:"bekerja",pronunciation:"werk",example:"I work every day.",translation:"Saya bekerja setiap hari.",category:"Daily Life"},

    // PEOPLE & FAMILY
    {word:"person",meaning:"orang",pronunciation:"per-sen",example:"She is a kind person.",translation:"Dia orang yang baik.",category:"People & Family"},
    {word:"family",meaning:"keluarga",pronunciation:"fe-mi-li",example:"My family is happy.",translation:"Keluarga saya bahagia.",category:"People & Family"},
    {word:"father",meaning:"ayah",pronunciation:"fa-dher",example:"My father is working.",translation:"Ayah saya sedang bekerja.",category:"People & Family"},
    {word:"mother",meaning:"ibu",pronunciation:"ma-dher",example:"My mother is cooking.",translation:"Ibu saya sedang memasak.",category:"People & Family"},
    {word:"friend",meaning:"teman",pronunciation:"frend",example:"He is my friend.",translation:"Dia teman saya.",category:"People & Family"},

    // FOOD & HEALTH
    {word:"food",meaning:"makanan",pronunciation:"fud",example:"This food is delicious.",translation:"Makanan ini lezat.",category:"Food & Health"},
    {word:"water",meaning:"air",pronunciation:"wo-ter",example:"Water is important.",translation:"Air itu penting.",category:"Food & Health"},
    {word:"rice",meaning:"beras atau nasi",pronunciation:"rais",example:"I eat rice every day.",translation:"Saya makan nasi setiap hari.",category:"Food & Health"},
    {word:"fruit",meaning:"buah",pronunciation:"frut",example:"Fruit is healthy.",translation:"Buah itu menyehatkan.",category:"Food & Health"},
    {word:"healthy",meaning:"sehat",pronunciation:"hel-thi",example:"Healthy food is important.",translation:"Makanan sehat itu penting.",category:"Food & Health"},

    // EDUCATION
    {word:"book",meaning:"buku",pronunciation:"buk",example:"I read a book.",translation:"Saya membaca buku.",category:"Education"},
    {word:"learn",meaning:"belajar",pronunciation:"lern",example:"I learn English.",translation:"Saya belajar bahasa Inggris.",category:"Education"},
    {word:"study",meaning:"belajar atau mempelajari",pronunciation:"sta-di",example:"I study every day.",translation:"Saya belajar setiap hari.",category:"Education"},
    {word:"teacher",meaning:"guru",pronunciation:"ti-cher",example:"The teacher is kind.",translation:"Guru itu baik.",category:"Education"},
    {word:"student",meaning:"murid atau siswa",pronunciation:"stu-dent",example:"The student reads a book.",translation:"Murid itu membaca buku.",category:"Education"},

    // BUSINESS
    {word:"company",meaning:"perusahaan",pronunciation:"kam-pe-ni",example:"The company is growing.",translation:"Perusahaan itu berkembang.",category:"Business"},
    {word:"customer",meaning:"pelanggan",pronunciation:"kas-te-mer",example:"The customer buys a product.",translation:"Pelanggan membeli produk.",category:"Business"},
    {word:"product",meaning:"produk",pronunciation:"pro-dakt",example:"This product is useful.",translation:"Produk ini berguna.",category:"Business"},
    {word:"sales",meaning:"penjualan",pronunciation:"seils",example:"Sales are increasing.",translation:"Penjualan sedang meningkat.",category:"Business"},
    {word:"manager",meaning:"manajer",pronunciation:"me-ne-jer",example:"The manager leads the team.",translation:"Manajer memimpin tim.",category:"Business"},

    // FINANCE & INVESTING
    {word:"invest",meaning:"berinvestasi",pronunciation:"in-vest",example:"I invest for the future.",translation:"Saya berinvestasi untuk masa depan.",category:"Finance & Investing"},
    {word:"stock",meaning:"saham",pronunciation:"stok",example:"He buys company stock.",translation:"Dia membeli saham perusahaan.",category:"Finance & Investing"},
    {word:"dividend",meaning:"dividen",pronunciation:"di-vi-den",example:"The company pays a dividend.",translation:"Perusahaan membayar dividen.",category:"Finance & Investing"},
    {word:"risk",meaning:"risiko",pronunciation:"risk",example:"Every investment has risk.",translation:"Setiap investasi memiliki risiko.",category:"Finance & Investing"},
    {word:"return",meaning:"imbal hasil",pronunciation:"ri-tern",example:"The investment has a good return.",translation:"Investasi itu memiliki imbal hasil yang baik.",category:"Finance & Investing"}
];

const categoryInfo = {
    "Basic English": "Kosakata dasar untuk mulai belajar bahasa Inggris.",
    "Daily Life": "Kosakata untuk aktivitas sehari-hari.",
    "People & Family": "Kosakata tentang orang dan keluarga.",
    "Food & Health": "Kosakata tentang makanan dan kesehatan.",
    "Education": "Kosakata tentang pendidikan dan belajar.",
    "Economics": "Kosakata ekonomi dan perekonomian.",
    "Business": "Kosakata bisnis dan perusahaan.",
    "Finance & Investing": "Kosakata keuangan dan investasi."
};

let currentCategory = "";
let currentWord = 0;
let learnedWords = JSON.parse(localStorage.getItem("englishMasterLearnedWords") || "[]");

if (!Array.isArray(learnedWords)) learnedWords = [];

function openPage(pageName) {
    document.querySelector(".welcome").hidden = true;
    document.querySelector(".daily-progress").hidden = true;
    document.querySelector(".learning-menu").hidden = true;

    const section = document.getElementById("learning-page");
    section.hidden = false;

    if (pageName === "vocabulary") {
        showCategories();
    } else if (pageName === "progress") {
        showProgress();
    } else {
        const pages = {
            listening: ["🎧 Listening", "Latihan mendengarkan akan segera dikembangkan."],
            quiz: ["🧩 Word Quiz", "Word Quiz akan dikembangkan setelah Vocabulary."],
            grammar: ["📝 Grammar", "Materi Grammar akan segera ditambahkan."],
            reading: ["📖 Reading", "Materi Reading akan segera ditambahkan."]
        };

        if (!pages[pageName]) return;

        document.getElementById("page-title").textContent = pages[pageName][0];
        document.getElementById("page-description").textContent = pages[pageName][1];
        document.getElementById("page-content").textContent = "Fitur ini sedang dalam pengembangan.";
    }

    window.scrollTo(0, 0);
}

function setPage(title, description, content) {
    document.getElementById("page-title").textContent = title;
    document.getElementById("page-description").textContent = description;
    document.getElementById("page-content").innerHTML = content;
}

function showCategories() {
    const categories = Object.keys(categoryInfo);

    let html = `<div style="display:grid;gap:12px;margin-top:15px;">`;

    categories.forEach(category => {
        const words = vocabulary.filter(item => item.category === category);
        const learned = words.filter(item => learnedWords.includes(item.word)).length;
        const percent = words.length ? Math.round(learned / words.length * 100) : 0;

        html += `
            <button onclick="selectCategory('${category}')"
                style="padding:17px;text-align:left;background:#f1f5ff;border:0;border-radius:14px;color:#202b45;">
                <strong style="font-size:16px;">${category}</strong>
                <p style="margin-top:6px;font-size:12px;">${categoryInfo[category]}</p>
                <p style="margin-top:8px;font-size:12px;">${learned}/${words.length} kata dipelajari (${percent}%)</p>
                <div style="height:7px;background:#dce5f5;border-radius:10px;margin-top:8px;">
                    <div style="height:7px;width:${percent}%;background:#3978f6;border-radius:10px;"></div>
                </div>
            </button>`;
    });

    html += `</div>`;

    setPage("📚 Vocabulary", "Pilih kategori kosakata yang ingin dipelajari.", html);
}

function selectCategory(category) {
    currentCategory = category;
    currentWord = 0;
    showVocabulary();
}

function getCategoryWords() {
    return vocabulary.filter(item => item.category === currentCategory);
}

function showVocabulary() {
    const words = getCategoryWords();

    if (!words.length) {
        showCategories();
        return;
    }

    const item = words[currentWord];
    const learned = learnedWords.includes(item.word);

    let html = `
        <button onclick="showCategories()" style="margin-bottom:15px;">← Kembali ke kategori</button>

        <p style="color:#718096;">${currentCategory} | Kata ${currentWord + 1} dari ${words.length}</p>

        <div style="background:#f1f5ff;padding:22px;border-radius:16px;margin-top:15px;">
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

        <button onclick="toggleLearned()" style="width:100%;padding:14px;margin-top:18px;background:${learned ? '#16a36a' : '#2878e5'};color:white;border:0;border-radius:12px;">
            ${learned ? "✓ Sudah dipelajari" : "Tandai sudah dipelajari"}
        </button>

        <div style="display:flex;gap:10px;margin-top:15px;">
            <button onclick="previousWord()" style="flex:1;padding:12px;">← Sebelumnya</button>
            <button onclick="nextWord()" style="flex:1;padding:12px;">Berikutnya →</button>
        </div>`;

    setPage("📚 " + currentCategory, "Belajar kosakata bahasa Inggris.", html);
}

function playWord() {
    if (!("speechSynthesis" in window)) {
        alert("Audio tidak didukung browser ini.");
        return;
    }

    const words = getCategoryWords();
    const speech = new SpeechSynthesisUtterance(words[currentWord].word);

    speech.lang = "en-US";
    speech.rate = 0.8;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
}

function nextWord() {
    const words = getCategoryWords();

    if (currentWord < words.length - 1) {
        currentWord++;
        showVocabulary();
    } else {
        alert("Kamu sudah sampai di akhir kategori ini!");
    }
}

function previousWord() {
    if (currentWord > 0) {
        currentWord--;
        showVocabulary();
    }
}

function toggleLearned() {
    const word = getCategoryWords()[currentWord].word;

    if (learnedWords.includes(word)) {
        learnedWords = learnedWords.filter(item => item !== word);
    } else {
        learnedWords.push(word);
    }

    localStorage.setItem("englishMasterLearnedWords", JSON.stringify(learnedWords));
    showVocabulary();
}

function showProgress() {
    const total = vocabulary.length;
    const learned = vocabulary.filter(item => learnedWords.includes(item.word)).length;

    let html = `<h2>${learned} dari ${total} kata percobaan dipelajari</h2>`;

    Object.keys(categoryInfo).forEach(category => {
        const words = vocabulary.filter(item => item.category === category);
        const count = words.filter(item => learnedWords.includes(item.word)).length;

        html += `<p style="margin-top:15px;"><strong>${category}</strong>: ${count}/${words.length} kata</p>`;
    });

    setPage("📊 Progress", "Perkembangan belajar kosakatamu.", html);
}

function updateProgress() {
    const totalLearned = vocabulary.filter(item => learnedWords.includes(item.word)).length;
    const percentage = Math.min(100, totalLearned / 1000 * 100);

    const fill = document.getElementById("progress-fill");
    const text = document.getElementById("progress-text");

    if (fill) fill.style.width = percentage + "%";
    if (text) text.textContent = totalLearned + " kata dipelajari";
}

function goHome() {
    document.querySelector(".welcome").hidden = false;
    document.querySelector(".daily-progress").hidden = false;
    document.querySelector(".learning-menu").hidden = false;
    document.getElementById("learning-page").hidden = true;

    updateProgress();
    window.scrollTo(0, 0);
}

updateProgress();

console.log("English Master: sistem kategori aktif!");
