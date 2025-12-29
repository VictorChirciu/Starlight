// DOM Elements
const login = document.querySelector("#btn-login");
const btn = document.querySelector("#btn-sign");
const container = document.querySelector("form");
const password = document.querySelector("#label-password");
const email = document.querySelector("#label-email");
const inputfirst = document.querySelector(".input-sign-first");
const inputlast = document.querySelector(".input-sign-last");
const forgotPasswordDiv = document.querySelector(".forgot-password");
const forgotpassword = document.querySelector(".forgot");
const selector = document.querySelector("#switch");
const head = document.querySelector(".header");
const nav = document.querySelector(".nav").getElementsByTagName("a");
const navElements = document.querySelectorAll(".nav a");
const logo = document.querySelector(".logo");
const sun = document.querySelector("#sun");
const moon = document.querySelector(".moon");
const headers = document.querySelector(".header");
const headerSection = document.querySelector(".header-section");
const headerparagraph = document.querySelector(".header-p");
const headerbold = document.querySelector(".header-b");
const headerButton = document.querySelector(".header-btn");
const headerLinks = document.querySelector(".links");
const earthSection = document.querySelector(".earth-section");
const img = document.querySelector(".earth-img");
const earthh1 = document.querySelector(".earth-h1");
const earthP = document.querySelector(".earth-p");
const earthB = document.querySelector(".earth-b");
const contactSection = document.querySelector(".contact-section");
const contacth1 = document.querySelector(".contact-h1");
const label = document.querySelector("label");
const labelpassword = document.querySelector("#label-password");
const inputlogin1 = document.querySelector(".input-sign-first");
const inputlogin2 = document.querySelector(".input-sign-last");
const btnlogin = document.querySelector("#btn-login");
const btnsign = document.querySelector("#btn-sign");
const another = document.querySelector(".another");
const supportSection = document.querySelector(".support-section");
const thanks = document.querySelector(".thanks");
const supportP = document.querySelector(".support-p");
const supportBR = document.querySelector(".support-br");
const card = document.querySelector(".card");
const cardNumber = document.querySelector(".card-number");
const cardName = document.querySelector(".card-name");

// Header title click effect
const header = document.querySelector(".header-h1");
console.log(header);

header.addEventListener("click", function () {
  header.classList.toggle("header-h1-click");
});

// Login/Sign functionality
let isSignMode = false;

btn.addEventListener("click", function (e) {
  e.preventDefault();

  if (!isSignMode) {
    // Switch to Sign mode
    password.innerText = "Last Name";
    password.classList.add("b");
    email.innerText = "First Name";
    email.classList.add("b");
    inputfirst.placeholder = "Enter First Name";
    inputfirst.type = "text";
    inputfirst.name = "First Name";
    inputlast.placeholder = "Enter Last Name";
    inputlast.type = "text";
    inputlast.name = "Last Name";
    btn.classList.add("sign");
    login.classList.add("login");
    btn.classList.add("btn-login-after");

    // Hide forgot password
    if (forgotPasswordDiv) {
      forgotPasswordDiv.style.display = "none";
    }

    isSignMode = true;
  }
});

// Return to Login mode
login.addEventListener("click", function (e) {
  e.preventDefault();

  if (isSignMode) {
    password.innerText = "Password";
    password.classList.add("b");
    email.innerText = "Email";
    email.classList.add("b");
    inputfirst.placeholder = "Enter Email";
    inputfirst.type = "email";
    inputfirst.name = "email";
    inputlast.placeholder = "Enter Password";
    inputlast.type = "password";
    inputlast.name = "psw";
    btn.classList.remove("sign");
    login.classList.remove("login");

    // Show forgot password again
    if (forgotPasswordDiv) {
      forgotPasswordDiv.style.display = "flex";
    }

    isSignMode = false;
  }
});

console.log(btn);
console.log(container);

// Light/Dark mode toggle
selector.addEventListener("click", function () {
  head.classList.toggle("header-dark");

  // Logo toggle
  if (logo.classList.contains("logo")) {
    logo.classList.remove("logo");
    logo.classList.add("main-color");
  } else if (logo.classList.contains("main-color")) {
    logo.classList.remove("main-color");
    logo.classList.add("logo");
  }

  // Sun/Moon toggle
  if (sun.classList.contains("sun")) {
    sun.classList.remove("sun");
    moon.classList.remove("moon-after");
    moon.classList.add("moon");
  } else {
    sun.classList.add("sun");
    moon.classList.remove("moon");
    moon.classList.add("moon-after");
  }

  // Toggle all dark mode classes
  headerSection.classList.toggle("hs-dark");
  headerparagraph.classList.toggle("hp-dark");
  headerbold.classList.toggle("hb-dark");
  header.classList.toggle("header-h1-dark");
  headerButton.classList.toggle("header-btn-dark");
  headerLinks.classList.toggle("links-dark");
  earthSection.classList.toggle("es-dark");
  earthh1.classList.toggle("eh-dark");
  earthB.classList.toggle("eb-dark");
  earthP.classList.toggle("ep-dark");
  contactSection.classList.toggle("cs-dark");
  contacth1.classList.toggle("ch-dark");
  label.classList.toggle("label-dark");
  labelpassword.classList.toggle("label-dark");
  inputlogin1.classList.toggle("input-sign-first-dark");
  inputlogin2.classList.toggle("input-sign-last-dark");
  btnlogin.classList.toggle("btn-login-dark");
  btnsign.classList.toggle("btn-sign-dark");
  another.classList.toggle("another-dark");
  supportSection.classList.toggle("ss-dark");
  thanks.classList.toggle("thanks-dark");
  supportP.classList.toggle("support-p-dark");
  supportBR.classList.toggle("support-br-dark");
  card.classList.toggle("card-dark");
  cardNumber.classList.toggle("card-number-dark");
  cardName.classList.toggle("card-number-dark");
  img.classList.toggle("earth-img-dark");
});

// Navigation Light/Dark Mode
let isCodeTwoActive = true;

// Function to apply Light mode styles
function applyCodeOne() {
  for (var i = 0; i < nav.length; i++) {
    nav[i].style.color = "#22223b";
    nav[i].onmouseover = function () {
      this.style.color = "#4a4e69";
      this.style.transitionDuration = "0.2s";
    };
    nav[i].onmouseout = function () {
      this.style.color = "#22223b";
      this.style.transitionDuration = "0.2s";
    };
  }
}

// Function to apply Dark mode styles
function applyCodeTwo() {
  for (var i = 0; i < nav.length; i++) {
    nav[i].style.color = "#9a8c98";
    nav[i].onmouseover = function () {
      this.style.color = "#f2e9e4";
      this.style.transitionDuration = "0.2s";
    };
    nav[i].onmouseout = function () {
      this.style.color = "#9a8c98";
      this.style.transitionDuration = "0.2s";
    };
  }
}

// Initially apply Dark mode styles
applyCodeTwo();

// Toggle between Light and Dark mode on click
selector.addEventListener("click", function () {
  if (isCodeTwoActive) {
    applyCodeOne();
    isCodeTwoActive = false;
  } else {
    applyCodeTwo();
    isCodeTwoActive = true;
  }
});

// Scrolling effect for header
window.addEventListener("scroll", function () {
  // const scrollPosition = window.scrollY;
  if (window.scrollY > 50) {
    headers.classList.add("header-scroll");
  } else {
    headers.classList.remove("header-scroll");
  }
});
navElements.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href").substring(1);
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      const offset = 50; // на сколько пикселей выше
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  });
});
