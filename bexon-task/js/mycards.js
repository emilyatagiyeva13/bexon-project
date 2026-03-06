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
                    <a href="#" class="links">Learn More <i class="fa-solid fa-square-arrow-up-right"></i></a>
                
            </div>
            
        </div>
    `;

});

myData2.forEach(item => {
    cardItem += `
        <div class="col-12 col-sm-6 col-md-4" class="card"  data-aos="flip-up">
        <div class="card card-item">
                <h1>${item.plan}</h1>
                <p>${item.services}</p>
                <p class="price">${item.price}</p>
                <p class="choose-plan">Choose Plan <i class="fa-solid fa-square-arrow-up-right"></i></p>
                <ul>
                    <li>${item.li1}</li>
                    <li>${item.li2}</li>
                    <li>${item.li3}</li>
                    <li>${item.li4}</li>
                    <li>${item.li5}</li>
                    <li>${item.li6}</li>
                </ul>
                
            </div>       
            </div>
    `;

})

row.innerHTML = cardItem;