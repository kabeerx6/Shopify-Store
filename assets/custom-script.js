// slider responsive 
function updateSwiper() {
    var windowWidth = window.innerWidth;
    // custom-slider slides
    if (windowWidth <= 1690) {
        document.querySelectorAll('.custom-slider-wrapper').forEach(function (swiper) {
            swiper.setAttribute('slides-per-view', '3');
            swiper.setAttribute('space-between', '20');
        });
    }
    if (windowWidth <= 1284) {
        document.querySelectorAll('.custom-slider-wrapper').forEach(function (swiper) {
            swiper.setAttribute('slides-per-view', '2');
            swiper.setAttribute('space-between', '20');
        });
    }
    if (windowWidth <= 800) {
        document.querySelectorAll('.custom-slider-wrapper').forEach(function (swiper) {
            swiper.setAttribute('slides-per-view', '1');
            swiper.setAttribute('space-between', '10');
        });
    }
    if (windowWidth > 1690) {
        document.querySelectorAll('.custom-slider-wrapper').forEach(function (swiper) {
            swiper.setAttribute('slides-per-view', '4');
            swiper.setAttribute('space-between', '30');
        });
    }
    // csutom-product-container slides
    if (window.innerWidth < 1600) {
        document.querySelectorAll('.product-container-product-wrapper').forEach(function (swiper) {
            swiper.setAttribute('slides-per-view', '3');
            swiper.setAttribute('space-between', '20');
        });
    }
    if (window.innerWidth < 1350) {
        document.querySelectorAll('.product-container-product-wrapper').forEach(function (swiper) {
            swiper.setAttribute('slides-per-view', '2');
            swiper.setAttribute('space-between', '20');
        });
    }
    if (window.innerWidth < 800) {
        document.querySelectorAll('.product-container-product-wrapper').forEach(function (swiper) {
            swiper.setAttribute('slides-per-view', '1');
            swiper.setAttribute('space-between', '10');
        });
    }

    if (window.innerWidth > 1600) {
        document.querySelectorAll('.product-container-product-wrapper').forEach(function (swiper) {
            swiper.setAttribute('slides-per-view', '4');
            swiper.setAttribute('space-between', '30');
        });
    }

}
document.addEventListener('DOMContentLoaded', function () {
    updateSwiper();
});

window.addEventListener('resize', function () {
    updateSwiper();
});


//Responsive Nabar

let responsiveNavbar = document.querySelector(".responsive-navbar-container");
let menuIcon = document.querySelector(".navbar-right-menu-icon-img");


responsiveNavbar.style.right = '-300px';
menuIcon.addEventListener("click", () => {
    if (responsiveNavbar.style.right == '-300px') {
        responsiveNavbar.style.right = '0px';
    } else if (responsiveNavbar.style.right == '0px') {
        responsiveNavbar.style.right = '-300px';
    }
})

//Product Container

if (window.innerWidth < 1263) {
    let swiperContainer = document.querySelector(".mySwiperProduct");
    swiperContainer.setAttribute("slides-per-view", "2");
    swiperContainer.setAttribute("navigation", "false");
}

if (window.innerWidth < 780) {
    let swiperContainer = document.querySelector(".mySwiperProduct");
    swiperContainer.setAttribute("slides-per-view", "1");
}


//quantity btn 

let minusBtn = document.querySelector(".quantity-minus-btn");
let plusBtn = document.querySelector(".quantity-plus-btn");
let input = document.querySelector(".product-container-right-quantity input");


let count = 1;

if (document.querySelector(".product-container-right-quantity-and-btn")) {
    minusBtn.addEventListener("click", () => {
        if (input.value > 1) {
            count--;
            input.value = count;
        }
    })

    plusBtn.addEventListener("click", () => {
        count++;
        input.value = count;
    })
}


// cart-drawer
let drawer_close_btn = document.querySelector(".custom-drawer-close");
let drawer_close = document.querySelector(".custom-drawer-container");
let drawer_open = document.querySelector(".navbar-right-search-icon-img");
let atc_btn = document.querySelectorAll(".product-container-bottom .add-to-cart-button");
let cart_page = document.querySelector(".custom-drawer-cartP");
let checkout_page = document.querySelector(".custom-drawer-checkoutP");
let rfc_btn = document.querySelectorAll(".custom-drawer-wrapper .custom-drawer-wrapper-item-remove");
let atc_btn_p = document.querySelector(".atc-btn");



