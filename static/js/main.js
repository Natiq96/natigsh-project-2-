
let isActiveButton = document.querySelectorAll(".nav-child")
isActiveButton.forEach(item => {
    item.addEventListener("click",function(e){
        isActiveButton.forEach(i => {
            i.classList.remove("active")
        }
        )
        this.classList.add("active")
    })
})

let nav = document.getElementById("nav");
let homeBtn = document.getElementById("home");
let homeSection = document.getElementById("home-page");

homeBtn.addEventListener("click", function(e){
    let topPos = homeSection.offsetTop - nav.offsetHeight;
    window.scrollTo({
        top: topPos,
        behavior: "smooth"
    });
});

let aboutBtn = document.getElementById("about");
let aboutSection = document.getElementById("about-page");
aboutBtn.addEventListener("click", function(e){
    let topPos = aboutSection.offsetTop - nav.offsetHeight;
    window.scrollTo({
        top: topPos,
        behavior: "smooth"
    });
});



