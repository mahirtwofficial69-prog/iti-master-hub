// ===== ACTIVE NAVBAR SYSTEM (ROBUST) =====

function setActiveNav() {

const navLinks = document.querySelectorAll("nav a");

// current file name clean
let currentPage = window.location.pathname
.split("/")
.pop()
.toLowerCase();

// handle homepage case
if (currentPage === "" || currentPage === "/") {
currentPage = "index.html";
}

navLinks.forEach(link => {

let linkPage = link.getAttribute("href");

if (!linkPage) return;

// clean link
linkPage = linkPage.toLowerCase();

// match condition
if (linkPage === currentPage) {
link.classList.add("active");
} else {
link.classList.remove("active");
}

});

}

// run safely
window.addEventListener("DOMContentLoaded", setActiveNav);