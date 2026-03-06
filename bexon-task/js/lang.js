const links = document.querySelectorAll("a");
document.querySelector(".letstalk").innerHTML = window.navigator.language === "en-US" ? "Let's talk":"Gəl danışaq"
document.querySelector("h1").innerHTML = window.navigator.language === "en-US" ? "Service":"Xidmət"
document.querySelector(".home-text").innerHTML = window.navigator.language === "en-US" ? "Home":"Ev"
document.querySelector(".current").innerHTML = window.navigator.language === "en-US" ? "Service":"Xidmət"
document.querySelector(".pricing-main-title").innerHTML = window.navigator.language === "en-US" ? "Our Pricing Plan.":"Qiymət planımız"
document.querySelector(".pricing-badge").innerHTML = window.navigator.language === "en-US" ? "PRICING PLAN":"Qiymət planı"
document.querySelector(".description").innerHTML = window.navigator.language === "en-US"? "Developing personalize our customer journeys to increase satisfaction & loyalty of our expansion recognized by industry leaders." : "Müştəri məmnuniyyətini və sədaqətini artırmaq üçün fərdiləşdirilmiş müştəri səyahətləri hazırlayırıq və bu yanaşmamız sənaye liderləri tərəfindən tanınır."
document.querySelector("h3").innerHTML =  window.navigator.language === "en-US" ? "Search Now!":"İndi axtar!"

function changeLang() {
    const linktexts = window.navigator.language === "en-US"
        ? ["Home", "Pages", "Services", "Portfolio", "Blog", "Contact"]
        : ["Ev", "Səhifələr", "Servislər", "Portfolio", "Məqalə", "Əlaqə"];

    for (let i = 0; i < links.length; i++) {
        links[i].textContent = linktexts[i];
    }
}
changeLang();


