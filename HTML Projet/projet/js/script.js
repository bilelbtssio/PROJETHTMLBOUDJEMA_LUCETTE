document.addEventListener("DOMContentLoaded", () => {
    const images = [
        "../img/campus3.jpg",
        "../img/campus4.jpg",
        "../img/campus5.jpg"
    ];

    let index = 0;

    const prev = document.querySelector(".carousel-3 .next img");
    const active = document.querySelector(".carousel-3 .active img");
    const next = document.querySelector(".carousel-3 .prev img");

    function showImages() {
        prev.classList.add("visible");
        active.classList.add("visible");
        next.classList.add("visible");
    }

    function rotateCarousel() {
        prev.classList.remove("visible");
        active.classList.remove("visible");
        next.classList.remove("visible");

        setTimeout(() => {
            prev.src = images[(index - 1 + images.length) % images.length];
            active.src = images[index];
            next.src = images[(index + 1) % images.length];
            showImages();
        }, 150);

        index = (index + 1) % images.length;
    }

    showImages();
    rotateCarousel();
    setInterval(rotateCarousel, 1500);
});
 


document.addEventListener("DOMContentLoaded", function () {

    const piste = document.getElementById("pisteRecherche");
    if (!piste) return;

    const largeurProfil = 270; 
    const profilsParPage = 4;
    const totalProfils = piste.children.length;
    const totalPages = Math.ceil(totalProfils / profilsParPage);

    let pageActuelle = 0;

    window.suivant = function () {
        if (pageActuelle < totalPages - 1) {
            pageActuelle++;
            piste.style.transform =
                `translateX(-${pageActuelle * largeurProfil * profilsParPage}px)`;
        }
    };

    window.precedent = function () {
        if (pageActuelle > 0) {
            pageActuelle--;
            piste.style.transform =
                `translateX(-${pageActuelle * largeurProfil * profilsParPage}px)`;
        }
    };
});