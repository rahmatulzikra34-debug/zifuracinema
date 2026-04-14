let films = [
    {title: "AADC", id: "KUelvxk_aPU", kategori: "Romance"},
    {title: "Dilan 1991", id: "2uT9p0y2F3E", kategori: "Romance"},
    {title: "Mariposa", id: "6v2L2UGZJAM", kategori: "Romance"},
    {title: "KKN Desa Penari", id: "kQG0yWQxWlA", kategori: "Horror"},
    {title: "Pengabdi Setan", id: "0hSptYxWB3E", kategori: "Horror"},
    {title: "Warkop DKI Reborn", id: "dQw4w9WgXcQ", kategori: "Komedi"},
    {title: "Home Alone", id: "jEDaVHmw7r4", kategori: "Komedi"},
    {title: "Avengers Endgame", id: "TcMBFSGVi1c", kategori: "Action"},
    {title: "Spider-Man No Way Home", id: "JfVOs4VSpmA", kategori: "Action"},
    {title: "Titanic", id: "kVrqfYjkTdQ", kategori: "Romance"},
    {title: "Train to Busan", id: "pyWuHv2-Abk", kategori: "Horror"},
    {title: "The Conjuring", id: "k10ETZ41q5o", kategori: "Horror"}
];

let favorites = JSON.parse(localStorage.getItem("fav")) || [];
let history = JSON.parse(localStorage.getItem("history")) || [];

function renderFilms(list) {
    let html = "";
    list.forEach(film => {
        let isFav = favorites.includes(film.id) ? "active" : "";

        html += `
        <div class="card">
            <div class="fav ${isFav}" onclick="toggleFav('${film.id}')">⭐</div>
            
            <div class="thumb" onclick="playVideo('${film.id}')">
                <img src="https://img.youtube.com/vi/${film.id}/hqdefault.jpg">
                <div class="overlay">▶ Play</div>
            </div>

            <div class="info-film">
                <h3>${film.title}</h3>
                <span class="badge">${film.kategori}</span>
            </div>
        </div>
        `;
    });

    document.getElementById("filmList").innerHTML = html;
}

function playVideo(id) {
    document.getElementById("player").style.display = "flex";
    document.getElementById("videoFrame").src = "https://www.youtube.com/embed/" + id + "?autoplay=1";

    if (!history.includes(id)) {
        history.push(id);
        localStorage.setItem("history", JSON.stringify(history));
        updateInfo();
    }
}

function closeVideo() {
    document.getElementById("player").style.display = "none";
    document.getElementById("videoFrame").src = "";
}

function toggleFav(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(f => f !== id);
    } else {
        favorites.push(id);
    }
    localStorage.setItem("fav", JSON.stringify(favorites));
    renderFilms(films);
    updateInfo();
}

function searchFilm() {
    let keyword = document.getElementById("search").value.toLowerCase();
    let filtered = films.filter(f =>
        f.title.toLowerCase().includes(keyword)
    );
    renderFilms(filtered);
}

function updateInfo() {
    document.getElementById("favCount").innerText = favorites.length;
    document.getElementById("historyCount").innerText = history.length;
}

renderFilms(films);
updateInfo();