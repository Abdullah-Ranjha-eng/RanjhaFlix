/* ================================
   LOGO + MENU
================================ */

function changeLogo() {
    const logo = document.getElementById("logo");
    if (window.innerWidth >= 500) {
        logo.src = "Images/Rnjha-Flix.png";
    } else {
        logo.src = "Images/R.png";
    }
}

window.addEventListener("load", changeLogo);
window.addEventListener("resize", changeLogo);

function toggleMenu() {
    document.getElementById("sideMenu").classList.toggle("active");
}

function toggleFaq(element) {
    element.classList.toggle("active");
}


/* ================================
   WATCH PAGE SCRIPT
================================ */

document.addEventListener("DOMContentLoaded", function () {

    const params = new URLSearchParams(window.location.search);
    const animeName = params.get("anime");
    const folderName = params.get("folder");

    const titleElement = document.getElementById("animeTitle");
    const posterElement = document.querySelector(".anime-poster");
    const videoElement = document.getElementById("animeVideo");
    const videoSource = document.getElementById("videoSource");
    const episodeList = document.getElementById("episodeList");

    if (!animeName || !folderName) {
        window.location.href = "anime.html";
        return;
    }

    // Set Title
    titleElement.innerText = animeName;

    /* ================================
       FIX POSTER
       Your images are inside:
       Images/anime/
       And mostly .jfif
    ================================= */

    posterElement.src = "Images/anime/" + folderName + ".jfif";

    /* ================================
       FIX VIDEO (SINGLE VIDEO FILE)
       Your videos are inside:
       Videos/
       Example:
       Videos/sololeveling.mp4
    ================================= */

    const videoPath = "Videos/" + folderName + ".mp4";

    videoSource.src = videoPath;
    videoElement.load();


    /* ================================
       EPISODES UI (Visual Only)
    ================================= */

    const totalEpisodes = 12;
    generateEpisodes(totalEpisodes);

    function generateEpisodes(total) {

        episodeList.innerHTML = "";

        for (let i = 1; i <= total; i++) {

            const card = document.createElement("div");
            card.className = "episode-card";
            card.dataset.ep = i;

            card.innerHTML = `
                <img src="Images/anime/${folderName}.jfif">
                <div>
                    <h4>Episode ${i}</h4>
                    <p>${animeName} - Episode ${i}</p>
                </div>
            `;

            // Since you only have ONE video,
            // clicking episodes just highlights them
            card.onclick = () => {
                highlightActiveEpisode(i);
                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });
            };

            episodeList.appendChild(card);
        }

        highlightActiveEpisode(1);
    }


    function highlightActiveEpisode(activeEp) {

        const cards = document.querySelectorAll(".episode-card");

        cards.forEach(card => {
            card.classList.remove("active");

            if (parseInt(card.dataset.ep) === activeEp) {
                card.classList.add("active");
            }
        });
    }

});
function goToSignIn() {
        window.location.href = "signin.html";
    }