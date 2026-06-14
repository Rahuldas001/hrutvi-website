fetch("navbar.html")
.then(response => response.text())
.then(data => {

    document.getElementById("navbar").innerHTML = data;

    const currentPage =
    window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".nav-links a")
    .forEach(link => {

        const href = link.getAttribute("href");

        if(href === currentPage){

            link.classList.add("active");

        }

    });

});
fetch("footer.html")
.then(response => response.text())
.then(data => {

    document.getElementById("footer").innerHTML = data;

});


//navbar menu
fetch("navbar.html")
.then(response => response.text())
.then(data => {

    document.getElementById("navbar").innerHTML = data;

    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    if(menuBtn && navLinks){

        menuBtn.addEventListener("click", () => {

            navLinks.classList.toggle("active");

        });

    }

    const currentPage =
    window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".nav-links a")
    .forEach(link => {

        const href = link.getAttribute("href");

        if(href === currentPage){

            link.classList.add("active");

        }

    });

});


// Show only first 5 restaurants

const cards = document.querySelectorAll(".restaurant-card");
const btn = document.getElementById("viewAllBtn");

if(cards.length > 0 && btn){

    cards.forEach((card,index)=>{

        if(index >= 5){
            card.style.display = "none";
        }

    });

    let expanded = false;

    btn.addEventListener("click",()=>{

        if(!expanded){

            cards.forEach(card=>{
                card.style.display = "block";
            });

            btn.textContent = "VIEW LESS RESTAURANTS";

            expanded = true;

        }else{

            cards.forEach((card,index)=>{

                if(index >= 5){
                    card.style.display = "none";
                }

            });

            btn.textContent = "VIEW ALL RESTAURANTS";

            expanded = false;

        }

    });

}

// news and story section 
// Show only first 3 news cards


const newsCards = document.querySelectorAll(".news-card");
const newsBtn = document.getElementById("viewNewsBtn");

if(newsCards.length > 0 && newsBtn){

    // Hide cards after first 3
    newsCards.forEach((card,index)=>{

        if(index >= 3){
            card.style.display = "none";
        }

    });

    let newsExpanded = false;

    newsBtn.addEventListener("click",()=>{

        if(!newsExpanded){

            newsCards.forEach(card=>{

                card.style.display = "block";

            });

            newsBtn.textContent = "SHOW LESS";

            newsExpanded = true;

        }else{

            newsCards.forEach((card,index)=>{

                if(index >= 3){
                    card.style.display = "none";
                }

            });

            newsBtn.textContent = "VIEW ALL NEWS";

            newsExpanded = false;

            const newsSection =
            document.querySelector(".news");

            if(newsSection){

                newsSection.scrollIntoView({
                    behavior:"smooth"
                });

            }

        }

    });

}