//     <-------------Hemburger code & responsiv codr  --------------------->


const hamburger = document.querySelector(".menu-icon");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});


// <----------------------typer code ----------------------> 


var typed = new Typed('#typer',{
    strings:['FullStack Developer ','Frontend Devleoper','Backend Devleoper','UI & UX Designer', 'Software Engineer'],
    typeSpeed:100,
    backSpeed:100,
    backDelay:200,
    loop:true
    
});



//  <--------------------Scroll code ------------------------->

function scrollToContact() {
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
}


function scrollToSKill() {
    document.getElementById("skills").scrollIntoView({ behavior: "smooth" });
}

function showMessage() {
    alert("Message Sent Successfully!");
    return false;
}










//<-----------------------skill progress  card -------------------->


const skillCards = document.querySelectorAll('.skill-card');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progress = entry.target.querySelector('.progress');
            progress.style.width = progress.getAttribute('style').replace('width: ', '');
            entry.target.classList.add('in-view');
        }
    });
}, { threshold: 0.5 });

skillCards.forEach(card => observer.observe(card));