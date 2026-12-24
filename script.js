// =====================================
// THE ROYAL TASTE - MAIN JAVASCRIPT
// =====================================

// SUPABASE CONNECTION

const SUPABASE_URL = "https://jljbmztnzilftxroelys.supabase.co";

const SUPABASE_KEY = "sb_publishable_qlICU6v5cX8sDw5JZaRfDg_4Fs5a-Ll";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);


// =====================================
// RESTAURANT MENU
// =====================================

const menuItems = [
 {id:1,name:"Paneer Tikka",gu:"પનીર ટિક્કા",category:"Starters",price:220,desc:"Smoky, marinated paneer with peppers.",img:"https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=700&q=80"},

 {id:2,name:"Veg Manchurian",gu:"વેજ મંચુરિયન",category:"Starters",price:180,desc:"Crispy vegetable bites in a tangy sauce.",img:"https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=700&q=80"},

 {id:3,name:"Paneer Butter Masala",gu:"પનીર બટર મસાલા",category:"Mains",price:260,desc:"Paneer in a rich, creamy tomato gravy.",img:"https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=700&q=80"},

 {id:4,name:"Veg Biryani",gu:"વેજ બિરયાની",category:"Mains",price:220,desc:"Fragrant basmati rice with garden vegetables.",img:"https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=700&q=80"},

 {id:5,name:"Cheese Pizza",gu:"ચીઝ પિઝા",category:"Pizza",price:250,desc:"Golden cheese, fresh toppings, crisp crust.",img:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80"},

 {id:6,name:"Gulab Jamun",gu:"ગુલાબ જાંબુ",category:"Desserts",price:80,desc:"Soft milk dumplings in fragrant syrup.",img:"https://images.unsplash.com/photo-1666190092159-3e1e9f6c4e17?auto=format&fit=crop&w=700&q=80"},

 {id:7,name:"Chocolate Brownie",gu:"ચોકલેટ બ્રાઉની",category:"Desserts",price:120,desc:"A warm, chocolate-rich treat.",img:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80"},

 {id:8,name:"Cold Coffee",gu:"કોલ્ડ કોફી",category:"Drinks",price:110,desc:"Chilled coffee blended until creamy.",img:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=80"},

 {id:9,name:"Masala Dosa",gu:"મસાલા ઢોસા",category:"Mains",price:140,desc:"Crisp dosa served with potato masala.",img:"https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=700&q=80"}
];


// =====================================
// GLOBAL VARIABLES
// =====================================

let cart = JSON.parse(localStorage.getItem("rt_cart") || "{}");

let language = "en";
let category = "All";

const $ = selector => document.querySelector(selector);

const money = amount => "₹" + amount;


// =====================================
// TOAST MESSAGE
// =====================================

function toast(message) {
    const element = $("#toast");

    element.textContent = message;

    element.classList.add("show");

    setTimeout(() => {
        element.classList.remove("show");
    }, 2500);
}


// =====================================
// RENDER MENU
// =====================================

function renderMenu() {

    const grid = $("#menuGrid");

    if (!grid) return;

    grid.innerHTML = menuItems
        .filter(item =>
            category === "All" || item.category === category
        )
        .map(item => `
            <article class="food-card">

                <img src="${item.img}" alt="${item.name}" loading="lazy">

                <div class="food-info">

                    <div class="food-title">

                        <h3>${language === "en" ? item.name : item.gu}</h3>

                        <strong>${money(item.price)}</strong>

                    </div>

                    <p>${item.desc}</p>

                    <button class="add-btn" data-add="${item.id}">
                        + Add to cart
                    </button>

                </div>

            </article>
        `).join("");
}


// =====================================
// CART FUNCTIONS
// =====================================

function saveCart() {

    localStorage.setItem("rt_cart", JSON.stringify(cart));

    renderCart();
}


function renderCart() {

    const entries = Object.entries(cart)
        .filter(([id, quantity]) => quantity > 0);

    $("#cartCount").textContent = entries.reduce(
        (sum, [id, quantity]) => sum + quantity,
        0
    );

    $("#cartItems").innerHTML = entries.length

        ? entries.map(([id, quantity]) => {

            const item = menuItems.find(x => x.id == id);

            return `
                <div class="cart-line">

                    <div>
                        <b>${item.name}</b>
                        <small>${money(item.price)} each</small>
                    </div>

                    <div class="qty">

                        <button data-change="${id}" data-delta="-1">−</button>

                        ${quantity}

                        <button data-change="${id}" data-delta="1">+</button>

                    </div>

                </div>
            `;

        }).join("")

        : "<p>Your cart is empty. Add something delicious!</p>";


    const total = entries.reduce((sum, [id, quantity]) => {

        const item = menuItems.find(x => x.id == id);

        return sum + item.price * quantity;

    }, 0);

    $("#cartTotal").textContent = money(total);
}


// =====================================
// CART EVENTS
// =====================================

$("#menuGrid").addEventListener("click", event => {

    const button = event.target.closest("[data-add]");

    if (!button) return;

    const id = button.dataset.add;

    cart[id] = (cart[id] || 0) + 1;

    saveCart();

    toast("Added to your cart!");
});


$("#cartItems").addEventListener("click", event => {

    const button = event.target.closest("[data-change]");

    if (!button) return;

    const id = button.dataset.change;

    cart[id] = (cart[id] || 0) + Number(button.dataset.delta);

    if (cart[id] <= 0) {
        delete cart[id];
    }

    saveCart();
});


// =====================================
// CATEGORY FILTERS
// =====================================

$("#filters").addEventListener("click", event => {

    const button = event.target.closest("[data-category]");

    if (!button) return;

    category = button.dataset.category;

    document.querySelectorAll(".filter").forEach(element => {

        element.classList.toggle("active", element === button);

    });

    renderMenu();
});


// =====================================
// CART OPEN / CLOSE
// =====================================

function openCart() {

    $("#cartPanel").classList.add("open");

    $("#cartOverlay").classList.add("show");
}


function closeCart() {

    $("#cartPanel").classList.remove("open");

    $("#cartOverlay").classList.remove("show");
}


$("#cartOpen").onclick = openCart;

$("#cartClose").onclick = closeCart;

$("#cartOverlay").onclick = closeCart;


// =====================================
// DEMO CHECKOUT
// =====================================

$("#checkoutBtn").onclick = () => {

    if (!Object.keys(cart).length) {

        toast("Your cart is empty.");

        return;
    }

    toast("Demo checkout only. No payment collected.");
};


// =====================================
// SUPABASE BOOKING SYSTEM
// =====================================

$("#bookingForm").addEventListener("submit", async event => {

    event.preventDefault();

    const form = event.target;

    const submitButton = form.querySelector('button[type="submit"]');

    submitButton.disabled = true;

    submitButton.textContent = "Submitting...";

    try {

        const booking = {

            customer_name: form.elements["name"].value.trim(),

            phone: form.elements["phone"].value.trim(),

            booking_date: form.elements["date"].value,

            booking_time: form.elements["time"].value,

            guests: parseInt(form.elements["guests"].value, 10),

            message: form.elements["note"].value.trim()

        };


        const { error } = await supabaseClient

            .from("bookings")

            .insert([booking]);


        if (error) {

            console.error("Supabase Booking Error:", error);

            toast("Booking failed: " + error.message);

            return;
        }


        form.reset();

        toast("Booking submitted successfully!");

    }

    catch (error) {

        console.error("Booking Error:", error);

        toast("Something went wrong. Please try again.");

    }

    finally {

        submitButton.disabled = false;

        submitButton.textContent = "Request a Table";

    }

});


// =====================================
// LANGUAGE SWITCH
// =====================================

$("#langBtn").onclick = () => {

    language = language === "en" ? "gu" : "en";

    $("#langBtn").textContent =
        language === "en" ? "ગુજરાતી" : "English";

    document.querySelectorAll("[data-en]").forEach(element => {

        element.textContent = element.dataset[language];

    });

    renderMenu();
};


// =====================================
// MOBILE NAVIGATION
// =====================================

$("#menuToggle").onclick = () => {

    $("#nav").classList.toggle("open");

};


document.querySelectorAll("#nav a").forEach(link => {

    link.addEventListener("click", () => {

        $("#nav").classList.remove("open");

    });

});


// =====================================
// DATE VALIDATION
// =====================================

$("#year").textContent = new Date().getFullYear();

const dateInput = document.querySelector('input[name="date"]');

dateInput.min = new Date().toISOString().split("T")[0];


// =====================================
// INITIALIZE WEBSITE
// =====================================

renderMenu();

renderCart();
