function selectDish(button) {
            const dishName = button.parentElement.querySelector("h2").textContent;
            alert("You have selected " + dishName);
        }

        
var opacity = 1;
var intervalId = 0;

function fadeout(img) {
    clearInterval(intervalId);
    var textElement = img.nextElementSibling;
    opacity = Number(window.getComputedStyle(img).getPropertyValue("opacity"));
    intervalId = setInterval(function () {
        hide(img, textElement);
    }, 100);
}

function hide(img, textElement) {
    if (opacity > 0) {
        opacity -= 0.1;
        img.style.opacity = opacity;
    } else {
        clearInterval(intervalId);
        img.style.display = "none";
        textElement.style.display = "block";
    }
}

function fadein(img) {
    clearInterval(intervalId);
    var textElement = img.nextElementSibling;
    textElement.style.display = "none";
    img.style.display = "block";
    opacity = Number(window.getComputedStyle(img).getPropertyValue("opacity"));
    intervalId = setInterval(function () {
        show(img);
    }, 100);
}

function show(img) {
    if (opacity < 1) {
        opacity += 0.1;
        img.style.opacity = opacity;
    } else {
        clearInterval(intervalId);
    }
}


function goToCart() {
        window.location.href = "cart.html";
    }

function selectDish(button) {
  const dishItem = button.parentElement;
  const name = dishItem.querySelector('h2').innerText;
  const price = dishItem.querySelector('h4').innerText;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ name, price, quantity: 1 });
  localStorage.setItem("cart", JSON.stringify(cart));

  alert(`${name} added to cart!`);
}