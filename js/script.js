// ======================
// PORTFOLIO POWER BUTTON
// ======================
const toggle =
document.getElementById("toggle");
const circle =
toggle.querySelector(".circle");
const status =
document.getElementById("status");
const powerScreen =
document.getElementById("powerScreen");
const website =
document.getElementById("website");
// ========================
// TOGGLE ON / OFF
// ========================

toggle.addEventListener("click", () => {
    toggle.classList.toggle("active");

   if (toggle.classList.contains("active")) {

    circle.style.transform = "translateX(42px)";

    status.textContent = "ON";

    website.style.display = "block";
// Allow the power screen to shrink
    powerScreen.style.padding = "30px 0";

    // Automatically move / scroll to the website
    setTimeout(() => {
        website.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }, 100);

} else {
    // Move the white circle back
    circle.style.transform = "translateX(0)";

    // Change status
    status.textContent = "OFF";

    // Hide website
    website.style.display = "none";

    // Restore power screen

    powerScreen.style.minHeight = "100vh";
    powerScreen.style.padding = "0";

    // Scroll back to the top
    window.scrollTo({
        top: 0,
        behavior: "smooth",
    });
}
});