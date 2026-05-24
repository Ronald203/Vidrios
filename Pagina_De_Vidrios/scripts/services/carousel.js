function nextSlide(section) {
    const carousel = document.getElementById("carousel-" + section);
    const items = carousel.querySelectorAll(".carousel-item");
    const firstItem = items[0];
    carousel.appendChild(carousel.removeChild(firstItem));
}

function prevSlide(section) {
    const carousel = document.getElementById("carousel-" + section);
    const items = carousel.querySelectorAll(".carousel-item");
    const lastItem = items[items.length - 1];
    carousel.insertBefore(lastItem, carousel.firstChild);
}