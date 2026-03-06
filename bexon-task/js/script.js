import { myData } from "./data.js";
import { myData2 } from "./data.js";
const menuOverlay = document.querySelector(".menu-overlay");
const menuBtn = document.querySelector("#myBtn");
const closeBtn = document.querySelector(".close-btn");
const headers = document.querySelectorAll(".accordion-header");
const lightDark = document.querySelector(".bwBtn");
const nav = document.querySelector("nav");
const linkColor = document.querySelectorAll(".link-color");

const row = document.querySelector(".row");
let cardItem = "";
// let cardItem = "";

myData.forEach(item => {
    cardItem += `
        <div class="col-1 col-sm-6 col-md-4" data-aos="fade-up">
        <div class="card">
                    <i class="fa-solid fa-user mb-5"></i>
                
                    <h3 class="card-title">${item.name}</h3>
                    <p class="card-text">${item.blog}</p>
                    <a href="#" class="links">Learn More<i class="fa-solid fa-square-arrow-up-right"></i></a>
                
            </div>
            
        </div>
    `;

});
row.innerHTML = cardItem;
const pricingRow = document.querySelector("#pricing-row");

let pricingCards = "";
myData2.forEach((item, index) => {
    const activeClass = index === 1 ? "active" : "";

    pricingCards += `
        <div class="col-12 col-sm-6 col-md-4" data-aos="flip-up">
            <div class="pricing-card ${activeClass}"> 
                <div class="plan-header">
                    <h3>${item.plan}</h3>
                    <p>${item.services}</p>
                </div>
                <div class="price">
                    <span class="currency">$</span>
                    <span class="amount">${item.price}</span>
                    <span class="duration">/per month</span>
                </div>
                <a href="#" class="choose-btn">
                    Chose Plan 
                    <i><i class="fa-solid fa-arrow-up-right-from-square"></i></i>
                </a>
                <ul class="features">
                    <li><i class="fa-solid fa-angles-right"></i> ${item.li1}</li>
                    <li><i class="fa-solid fa-angles-right"></i> ${item.li2}</li>
                    <li><i class="fa-solid fa-angles-right"></i> ${item.li3}</li>
                    <li><i class="fa-solid fa-angles-right"></i> ${item.li4}</li>
                    <li><i class="fa-solid fa-angles-right"></i> ${item.li5}</li>
                    <li><i class="fa-solid fa-angles-right"></i> ${item.li6}</li>
                </ul>
            </div>       
        </div>
    `;
});
pricingRow.innerHTML = pricingCards;

const cards = document.querySelectorAll('.pricing-card');
cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        cards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
    });
});




headers.forEach(header => {
    header.addEventListener("click", () => {
        const item = header.parentElement;
        const icon = header.querySelector(".icon");
        const isOpen = item.classList.toggle("active");
        icon.textContent = isOpen ? "-" : "+";
    });
});


lightDark.addEventListener("click", () => {
    if (lightDark.textContent === "💡") {
        lightDark.textContent = "🌙";
        lightDark.style.backgroundColor = "black";
        document.body.style.backgroundColor = "#000";
        lightDark.style.border = "1px solid #000";
        nav.style.backgroundColor = "#000";
        linkColor.forEach(link => {
            link.style.color = "white";
        });

        // YALNIZ BU ƏLAVƏ OLUNDU
        localStorage.setItem("theme", "dark");
    } else {
        lightDark.textContent = "💡";
        document.body.style.backgroundColor = "#ECF0F0";
        lightDark.style.backgroundColor = "white";
        nav.style.backgroundColor = "white";
        lightDark.style.border = "#111"
        linkColor.forEach(link => {
            link.style.color = "black";
        });
        localStorage.setItem("theme", "light");
    }
});


if (localStorage.getItem("theme") === "dark") {
    lightDark.textContent = "🌙";
    lightDark.style.backgroundColor = "black";
    document.body.style.backgroundColor = "#000";
    lightDark.style.border = "1px solid #000";
    nav.style.backgroundColor = "#000";
    linkColor.forEach(link => {
        link.style.color = "white";
        lightDark.style.border = "#111"
    });
}

const swiper = new Swiper(".logoSwiper", {
    slidesPerView: "auto",
    spaceBetween: 30,
    loop: true,
    speed: 8000,
    autoplay: {
        delay: 0,
        disableOnInteraction: false
    },
});





menuBtn.addEventListener("click", () => {
    menuOverlay.classList.add("active");
    document.body.classList.add("menu-is-open");
    console.log("clicked");
});

closeBtn.addEventListener("click", () => {
    menuOverlay.classList.remove("active");
});

window.addEventListener("click", (e) => {
    if (e.target === menuOverlay) {
        menuOverlay.classList.remove("active");
    }
});


menuBtn.addEventListener("click", () => {
    menuOverlay.classList.add("active");
    document.body.classList.add("menu-is-open");
});

closeBtn.addEventListener("click", () => {
    menuOverlay.classList.remove("active");
    document.body.classList.remove("menu-is-open");
});

const bodyOverlay = document.querySelector("#body-overlay");
bodyOverlay.addEventListener("click", () => {
    menuOverlay.classList.remove("active");
    document.body.classList.remove("menu-is-open");
});