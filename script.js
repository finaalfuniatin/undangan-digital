
// Mengambil elemen tombol dari HTML
const openButton = document.getElementById("openInvitation");

// Mengambil halaman pembuka
const cover = document.querySelector(".cover");

// Mengambil halaman utama
const mainContent = document.querySelector("main");

// Ketika tombol diklik
openButton.addEventListener("click", function() {

    // Menyembunyikan halaman pembuka
    cover.style.display = "none";

    // Menampilkan halaman utama
    mainContent.style.display = "block";

    // Kembali ke bagian paling atas halaman
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Mengaktifkan animasi scroll
    revealElements.forEach(function(element) {

        revealObserver.observe(element);

});
});

// TANGGAL DAN WAKTU PERNIKAHAN
const weddingDate = new Date("2027-12-20T08:00:00").getTime();

// FUNGSI COUNTDOWN
function updateCountdown() {

    // Mengambil waktu sekarang
    const now = new Date().getTime();

    // Menghitung selisih waktu
    const difference = weddingDate - now;

    // Jika tanggal pernikahan sudah tiba
    if (difference <= 0) {

        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        document.getElementById("countdown-message").textContent =
            "Hari bahagia kami telah tiba!";

        clearInterval(countdownInterval);
        return;
    }

    // Menghitung hari
    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    // Menghitung jam
    const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    // Menghitung menit
    const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    // Menghitung detik
    const seconds = Math.floor(
        (difference % (1000 * 60)) / 1000
    );

    // Menampilkan hasil ke HTML
    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;

}

// Menjalankan countdown setiap 1 detik
updateCountdown();

const countdownInterval = setInterval(updateCountdown, 1000);


// MENGAMBIL SEMUA BAGIAN WEBSITE
const revealElements = document.querySelectorAll(
    "main section, footer"
);

// MEMBUAT OBSERVER ANIMASI
const revealObserver = new IntersectionObserver(
    function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                revealObserver.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);

// MENAMBAHKAN CLASS REVEAL
revealElements.forEach(function(element) {

    element.classList.add("reveal");

});


// MENGAMBIL ELEMEN MUSIK
const backgroundMusic = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const vinylRecord = document.querySelector(".vinyl-record");
const musicText = document.querySelector(".music-text");

let isPlaying = false;

musicButton.addEventListener("click", function() {

    if (!isPlaying) {

        backgroundMusic.play()
            .then(function() {
                isPlaying = true;

                vinylRecord.classList.add("playing");
                musicText.textContent = "Matikan Musik";
            })
            .catch(function(error) {
                console.log("Musik gagal diputar:", error);
            });

    } else {

        backgroundMusic.pause();

        isPlaying = false;

        vinylRecord.classList.remove("playing");
        musicText.textContent = "Putar Musik";

    }

});