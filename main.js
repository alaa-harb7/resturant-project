let swither = document.querySelectorAll(".menu .nav li button");
let boxes = document.querySelectorAll(".menu .boxes .box");

swither.forEach((e) => {
  e.addEventListener("click", () => {
    swither.forEach((e) => {
      e.classList.remove("active");
    });
    e.classList.add("active");
    boxes.forEach((e) => {
      e.style.display = "none";
    });
    console.log(e.dataset.cat);
    document.querySelectorAll(e.dataset.cat).forEach((e) => {
      e.style.display = "flex";
    });
  });
});

// navbar collapse
let list = document.querySelector(".navbar-collapse");
let togg = document.querySelector(".navbar-toggler");
let links = document.querySelectorAll(".navbar .navbar-nav .nav-link");
console.log(togg);

function changeNavbar() {
  if (window.innerWidth < 991) {
    list.classList.add("nav-coll");
    links.forEach((e) => {
      e.style.color = "black";
    });
  } else {
    list.classList.remove("nav-coll");
    links.forEach((e) => {
      e.style.color = "white";
    });
  }
}

changeNavbar();
window.addEventListener("resize", changeNavbar);

// Sticky Navbar
var header = document.querySelector(".navbar");
var headroom = new Headroom(header);
headroom.init();

window.addEventListener("scroll", () => {
  if (window.scrollY >= header.offsetTop) {
    header.classList.add("headroom--pinned headroom--unpinned");
  }
  if (window.scrollY == 0 || window.scrollY == header.offsetTop) {
    header.classList.remove("headroom--pinned");
  }
});
