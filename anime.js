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
const animeData = [

    {
        title: "Popular Anime",
        list: [
            {
                name: "Jujutsu Kaisen",
                img: "Images/jujutsukaisen.jpg"
            },
            {
                name: "Death Note",
                img: "Images/deathnote.jfif"
            },
            {
                name: "Demon Slayer",
                img: "Images/demonslayer.jpg"
            },
            {
                name: "Naruto",
                img: "Images/naruto.jpg"
            },
            {
                name: "Attack on Titan",
                img: "Images/attack.jpg"
            },
            {
                name: "Dragon Ball Z",
                img: "Images/dragonball.jfif"
            },
            {
                name: "Hell Paradise",
                img: "Images/anime/hell.jpg"
            },
            {
                name: "Blue Lock",
                img: "Images/anime/bluelock.jpg"
            }
        ]
    },

    {
        title: "Trending Now",
        list: [
            {
                name: "Solo Leveling",
                img: "Images/anime/solo.jfif"
            },
            {
                name: "Chainsaw Man",
                img: "Images/anime/chainsawman.jfif"
            },
            {
                name: "Bleach",
                img: "Images/anime/bleech.jpg"
            },
            {
                name: "Spy x Family",
                img: "Images/anime/spy-x.jpg"
            },
            {
                name: "Tokyo Revengers",
                img: "Images/anime/TokyoR.jfif"
            },
            {
                name: "Saka moto",
                img: "Images/anime/sakamoto.jfif"
            },
            {
                name: "Baki",
                img: "Images/anime/baki.jpg"
            },
            {
                name: "Ranma1/2",
                img: "Images/anime/ranma1.jpg"
            },
            {
                name: "Naruto",
                img: "Images/naruto.jpg"
            },
            {
                name: "Attack on Titan",
                img: "Images/attack.jpg"
            },
            {
                name: "Dragon Ball Z",
                img: "Images/dragonball.jfif"
            }
        ]
    },

    {
        title: "New Releases",
        list: [
            {
                name: "Hell Paradise",
                img: "Images/anime/hell.jpg"
            },
            {
                name: "Blue Lock",
                img: "Images/anime/bluelock.jpg"
            },
            {
                name: "Vinland Saga",
                img: "Images/anime/vinland.jpg"
            },
            {
                name: "Mashle",
                img: "Images/anime/mashale.jfif"
            },
            {
                name: "Kaiju No 8",
                img: "Images/anime/kaiju.jpg"
            },
            {
                name: "Hell Paradise",
                img: "Images/anime/hell.jpg"
            },
            {
                name: "Blue Lock",
                img: "Images/anime/bluelock.jpg"
            },
            ,
            {
                name: "Baki",
                img: "Images/anime/baki.jpg"
            },
            {
                name: "Ranma1/2",
                img: "Images/anime/ranma1.jpg"
            },
            {
                name: "Naruto",
                img: "Images/naruto.jpg"
            },
            {
                name: "Attack on Titan",
                img: "Images/attack.jpg"
            },
            {
                name: "Dragon Ball Z",
                img: "Images/dragonball.jfif"
            }
        ]
    },
    {
        title: "Anime for Beginners",
        list: [
            {
                name: "Jujutsu Kaisen",
                img: "Images/jujutsukaisen.jpg"
            },
            {
                name: "Death Note",
                img: "Images/Deathnote.jfif"
            },
            {
                name: "Demon Slayer",
                img: "Images/demonslayer.jpg"
            },
            {
                name: "Naruto",
                img: "Images/naruto.jpg"
            },
            {
                name: "Attack on Titan",
                img: "Images/attack.jpg"
            },
            {
                name: "Dragon Ball Z",
                img: "Images/dragonball.jfif"
            },
            {
                name: "Hell Paradise",
                img: "Images/anime/hell.jpg"
            },
            {
                name: "Blue Lock",
                img: "Images/anime/bluelock.jpg"
            }
        ]
    }

];



const container = document.getElementById("animeContainer");


animeData.forEach((rowData, index) => {

    const row = document.createElement("div");
    row.className = "row";

    const title = document.createElement("h2");
    title.innerText = rowData.title;

    const rowContainer = document.createElement("div");
    rowContainer.className = "row-container";


    const list = document.createElement("div");
    list.className = "anime-list";
    list.id = "list-" + index;


    /* create cards dynamically */

    rowData.list.forEach(anime => {

        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
<img src="${anime.img}">
<div class="card-title">${anime.name}</div>
`;

        // Navigate to watch page with anime name
        card.onclick = () => {
            const folderName = anime.name.replace(/\s+/g, "").toLowerCase();
            window.location.href =
                "watch.html?anime=" + encodeURIComponent(anime.name) +
                "&folder=" + folderName;
        };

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
