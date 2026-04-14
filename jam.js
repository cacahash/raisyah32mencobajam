function updateClock() {
    const now = new Date();

    let jam = now.getHours();
    let menit = now.getMinutes();
    let detik = now.getSeconds();

    if (jam < 10) jam = "0" + jam;
    if (menit < 10) menit = "0" + menit;
    if (detik < 10) detik = "0" + detik;

    document.getElementById("clock").textContent =
        jam + ":" + menit + ":" + detik;

    let hari = now.toLocaleDateString("id-ID", { weekday: "long" });
    let tanggal = now.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    let pasaran = ["Pahing", "Pon", "Wage", "Kliwon", "Legi"];

    let baseDate = new Date(2024, 0, 1);
    let selisihHari = Math.floor((now - baseDate) / 86400000);

    let weton = pasaran[selisihHari % 5];

    document.getElementById("date").textContent =
        hari + " " + weton + ", " + tanggal;
}

setInterval(updateClock, 1000);
updateClock();

