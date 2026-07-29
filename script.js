/* =====================================
   AVM Wedding Planners V3.0
===================================== */

// ===== Sticky Header =====

window.addEventListener("scroll", function () {

    const header = document.querySelector("header");

    if (window.scrollY > 80) {

        header.style.background = "rgba(255,255,255,0.98)";
        header.style.boxShadow = "0 8px 25px rgba(0,0,0,.12)";

    } else {

        header.style.background = "rgba(255,255,255,.95)";
        header.style.boxShadow = "0 5px 18px rgba(0,0,0,.08)";
    }

});


// ===== Lightbox Gallery =====

const galleryImages = document.querySelectorAll(".gallery-item img");

const lightbox = document.getElementById("lightbox");

const lightboxImg = document.getElementById("lightbox-img");

const closeBtn = document.querySelector(".close");

const prevBtn = document.querySelector(".prev");

const nextBtn = document.querySelector(".next");

let currentImage = 0;

galleryImages.forEach((img, index) => {

    img.addEventListener("click", () => {

        currentImage = index;

        showImage();

        lightbox.style.display = "flex";

    });

});

function showImage() {

    lightboxImg.src = galleryImages[currentImage].src;

}

nextBtn.onclick = function () {

    currentImage++;

    if (currentImage >= galleryImages.length) {

        currentImage = 0;

    }

    showImage();

};

prevBtn.onclick = function () {

    currentImage--;

    if (currentImage < 0) {

        currentImage = galleryImages.length - 1;

    }

    showImage();

};

closeBtn.onclick = function () {

    lightbox.style.display = "none";

};

lightbox.onclick = function (e) {

    if (e.target === lightbox) {

        lightbox.style.display = "none";

    }

};


// ===== Scroll Reveal =====

const revealItems = document.querySelectorAll(
".about, .services, .decoration, .contact"
);

window.addEventListener("scroll", reveal);

function reveal() {

    const trigger = window.innerHeight * 0.85;

    revealItems.forEach(item => {

        const top = item.getBoundingClientRect().top;

        if (top < trigger) {

            item.style.opacity = "1";
            item.style.transform = "translateY(0)";

        }

    });

}

reveal();
/* ===========================
   LOADER
=========================== */

window.addEventListener("load", function(){

setTimeout(function(){

document.getElementById("loader").style.opacity="0";

setTimeout(function(){

document.getElementById("loader").style.display="none";

},800);

},2500);

});