// opening and closing of cart-drawer
document.querySelector(".custom-drawer").addEventListener('click', (e) => {
    e.stopPropagation();
})
drawer_close.addEventListener('click', () => {
    document.querySelector(".custom-drawer-container").style.opacity = "0";
    document.querySelector(".custom-drawer-container").style.pointerEvents = "none";
    document.querySelector(".custom-drawer").style.right = "-450px";
})
drawer_open.addEventListener('click', () => {
    document.querySelector(".custom-drawer-container").style.opacity = "1";
    document.querySelector(".custom-drawer-container").style.pointerEvents = "all";
    document.querySelector(".custom-drawer").style.right = "0px";
})
// adding item to cart-drawer
atc_btn.forEach((button) => {
    button.addEventListener('click', async (btn) => {
        //opening cart-drawer
        document.querySelector(".custom-drawer-container").style.opacity = "1";
        document.querySelector(".custom-drawer-container").style.pointerEvents = "all";
        document.querySelector(".custom-drawer").style.right = "0px";

        //changing button color
        btn.target.style.backgroundColor = "#de6a2a";
        btn.target.style.color = "white";
        setTimeout(() => {
            btn.target.style.backgroundColor = "white";
            btn.target.style.color = "black";
        }, 1000)

        let product_id = btn.target.getAttribute("product-id");
        await addToCart(product_id);
        await update_drawer();
    })
})
async function addToCart(variantId, quantity = 1) {
    try {
        const response = await fetch('/cart/add.js', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: variantId, quantity })
        });

        const result = await response.json();
        console.log('✅ Added to cart:', result);
        return result;
    } catch (error) {
        console.error('Error adding to cart:', error);
    }
}
// updating cart-drawer section
async function update_drawer() {
    let res = await fetch("/?section_id=custom-drawer");
    let text = await res.text();
    let div = document.createElement("DIV");
    div.innerHTML = text;
    let updated_drawer = div.querySelector(".custom-drawer").innerHTML;
    document.querySelector(".custom-drawer").innerHTML = updated_drawer;
    drawer_close_btn = document.querySelector(".custom-drawer-close");
    cart_page = document.querySelector(".custom-drawer-cartP");
    checkout_page = document.querySelector(".custom-drawer-checkoutP");
    rfc_btn = document.querySelectorAll(".custom-drawer-wrapper .custom-drawer-wrapper-item-remove");
    cart_drawer_events();
}
// updating cart-drawer eventlistiners
function cart_drawer_events() {
    drawer_close_btn.addEventListener('click', () => {
        document.querySelector(".custom-drawer-container").style.opacity = "0";
        document.querySelector(".custom-drawer-container").style.pointerEvents = "none";
        document.querySelector(".custom-drawer").style.right = "-450px";
    })
    if (cart_page) {
        cart_page.addEventListener('click', () => {
            window.location.href = '/cart';
        })
    }
    if (checkout_page) {
        checkout_page.addEventListener('click', () => {
            window.location.href = '/cart/checkout';
        })
    }
    // removing item form cart-drawer
    rfc_btn.forEach((button) => {
        button.addEventListener('click', async (btn) => {
            let product_id = btn.target.closest(".custom-drawer-wrapper-item-remove").getAttribute("product-id");
            await removeFromCart(product_id);
            await update_drawer();
        })
    })
    async function removeFromCart(product_id) {
        const payload = {
            id: product_id,
            quantity: 0
        };

        try {
            const response = await fetch(`${window.Shopify.routes.root}cart/change.js`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const result = await response.json();
            console.log("✅ Removed form cart:", result);
            return result;
        } catch (error) {
            console.error("❌ Failed to change cart item quantity:", error);
            return null;
        }
    }
}
cart_drawer_events();

// master-select
document.querySelectorAll(".product-container-right-text-options-wrapper-values-radio").forEach(function (input) {
    input.addEventListener("change", function () {
        let txt = "";
        document.querySelectorAll(".product-container-right-text-options-wrapper-values-radio:checked").forEach(function (selected) {
            txt += selected.value + ' / ';
        })
        txt = txt.substring(0, txt.length - 2).trim();
        document.querySelectorAll("#master-select option").forEach(function (option) {
            let opt = option.innerText.trim();
            if (opt == txt) {
                document.querySelector(".atc-btn").setAttribute("product-id", option.value);
            }
        })
    })
})

// adding item to cart-drawer form product-page
if (atc_btn_p) {
    atc_btn_p.addEventListener('click', async (btn) => {
        //opening cart-drawer
        document.querySelector(".custom-drawer-container").style.opacity = "1";
        document.querySelector(".custom-drawer-container").style.pointerEvents = "all";
        document.querySelector(".custom-drawer").style.right = "0px";

        let product_id = btn.target.getAttribute("product-id");
        await addToCart(product_id, quantity = input.value);
        await update_drawer();
    })
}



//Cart Page SCRIPT


//Currency Format

function formatMoney(cents, format) {
    if (typeof cents == 'string') { cents = cents.replace('.', ''); }
    var value = '';
    var placeholderRegex = /\{\{\s*(\w+)\s*\}\}/;
    var formatString = (format || this.money_format);

    function defaultOption(opt, def) {
        return (typeof opt == 'undefined' ? def : opt);
    }

    function formatWithDelimiters(number, precision, thousands, decimal) {
        precision = defaultOption(precision, 2);
        thousands = defaultOption(thousands, ',');
        decimal = defaultOption(decimal, '.');

        if (isNaN(number) || number == null) { return 0; }

        number = (number / 100.0).toFixed(precision);

        var parts = number.split('.'),
            dollars = parts[0].replace(/(\d)(?=(\d\d\d)+(?!\d))/g, '$1' + thousands),
            cents = parts[1] ? (decimal + parts[1]) : '';

        return dollars + cents;
    }

    switch (formatString.match(placeholderRegex)[1]) {
        case 'amount':
            value = formatWithDelimiters(cents, 2);
            break;
        case 'amount_no_decimals':
            value = formatWithDelimiters(cents, 0);
            break;
        case 'amount_with_comma_separator':
            value = formatWithDelimiters(cents, 2, '.', ',');
            break;
        case 'amount_no_decimals_with_comma_separator':
            value = formatWithDelimiters(cents, 0, '.', ',');
            break;
    }

    return formatString.replace(placeholderRegex, value);
};

//Cart Script


let cartContainer = document.querySelector(".cart-container-bottom");
let removeBtn = document.querySelectorAll(".remove-cart-item");


let updateCartPage = async (data) => {
    let response = await fetch("/?section_id=custom-cart-page");
    let text = await response.text();
    let HTML = document.createElement("div");
    HTML.innerHTML = text;
    let updatedCart = HTML.querySelector(".cart-container-bottom");
    cartContainer.innerHTML = updatedCart.innerHTML;
    console.log(updatedCart);

    //update count
    let countDiv = document.querySelector(".cart-container-top p");
    let totalItemCount = data.item_count;
    countDiv.textContent = `Cart Item (${totalItemCount})`;

    let format = document.querySelector(".cart-container-parent").getAttribute("data-money-format");

    let totalPricediv = document.querySelector(".total-price");
    let totalPrice = formatMoney(data.total_price, format);
    totalPricediv.textContent = totalPrice;

    let totalDiscountdiv = document.querySelector(".total-discount");
    let totalDiscount = formatMoney(data.total_discount, format);
    totalDiscountdiv.textContent = totalDiscount;

    let subTotaldiv = document.querySelector(".subtotal");
    let subtotal = formatMoney(data.items_subtotal_price, format);
    subTotaldiv.textContent = subtotal;



    removeBtn = document.querySelectorAll(".remove-cart-item");
    cartPageEventListner();
}

let cartPageEventListner = () => {
    removeBtn = document.querySelectorAll(".remove-cart-item");

    removeBtn.forEach((button) => {
        button.addEventListener("click", () => {
            let key = button.getAttribute("item-id");
            // console.log(key)

            // AJAX API Template

            let formData = {
                'id': key,
                'quantity': 0
            };

            async function addToCart() {
                try {
                    let response = await fetch(window.Shopify.routes.root + 'cart/change.js', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(formData)
                    });

                    let data = await response.json();
                    console.log('Success:', data);
                    updateCartPage(data);
                } catch (error) {
                    console.error('Error:', error);
                }
            }

            // Call the function
            addToCart();
        })
    })
}
cartPageEventListner();