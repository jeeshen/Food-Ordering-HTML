var cart = [];

function addItemToCart(itemName, itemPrice, imageUrl) {
    var item = {
        name: itemName,
        price: itemPrice,
        image: imageUrl
    };
    cart.push(item);

    updateCartCount();

    showCart();
    updateCartTotal();
}

function updateCartCount() {
    var cartCount = document.getElementById('cart-count');
    cartCount.textContent = cart.length;
}

function removeItemFromCart(index) {
    cart.splice(index, 1);

    updateCartCount();

    showCart();
    updateCartTotal();
}

function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty! Please add something to checkout!');
    } else {
        cart = [];

        updateCartCount();

        toggleSideCart();
        window.open("checkout.html", "_blank");
        showCart();
        updateCartTotal();
    }
}


function showCart() {
    var cartList = document.getElementById('cart-items');
    if (cart.length === 0) {
        cartList.innerHTML = 'Your cart is empty!';
        document.getElementById('cart-total').textContent = 'RM 0.00';
    } else {
        cartList.innerHTML = '';
        for (var i = 0; i < cart.length; i++) {
            var listItem = document.createElement('li');
            listItem.className = 'cart-item';
            
            var itemContainer = document.createElement('div');
            itemContainer.className = 'cart-item-container';

            var itemImage = document.createElement('img');
            itemImage.src = cart[i].image;
            itemImage.alt = cart[i].name;
            itemImage.className = 'cart-item-image';
            

            var itemInfo = document.createElement('div');
            itemInfo.className = 'cart-item-info';
            itemInfo.textContent = cart[i].name + ' - RM ' + cart[i].price.toFixed(2);
            
            itemContainer.appendChild(itemImage);
            itemContainer.appendChild(itemInfo);
            
            listItem.appendChild(itemContainer);
            
            cartList.appendChild(listItem);
        }
    }
}

function updateCartTotal() {
    var total = 0;
    for (var i = 0; i < cart.length; i++) {
        total += cart[i].price;
    }
    document.getElementById('cart-total').textContent = 'RM ' + total.toFixed(2);
}

function toggleSideCart() {
    var sideCart = document.getElementById('side-cart');
    sideCart.classList.toggle('open');
}

function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty! Please add something to checkout!');
    } else {
        cart = [];
        toggleSideCart();
        window.open("checkout.html", "_blank");
        showCart();
        updateCartTotal();
    }
}


function checkoutToDelivery() {
    window.open("delivery.html", "_blank");
}

function deliveryMessage() {
    window.open("success.html", "_blank");
}

function turnOnDelivery() {
    document.getElementById("delBox").disabled=false;
    document.getElementById("delBox2").disabled=false;
    document.getElementById("pickupBox").disabled=true;
    document.getElementById("pickupBox2").disabled=true;
    document.getElementById("diningBox").disabled=true;
    document.getElementById("diningBox2").disabled=true;
}

function turnOnPickup() {
    document.getElementById("delBox").disabled=true;
    document.getElementById("delBox2").disabled=true;
    document.getElementById("pickupBox").disabled=false;
    document.getElementById("pickupBox2").disabled=false;
    document.getElementById("diningBox").disabled=true;
    document.getElementById("diningBox2").disabled=true;
}

function turnOnDining() {
    document.getElementById("delBox").disabled=true;
    document.getElementById("delBox2").disabled=true;
    document.getElementById("pickupBox").disabled=true;
    document.getElementById("pickupBox2").disabled=true;
    document.getElementById("diningBox").disabled=false;
    document.getElementById("diningBox2").disabled=false;
}

function contactMessage() {
    alert('Thank you for your messages!');
}

function toggleSound1() {
    var sound1 = document.getElementById("audio");

    if (sound1.paused) {
        sound1.play();
    } else {
        sound1.pause();
    }
    sound1.volume -= 0.6;
}

// Function to toggle play/pause for sound 2
function toggleSound2() {
    var sound2 = document.getElementById("audio2");

    if (sound2.paused) {
        sound2.play();
    } else {
        sound2.pause();
    }
    sound2.volume -= 0.4;

}

// Add click event listeners to the images
document.getElementById("gif").addEventListener("click", toggleSound1);
document.getElementById("logo").addEventListener("click", toggleSound2);


function playSound() {
    const audio = new Audio('button.mp3');
    audio.play();
}

function successMessage() {
    window.open("home.html", "_blank");
}