// js/script.js - replace your existing file with this

let searchbtn = document.querySelector('#search-btn');
let searchbar = document.querySelector('.search-bar-container');
let loginform = document.querySelector('.login-form-container');
let formbtn = document.querySelector('#login-btn');
let formclose = document.querySelector('#form-close');
let videoBtn = document.querySelectorAll('.vid-btn');

videoBtn.forEach(btn => {
  btn.addEventListener('click',()=>{
    document.querySelector('.controls .active').classList.remove('active');
    btn.classList.add('active');
    let src=btn.getAttribute('data-src');
    document.querySelector('#video-slider').src = src;
  })
});

const menuBar = document.querySelector('#menu-bar');
const navbar = document.querySelector('.navbar');

/* Window scroll: close search and mobile menu if open */
window.onscroll = () => {
  searchbtn.classList.remove('fa-times');
  searchbar.classList.remove('active');

  menuBar.classList.remove('fa-times');
  navbar.classList.remove('active');
}

/* Search toggle */
searchbtn.addEventListener('click', () => {
  searchbtn.classList.toggle('fa-times');
  searchbar.classList.toggle('active');

  // close mobile menu when opening search
  menuBar.classList.remove('fa-times');
  navbar.classList.remove('active');
});

/* Mobile menu (hamburger) toggle */
menuBar.addEventListener('click', () => {
  menuBar.classList.toggle('fa-times'); // hamburger -> X
  navbar.classList.toggle('active');    // show / hide mobile nav

  // close search if open
  searchbtn.classList.remove('fa-times');
  searchbar.classList.remove('active');
});

/* Login form open/close */
formbtn.addEventListener('click', () => {
  loginform.classList.add('active');

  // close other overlays to avoid overlap
  menuBar.classList.remove('fa-times');
  navbar.classList.remove('active');
  searchbtn.classList.remove('fa-times');
  searchbar.classList.remove('active');
});

formclose.addEventListener('click', () => {
  loginform.classList.remove('active');
});