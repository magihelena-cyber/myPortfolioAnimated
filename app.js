const btnHamburger = document.querySelector('.hamburger');
const menuPanel = document.querySelector('.menu-panel');
const menulinks = document.querySelectorAll('.menu-panel a');
const frameImage = document.querySelector('#frame');
const images = ['piltüks.jpg', 'piltkaks.jpg'];
const modal = document.querySelector(".modal");
const btnOpenModal = document.querySelector("#btn-open-form");
const inputName = document.querySelector("#name");
const inputEmail = document.querySelector("#email");
const inputMessage = document.querySelector("#message");
const contactForm = document.querySelector("#contact-id");

contactForm.addEventListener("submit", (event)=> {
    event.preventDefault();
    const name = inputName.value;
    const email = inputEmail.value;
    const message = inputMessage.value; 

    //object literal

    const formData = {
        userName: name,
        userEmail: email,
        userMessage: message
    };

    localStorage.setItem("name", JSON.stringify(formData.userName));
    localStorage.setItem("email", JSON.stringify(formData.userEmail));
    localStorage.setItem("message", JSON.stringify(formData.userMessage));


});


btnOpenModal.addEventListener("click", ()=> {
    modal.style.display = "block";
  });


window.onclick = function(event) {
    if(event.target == modal) {
        modal.style.display = "none";
    }
}


let currentImageIndex = 0;

btnHamburger.addEventListener('click', ()=> {
    menuPanel.classList.toggle('active');
});

document.addEventListener('click', (event)=> {
    if(!menuPanel.contains(event.target) && !btnHamburger.contains(event.target)) {
        menuPanel.classList.remove('active');
    }

});

menulinks.forEach((link)=> {
    link.addEventListener('click' , ()=> {
        menuPanel.classList.remove('active');
         });
});

frameImage.addEventListener('click', ()=> {
    currentImageIndex++;
    frameImage.src = 'images/' + images[currentImageIndex];
    if(currentImageIndex >= images.length - 1) {
        currentImageIndex = -1;
    }
});

