// Wait until page fully loads
document.addEventListener("DOMContentLoaded", function () {
    // SEARCH ICON CLICK
    const searchIcon = document.querySelector(".fa-magnifying-glass");

    if (searchIcon) {
        searchIcon.addEventListener("click", function (e) {
            e.preventDefault();
            alert("Search feature coming soon 🔍");
        });
    }
    // ===============================
    // ADD TO CART FUNCTION
    let cartCount = 0;

    const cartButtons = document.querySelectorAll(".button1");
    const cartIcon = document.querySelector(".fa-cart-shopping");

    // Create cart count badge
    const badge = document.createElement("span");
    badge.style.position = "absolute";
    badge.style.top = "-8px";
    badge.style.right = "-10px";
    badge.style.background = "red";
    badge.style.color = "white";
    badge.style.fontSize = "12px";
    badge.style.padding = "2px 6px";
    badge.style.borderRadius = "50%";
    badge.style.display = "none";

    if (cartIcon) {
        cartIcon.parentElement.style.position = "relative";
        cartIcon.parentElement.appendChild(badge);
    }

    cartButtons.forEach(button => {
        button.addEventListener("click", function (e) {
            e.preventDefault(); // stop page refresh
            cartCount++;

            badge.innerText = cartCount;
            badge.style.display = "block";

            alert("Item added to cart 🛒");
        });
    });

    // ===============================
    // IMAGE HOVER EFFECT
    const images = document.querySelectorAll(".move");

    images.forEach(img => {
        img.addEventListener("mouseenter", function () {
            img.style.transform = "scale(1.05)";
            img.style.transition = "0.3s";
        });

        img.addEventListener("mouseleave", function () {
            img.style.transform = "scale(1)";
        });
    });
    // ===============================
    // SCROLL TO TOP BUTTON
    const scrollBtn = document.createElement("button");
    scrollBtn.innerText = "↑";
    scrollBtn.style.position = "fixed";
    scrollBtn.style.bottom = "20px";
    scrollBtn.style.right = "20px";
    scrollBtn.style.padding = "10px 15px";
    scrollBtn.style.fontSize = "18px";
    scrollBtn.style.display = "none";
    scrollBtn.style.cursor = "pointer";
    scrollBtn.style.border = "none";
    scrollBtn.style.borderRadius = "5px";

    document.body.appendChild(scrollBtn);

    window.addEventListener("scroll", function () {
        if (window.scrollY > 400) {
            scrollBtn.style.display = "block";
        } else {
            scrollBtn.style.display = "none";
        }
    });

    scrollBtn.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

});