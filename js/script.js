// js/script.js - replace your existing file with this

let searchbtn = document.querySelector('#search-btn');
let searchbar = document.querySelector('.search-bar-container');
let loginform = document.querySelector('.login-form-container');
let formbtn = document.querySelector('#login-btn');
let formclose = document.querySelector('#form-close');
let videoBtn = document.querySelectorAll('.vid-btn');
let videoSlider = document.querySelector('#video-slider');

// Auto-slide variables
let currentVideoIndex = 0;
let autoSlideInterval;
let isUserInteracting = false;

// Function to change video
function changeVideo(index) {
  // Remove active class from all buttons
  document.querySelector('.controls .active').classList.remove('active');
  
  // Add active class to current button
  videoBtn[index].classList.add('active');
  
  // Change video source
  let src = videoBtn[index].getAttribute('data-src');
  videoSlider.src = src;
  
  // Update current index
  currentVideoIndex = index;
}

// Function to go to next video
function nextVideo() {
  currentVideoIndex = (currentVideoIndex + 1) % videoBtn.length;
  changeVideo(currentVideoIndex);
}

// Start auto-slide
function startAutoSlide() {
  autoSlideInterval = setInterval(() => {
    if (!isUserInteracting) {
      nextVideo();
    }
  }, 5000); // Change video every 5 seconds (adjust as needed)
}

// Stop auto-slide
function stopAutoSlide() {
  clearInterval(autoSlideInterval);
}

// Manual video button click
videoBtn.forEach((btn, index) => {
  btn.addEventListener('click', () => {
    isUserInteracting = true;
    stopAutoSlide();
    changeVideo(index);
    
    // Resume auto-slide after 3 seconds of no interaction
    setTimeout(() => {
      isUserInteracting = false;
      startAutoSlide();
    }, 3000);
  });
});

// Listen for video ended event to immediately go to next video
videoSlider.addEventListener('ended', () => {
  nextVideo();
});

// Listen for video loaded event to ensure smooth playback
videoSlider.addEventListener('loadeddata', () => {
  videoSlider.play();
});

// Start auto-slide when page loads
document.addEventListener('DOMContentLoaded', () => {
  startAutoSlide();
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