
const pages = {
    vocabulary: {
        title: "📚 Vocabulary",
        description: "Pelajari kosakata bahasa Inggris.",
        content: "Fitur 1.000 kosakata akan kita tambahkan berikutnya."
    },
    listening: {
        title: "🎧 Listening",
        description: "Latihan memahami bahasa Inggris melalui pendengaran.",
        content: "Materi listening akan segera ditambahkan."
    },
    quiz: {
        title: "🧩 Word Quiz",
        description: "Uji kemampuan kosakata bahasa Inggris.",
        content: "Latihan menyusun kata akan segera ditambahkan."
    },
    grammar: {
        title: "📝 Grammar",
        description: "Pelajari tata bahasa Inggris dari dasar.",
        content: "Materi grammar akan segera ditambahkan."
    },
    reading: {
        title: "📖 Reading",
        description: "Latihan membaca kalimat dan bacaan bahasa Inggris.",
        content: "Materi reading akan segera ditambahkan."
    },
    progress: {
        title: "📊 Progress",
        description: "Lihat perkembangan belajarmu.",
        content: "Kamu sudah memulai perjalanan belajar English Master!"
    }
};

function openPage(pageName) {
    const page = pages[pageName];

    if (!page) return;

    document.querySelector(".welcome").hidden = true;
    document.querySelector(".daily-progress").hidden = true;
    document.querySelector(".learning-menu").hidden = true;

    const learningPage = document.getElementById("learning-page");

    learningPage.hidden = false;

    document.getElementById("page-title").textContent = page.title;
    document.getElementById("page-description").textContent = page.description;
    document.getElementById("page-content").textContent = page.content;

    window.scrollTo(0, 0);
}

function goHome() {
    document.querySelector(".welcome").hidden = false;
    document.querySelector(".daily-progress").hidden = false;
    document.querySelector(".learning-menu").hidden = false;

    document.getElementById("learning-page").hidden = true;

    window.scrollTo(0, 0);
}

function updateProgress(totalLearned) {
    const totalWords = 1000;
    const learned = Math.max(0, Math.min(totalWords, totalLearned));
    const percentage = (learned / totalWords) * 100;

    localStorage.setItem("englishMasterLearned", learned);

    document.getElementById("progress-fill").style.width = percentage + "%";

    document.getElementById("progress-text").textContent =
        learned + " dari " + totalWords + " kata dipelajari";
}

const savedProgress = Number(
    localStorage.getItem("englishMasterLearned") || 0
);

updateProgress(savedProgress);

console.log("English Master berhasil dijalankan!");

// TES JAVASCRIPT
alert("JavaScript berhasil dijalankan!");
console.log("Tes berhasil!");
