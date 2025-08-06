const cartIcon = document.querySelector(".cart-icon");
const cartElm = document.querySelector(".cart");
const cartClose = document.querySelector(".cart-close");
const addToCartButtons = document.querySelectorAll(".add-cart");
const cartContentElm = document.querySelector(".cart-content");
const buyButton = document.querySelector(".btn-buy");
const pElm = document.querySelector(".pClas");
const spanElm = pElm.querySelector("span");

cartIcon.addEventListener("click", () => {
  cartElm.classList.add("active");
});

cartClose.addEventListener("click", () => {
  cartElm.classList.remove("active");
});

addToCartButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    const productDiv = e.target.closest(".product-box");
    addToCart(productDiv);
  });
});

const addToCart = (productDiv) => {
  const productTitle = productDiv.querySelector(".product-title").innerText;
  const productPrice = productDiv.querySelector(".price").innerText;
  const productImage = productDiv.querySelector(".img-box img").src;

  const cartItems = cartContentElm.querySelectorAll(".product-title");
  for (let item of cartItems) {
    if (item.innerText == productTitle) {
      alert("Product already added to cart");
      return;
    }
  }

  const cartItem = document.createElement("div");
  cartItem.classList.add("cart-item");
  cartItem.innerHTML = `
        <img src="${productImage}" alt="" class="cart-img">
                    <div class="cart-detail">
                    <span class="product-title">${productTitle}</span>
                        <span class="cart-price">${productPrice}</span>
                        <div class="cart-quantity">
                            <button class="decrement">-</button>
                            <span class="number">1</span>
                            <button class="increment">+</button>
                        </div>
                    </div>
                <button class="cart-remove">Delete</button>`;
  cartContentElm.appendChild(cartItem);

  cartItem.querySelector(".cart-remove").addEventListener("click", () => {
    cartItem.remove();

    upadatedPrice();
    countDisplay(-1);
  });
  countDisplay(1);
  showIncDec(cartItem);
  upadatedPrice();
};

const upadatedPrice = () => {
  const totalPriceElm = document.querySelector(".total-price");
  const cartItems = cartContentElm.querySelectorAll(".cart-item");
  let total = 0;
  cartItems.forEach((cartBox) => {
    const priceElm = cartBox.querySelector(".cart-price");
    const quantityElm = cartBox.querySelector(".number");
    const price = priceElm.innerText.replace("$", "");
    const quantity = quantityElm.innerText;
    total += price * quantity;
  });
  totalPriceElm.innerText = `$${total}`;
};

let cartItemCount = 0;
const countDisplay = (count) => {
  const cartItemCountElm = document.querySelector(".cart-item-count");
  cartItemCount += count;
  if (cartItemCount > 0) {
    cartItemCountElm.classList.add("active");
    cartItemCountElm.innerText = cartItemCount;
  } else {
    cartItemCountElm.classList.remove("active");
    cartItemCountElm.innerText = "";
  }
};

const showIncDec = (cartItem) => {
  const incrementButton = cartItem.querySelector(".increment");
  const decrementButton = cartItem.querySelector(".decrement");
  const quantityDisplay = cartItem.querySelector(".number");

  incrementButton.addEventListener("click", () => {
    quantityDisplay.innerText++;
    upadatedPrice();
  });
  decrementButton.addEventListener("click", () => {
    if (quantityDisplay.innerText > 1) {
      quantityDisplay.innerText--;
      upadatedPrice();
    }
  });
};

buyButton.addEventListener("click", () => {
  if (cartItemCount > 0) {
    pElm.classList.toggle("active");
    cartContentElm.innerHTML = ""; // Clear the cart
    countDisplay(-cartItemCount); // Reset item count
    upadatedPrice();
  } else {
    alert("Your cart is empty!");
  }
});

spanElm.addEventListener("click", () => {
  pElm.classList.remove("active");
});
