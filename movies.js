function toggleMenu() {
    document.getElementById("sideMenu").classList.toggle("active");
}
function toggleFaq(element) {
    element.classList.toggle("active");
}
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
const movieData = [

    {
        title: "Popular Anime Movies",
        list: [
            {
                name: "Your Name",
                img: "Images/movies/your_name.jpg"
            },
            {
                name: "A Silent Voice",
                img: "Images/movies/silent_voice.jpg"
            },
            {
                name: "Spirited Away",
                img: "Images/movies/spirited_away.jfif"
            },
            {
                name: "Weathering With You",
                img: "Images/movies/weathering_with_you.jpg"
            },
            {
                name: "Suzume",
                img: "Images/movies/suzume.jpg"
            },
            {
                name: "The Boy and the Heron",
                img: "Images/movies/the_boy_and_heron.jpg"
            },
            {
                name: "Akira",
                img: "Images/movies/Akira.jpg"
            },
            {
                name: "Princess Mononoke",
                img: "Images/movies/mononoke.jfif"
            }
        ]
    },

    {
        title: "Trending Anime Movies",
        list: [
            {
                name: "Jujutsu Kaisen 0",
                img: "Images/movies/jjk.jfif"
            },
            {
                name: "Demon Slayer Mugen Train",
                img: "Images/movies/demon_mugen.jfif"
            },
            {
                name: "One Piece Film Red",
                img: "Images/movies/One_p.jfif"
            },
            {
                name: "Dragon Ball Super Broly",
                img: "Images/movies/dragonball.jpg"
            },
            {
                name: "Naruto The Last",
                img: "Images/movies/naruto_the_last.jpg"
            },
            {
                name: "The First Slam Dunk",
                img: "Images/movies/salam.jpg"
            },
            {
                name: "Blue Giant",
                img: "Images/movies/blue_giant.jfif"
            },
            {
                name: "Gridman Universe",
                img: "Images/movies/gridman.jfif"
            },
            {
                name: "Suzume",
                img: "Images/movies/suzume.jpg"
            }
        ]
    },

    {
        title: "New Anime Movies",
        list: [
            {
                name: "Suzume",
                img: "Images/movies/suzume.jpg"
            },
            {
                name: "The First Slam Dunk",
                img: "Images/movies/salam.jpg"
            },
            {
                name: "Blue Giant",
                img: "Images/movies/blue_giant.jfif"
            },
            {
                name: "Gridman Universe",
                img: "Images/movies/gridman.jfif"
            },
            {
                name: "Suzume",
                img: "Images/movies/suzume.jpg"
            },
            {
                name: "Akira",
                img: "Images/movies/Akira.jpg"
            },
            {
                name: "Princess Mononoke",
                img: "Images/movies/mononoke.jfif"
            },
            {
                name: "The Boy and the Heron",
                img: "Images/movies/the_boy_and_heron.jpg"
            }
        ]
    }

];



const container = document.getElementById("animeContainer");

movieData.forEach((rowData, index) => {

    const row = document.createElement("div");
    row.className = "row";

    const title = document.createElement("h2");
    title.innerText = rowData.title;

    const rowContainer = document.createElement("div");
    rowContainer.className = "row-container";

    const list = document.createElement("div");
    list.className = "anime-list";

    rowData.list.forEach(movie => {

        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${movie.img}">
            <div class="card-title">${movie.name}</div>
        `;

        list.appendChild(card);

    });


    /* scroll buttons */

    const leftBtn = document.createElement("button");
    leftBtn.className = "scroll-btn left";
    leftBtn.innerHTML = "‹";

    leftBtn.onclick = () => {
        list.scrollLeft -= 300;
    };


    const rightBtn = document.createElement("button");
    rightBtn.className = "scroll-btn right";
    rightBtn.innerHTML = "›";

    rightBtn.onclick = () => {
        list.scrollLeft += 300;
    };



    rowContainer.appendChild(leftBtn);
    rowContainer.appendChild(list);
    rowContainer.appendChild(rightBtn);

    row.appendChild(title);
    row.appendChild(rowContainer);

    container.appendChild(row);

});
function searchAnime() {
    const input = document.getElementById("searchInput").value.trim();

    if (input !== "") {
        // Navigate to search page with query
        window.location.href = "search.html?query=" + encodeURIComponent(input);
        
    }
}
function goToSignIn() {
        window.location.href = "signin.html";
    }