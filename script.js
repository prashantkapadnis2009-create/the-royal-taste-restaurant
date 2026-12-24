const SUPABASE_URL = "https://jljbmztnzilftxroelys.supabase.co";
const SUPABASE_KEY = "sb_publishable_qlICU6v5cX8sDw5JZaRfDg_4Fs5a-Ll";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);const menuItems=[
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
let cart=JSON.parse(localStorage.getItem("rt_cart")||"{}"),language="en",category="All";
const $=s=>document.querySelector(s), money=n=>"₹"+n;
function renderMenu(){const grid=$("#menuGrid");grid.innerHTML=menuItems.filter(x=>category==="All"||x.category===category).map(x=>`<article class="food-card"><img src="${x.img}" alt="${x.name}" loading="lazy"><div class="food-info"><div class="food-title"><h3>${language==="en"?x.name:x.gu}</h3><strong>${money(x.price)}</strong></div><p>${x.desc}</p><button class="add-btn" data-add="${x.id}">+ Add to cart</button></div></article>`).join("");}
function saveCart(){localStorage.setItem("rt_cart",JSON.stringify(cart));renderCart();}
function renderCart(){let entries=Object.entries(cart).filter(([id,q])=>q>0);$("#cartCount").textContent=entries.reduce((s,[id,q])=>s+q,0);$("#cartItems").innerHTML=entries.length?entries.map(([id,q])=>{let x=menuItems.find(i=>i.id==id);return `<div class="cart-line"><div><b>${x.name}</b><small>${money(x.price)} each</small></div><div class="qty"><button data-change="${id}" data-delta="-1">−</button> ${q} <button data-change="${id}" data-delta="1">+</button></div></div>`}).join(""):'<p>Your cart is empty. Add something delicious!</p>';let total=entries.reduce((s,[id,q])=>s+menuItems.find(x=>x.id==id).price*q,0);$("#cartTotal").textContent=money(total);}
function toast(msg){let t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2300);}
function openCart(){ $("#cartPanel").classList.add("open");$("#cartOverlay").classList.add("show");}
function closeCart(){ $("#cartPanel").classList.remove("open");$("#cartOverlay").classList.remove("show");}
$("#menuGrid").addEventListener("click",e=>{let b=e.target.closest("[data-add]");if(!b)return;let id=b.dataset.add;cart[id]=(cart[id]||0)+1;saveCart();toast("Added to your cart!");});
$("#cartItems").addEventListener("click",e=>{let b=e.target.closest("[data-change]");if(!b)return;let id=b.dataset.change;cart[id]=(cart[id]||0)+Number(b.dataset.delta);if(cart[id]<=0)delete cart[id];saveCart();});
$("#filters").addEventListener("click",e=>{let b=e.target.closest("[data-category]");if(!b)return;category=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderMenu();});
$("#cartOpen").onclick=openCart;$("#cartClose").onclick=closeCart;$("#cartOverlay").onclick=closeCart;
$("#checkoutBtn").onclick=()=>{if(!Object.keys(cart).length){toast("Your cart is empty.");return;}let order={created:new Date().toISOString(),items:cart,total:Object.entries(cart).reduce((s,[id,q])=>s+menuItems.find(x=>x.id==id).price*q,0)};let orders=JSON.parse(localStorage.getItem("rt_orders")||"[]");orders.push(order);localStorage.setItem("rt_orders",JSON.stringify(orders));cart={};saveCart();closeCart();toast("Demo order saved on this device.");};
$("#bookingForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const form = e.target;

  const booking = {
    customer_name: form.elements["name"].value,
    phone: form.elements["phone"].value,
    booking_date: form.elements["date"].value,
    booking_time: form.elements["time"].value,
    guests: parseInt(form.elements["guests"].value, 10),
    message: form.elements["note"].value
  };

  const { data, error } = await supabaseClient
    .from("bookings")
    .insert([booking]);

  if (error) {
    console.error(error);
    toast("Booking failed. Please try again.");
    return;
  }

  form.reset();
  toast("Booking submitted successfully!");
});
$("#langBtn").onclick=()=>{language=language==="en"?"gu":"en";$("#langBtn").textContent=language==="en"?"ગુજરાતી":"English";document.querySelectorAll("[data-en]").forEach(el=>el.textContent=el.dataset[language]);renderMenu();};
$("#menuToggle").onclick=()=>$("#nav").classList.toggle("open");
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>$("#nav").classList.remove("open")));
$("#year").textContent=new Date().getFullYear();
let dateInput=document.querySelector('input[name="date"]');dateInput.min=new Date().toISOString().split("T")[0];
renderMenu();renderCart();
