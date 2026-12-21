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
