
// Automatically highlight the current navigation page

const currentPage = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".navbar nav a").forEach(link => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
        link.classList.add("active");
    }
});

// Automatically update copyright year

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
