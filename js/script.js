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
toggle.addEventListener("click", () => {
    toggle.classList.toggle("active");

    if(toggle.classList.contains("active"))
{
    circle.style.transform = "translateX(42px)";

    status.textContent = "ON";

    website.style.display = "block";
    powerScreen.style.padding = "30px 0";
}
else {
    circle.style.transform = "translateX(0)";
    status.textContent = "OFF";
    website.style.display = "none";
    powerScreen.style.minHeight = "100vh";
    powerScreen.style.padding = "0";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
    });