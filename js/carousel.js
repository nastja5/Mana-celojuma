document.addEventListener("DOMContentLoaded", () => {

    const track = document.querySelector(".ImagesCarousel");
    const images = document.querySelectorAll(".ImagesCarousel img");
    
    const nextBtn = document.querySelector("#next");
    const prevBtn = document.querySelector("#prev");
    const toggleBtn = document.querySelector("#toggle_auto");

    let ImagesNow = 0;
    let isPlaying = true;

    function moveImagesCarousel(){
        const slideWidth = images[0].clientWidth;
        track.style.transform = `translateX(${-ImagesNow * slideWidth}px)`;
    }

    function nextSlide() {
        ImagesNow++;

        if (ImagesNow >= images.length) {
            ImagesNow = 0;
        }
        moveImagesCarousel();
    }

    function prevSlide() {
        ImagesNow--;

        if (ImagesNow < 0) {
            ImagesNow = images.length - 1;
        }
        moveImagesCarousel();
    }

    nextBtn.addEventListener("click", nextSlide);
    prevBtn.addEventListener("click", prevSlide);

    toggleBtn.addEventListener("click", () => {
        isPlaying = !isPlaying;

        if (isPlaying) {
            toggleBtn.textContent = "off";
        }else {
            toggleBtn.textContent = "on";
        }
    });

    setInterval(() => {
        if (isPlaying) {
            nextSlide();
        }
    }, 2000);

    window.addEventListener("resize", moveImagesCarousel);
});