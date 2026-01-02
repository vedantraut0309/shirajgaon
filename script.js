function toggleMenu() {
    document.querySelector(".nav-links").classList.toggle("active");
}

/* Image Slider */
let slides = document.querySelectorAll(".slide");
let index = 0;

if (slides.length > 0) {
    setInterval(() => {
        slides[index].classList.remove("active");
        index = (index + 1) % slides.length;
        slides[index].classList.add("active");
    }, 3000);
}

/* New Carousel Logic */
let slideIndex = 0;
showSlides();

function showSlides() {
  let i;
  let slides = document.getElementsByClassName("mySlides");

  if (slides.length === 0) return;

  // Sabhi slides ko hide karo
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  slideIndex++;

  // Agar aakhri slide khatam ho jaye toh pehli par wapas jao
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }

  // Agli slide dikhao
  slides[slideIndex - 1].style.display = "block";

  // Har 3 second baad change hoga
  setTimeout(showSlides, 3000);
}
