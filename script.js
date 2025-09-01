const menuBtn = document.querySelector(".menu-btn");
const menuIcon = document.getElementById("menu-icon");
const navList = document.querySelector(".nav-list");

menuBtn.addEventListener("click", () =>{
  navList.classList.toggle("active");

  if(navList.classList.contains("active")) {
    menuIcon.src =  "images/icon-close.svg"; // troca pro X
  } else {
    menuIcon.src = "images/icon-hamburger.svg"; // volta pro hambúrguer
  }
})