// const search = document.getElementById("search");
// let searchTest = document.getElementById("searchProducts").value;
// let searchResults = document.getElementsByTagName("h3");
// searchResults.forEach((element) => {});

/*========= CART FUNCTIONALITY FOR ADDING AND CHANGING TEXTCONTENT ON THE CART AT THE TOP ======== */

// Get the buttons for booking and change the total of the cart display
const addCart = document.querySelectorAll("#addCart");

// Select the total display element
let addedcart = document.getElementById("addedcart");

// Create a variable to add the total
let countCart = 0;

// ===== ADDING THE FUNCTIONALITY OF THE BUTTONS ONCLICK
addCart.forEach((button) => {
  button.addEventListener("click", () => {
    countCart += 1;
    addedcart.style.display = "block";
    addedcart.textContent = countCart;
    document.getElementById("notification").style.display = "flex";
    setTimeout(() => {
      document.getElementById("notification").style.display = "none";
    }, 5000);
  });
});

// slider program code

const slider = document.querySelectorAll(".slider img");
let sliderIndex = 0;
let intervalId = null;

document.addEventListener("DOMContentLoaded", initializeSlider);
function initializeSlider() {
  if (slider.length > 0) {
    slider[sliderIndex].classList.add("displaySlide");
    intervalId = setInterval(nextSlide, 5000);
  }
}

function nextSlide() {}
function showSlide(index) {
  if (index >= slider.length) {
    sliderIndex = 0;
  } else if (index < 0) {
    sliderIndex = slider.length - 1;
  }
  slider.forEach((slide) => {
    slide.classList.remove("displaySlide");
  });
  slider[sliderIndex].classList.add("displaySlide");
}
function nextSlide() {
  sliderIndex++;
  showSlide(sliderIndex);
}

const clock = document.getElementById("clock");

function updateClock() {
  clock.textContent = new Date().toLocaleTimeString();
}
setInterval(updateClock);

