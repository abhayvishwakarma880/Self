let searchForm = document.querySelector('.search-form');

document.querySelector('#search-btn').onclick = () =>{
  searchForm.classList.toggle('active');
  shoppingCart.classList.remove('active');
  loginForm.classList.remove('active');
  navbar.classList.remove('active');
}

let shoppingCart = document.querySelector('.shopping-cart');

document.querySelector('#cart-btn').onclick = () =>{
  shoppingCart.classList.toggle('active');
  searchForm.classList.remove('active');
  loginForm.classList.remove('active');
  navbar.classList.remove('active');
}

let loginForm = document.querySelector('.login-form');

document.querySelector('#login-btn').onclick = () =>{
  loginForm.classList.toggle('active');
  searchForm.classList.remove('active');
  shoppingCart.classList.remove('active');
  navbar.classList.remove('active');
}

let navbar = document.querySelector('.navbar');

document.querySelector('#menu-btn').onclick = () =>{
  navbar.classList.toggle('active');
  searchForm.classList.remove('active');
  shoppingCart.classList.remove('active');
  loginForm.classList.remove('active');
}
// my script 
let removeMsg = document.querySelector('.message');
let name = document.querySelector('#name');
let email = document.querySelector('#email');
let number = document.querySelector('#phone');
let desc = document.querySelector('#desc');
removeMsg.innerText='';
document.querySelector('.btnnn').onclick = () =>{
  document.querySelector('.btnn').onclick = () =>{
    return removeMsg;
  }
  alert('your message is submited');
  // if(email = 'none'){
  //   alert('your message is not submited');
  // }
  // else if(name = 'none' ){
  //   alert('your message is not submited');
  // }
  // else if(number = 'none' ){
  //   alert('your message is not submited');
  // }
  // else if(desc = 'none' ){
  //   alert('your message is not submited');
  // }
  // else{
  //   alert('your message is submited');
  // }
}
document.querySelector('.btnn').onclick = () =>{
  removeMsg.remove();
}

// let navbar = document.querySelector('.navbar');

window.onscroll = () =>{
  searchForm.classList.remove('active');
  shoppingCart.classList.remove('active');
  loginForm.classList.remove('active');
  navbar.classList.remove('active');
}

// online js file start

var swiper = new Swiper(".product-slider", {
  loop:true,
  spaceBetween: 20,
  autoplay: {
    delay: 1000,
    disableOnInteraction: false,
  },
  centeredSlides: true,
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1020: {
      slidesPerView: 3,
    },
  },
});

var swiper = new Swiper(".review-slider", {
  loop:true,
  spaceBetween: 20,
  autoplay: {
    delay: 7500,
    disableOnInteraction: false,
  },
  centeredSlides: true,
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1020: {
      slidesPerView: 3,
    },
  },
});

// online js file end