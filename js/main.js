/* =========================================
   1. MOBILE NAVIGATION MENU
========================================= */
// Get the menu button and navigation links
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
// Open and close the navigation menu
if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
        navLinks.classList.toggle("show");
        // Check whether the menu is open
        const isOpen = navLinks.classList.contains("show");
        // Change the button icon
        menuBtn.textContent = isOpen ? "✕" : "☰";
        // Update accessibility information
        menuBtn.setAttribute("aria-expanded", isOpen);
    });
}
// Close the menu when a navigation link is clicked
if (navLinks) {
    const navigationItems = navLinks.querySelectorAll("a");
    navigationItems.forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("show");
            if (menuBtn) {
                menuBtn.textContent = "☰";
                menuBtn.setAttribute("aria-expanded", "false");
            }
        });
    });
}
/* =========================================
   2. INTERACTIVE CAT MASCOT
========================================= */
// Get the cat button and message box
const catButton = document.getElementById("catButton");
const catMessage = document.getElementById("catMessage");
// Different messages from our little cat
const catMessages = [
    "Meow! Welcome to Yordi's world. 🐾",
    "Don't forget to smile today! ♡",
    "Have you explored the scrapbook yet? 📷",
    "Cats make everything better! 🐈",
    "Dream big and stay cozy! ✨",
    "Psst... Yordi has lots of little stories to share!",
    "Take a break, drink some water and relax. 🌷"
];
let messageIndex = 0;
// Change the cat message when clicked
if (catButton && catMessage) {
    catButton.addEventListener("click", function () {
        messageIndex++;
        // Return to the first message after the last one
        if (messageIndex >= catMessages.length) {
            messageIndex = 0;
        }
        // Display a new message
        catMessage.textContent = catMessages[messageIndex];
        // Add a little animation
        catButton.style.transform = "scale(1.2)";
        setTimeout(function () {
            catButton.style.transform = "scale(1)";
        }, 200);
    });
}
/* =========================================
   3. WELCOME MESSAGE
========================================= */
// Display a welcome message when the page loads
window.addEventListener("load", function () {
    console.log("Welcome to Yordi's Little World! ♡");
});
/* =========================================
   4. SCROLL REVEAL ANIMATION
========================================= */
// Select sections and cards
const revealElements = document.querySelectorAll(
    ".intro-content, .explore-card, .quote-section"
);
// Add an animation when elements appear on screen
if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });
    revealElements.forEach(function (element) {
        element.classList.add("reveal");
        observer.observe(element);
    });
}
/* =========================================
   5. AUTOMATIC COPYRIGHT YEAR
========================================= */
// Find the footer copyright text
const footerText = document.querySelector(".footer-bottom p");
// Update the year automatically
if (footerText) {
    const currentYear = new Date().getFullYear();
    footerText.innerHTML =
        `© ${currentYear} Yordi's Little World. Made with ♡ by Yordi.`;
}